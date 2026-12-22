import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {discoverBrowser, allowedPageRequest, verdict, launchArgs, viewports, executeBrowser, CDP} from '../tools/tbb06-browser.mjs';

test('detects installed Windows Edge/Chrome without installing or reading user profiles',()=>{
 const env={PROGRAMFILES:'C:\\Program Files'},edge='C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe';
 assert.equal(discoverBrowser({platform:'win32',env,exists:p=>p===edge}),edge);
 assert.equal(discoverBrowser({platform:'win32',env,exists:()=>false}),null);
 assert.equal(discoverBrowser({platform:'win32',env:{...env,TBB_BROWSER_PATH:'C:\\missing.exe'},exists:p=>p===edge}),null);
 assert.throws(()=>discoverBrowser({platform:'win32',env:{TBB_BROWSER_PATH:'chrome.exe'},exists:()=>true}),/absolute/);
});
test('isolated request filter allows only preview origin and local fixture documents',()=>{
 const origin='http://127.0.0.1:53123';
 for(const url of [origin+'/',origin+'/assets/a.js','data:image/png;base64,abc','blob:'+origin+'/abc','about:blank'])assert(allowedPageRequest(url,origin),url);
 for(const url of ['https://thebuoyboat.com/','https://example.supabase.co/rest/v1','http://127.0.0.1:8888/','http://user@127.0.0.1:53123/','file:///a','blob:https://other.example/abc','about:config','not a url'])assert(!allowedPageRequest(url,origin),url);
});
test('browser flags use distinct temporary profile, loopback debug port and external DNS restrictions',()=>{
 const a=launchArgs('/tmp/isolated-profile');
 assert(a.includes('--user-data-dir=/tmp/isolated-profile'));
 assert(a.includes('--remote-debugging-port=0'));assert(a.includes('--remote-debugging-address=127.0.0.1'));
 assert(a.some(x=>x.startsWith('--host-resolver-rules=MAP * ~NOTFOUND')));
 assert(a.includes('--disable-background-networking'));assert(a.includes('--disable-extensions'));
 assert(!a.includes('--no-sandbox'));assert.deepEqual(viewports.map(x=>x.width),[320,390,768,1440]);
});
test('verdict does not count missing browser, empty, skipped or failed checks as passed',()=>{
 assert.equal(verdict([],false),'BLOCKED');assert.equal(verdict([]),'BLOCKED');
 assert.equal(verdict([{status:'PASS'}]),'PASS');
 for(const status of ['SKIP','FAIL'])assert.equal(verdict([{status:'PASS'},{status}]),'FAIL');
});
test('missing installed browser produces explicit evidence, without starting any service',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'tbb06-unit-'));
 try{const report=await executeBrowser({browser:null,outputDir:dir});const disk=JSON.parse(await readFile(path.join(dir,'tbb06-browser-evidence.json'),'utf8'));
 assert.equal(report.status,'BLOCKED');assert.deepEqual(disk,report);assert.equal(report.checks.length,0);assert.match(report.reason,/No download attempted/)}
 finally{await rm(dir,{recursive:true,force:true})}
});
test('CDP client matches replies by ID, preserves target session and propagates protocol errors',async()=>{
 class Mock extends EventTarget{send(data){this.last=JSON.parse(data)}close(){}reply(data){this.dispatchEvent(new MessageEvent('message',{data:JSON.stringify(data)}))}}
 const ws=new Mock(),client=new CDP(ws);
 const p=client.send('Runtime.evaluate',{expression:'true'},'abc');assert.equal(ws.last.sessionId,'abc');
 ws.reply({id:ws.last.id,result:{result:{value:true}}});assert.equal((await p).result.value,true);
 const q=client.send('Page.navigate');ws.reply({id:ws.last.id,error:{message:'denied'}});await assert.rejects(q,/denied/);
});
test('local listing remove button carries local ID, whereas live listing retains remote row ID',()=>{
 const root=new URL('../',import.meta.url),html=readFileSync(new URL('index.html',root),'utf8'),core=readFileSync(new URL(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1],root),'utf8');
 const fn=core.slice(core.indexOf('function delBtn('),core.indexOf('async function delItem('));
 const ctx=vm.createContext({LIVE:{owner:false},esc:String,sid:v=>String(v).replace(/[^A-Za-z0-9_-]/g,''),t:x=>x});
 vm.runInContext(fn,ctx);
 const run=s=>vm.runInContext(s,ctx);
 assert.match(run('delBtn({id:"q123",mine:true},"products")'),/data-del="q123" data-k="products" data-u=""/);
 assert.match(run('delBtn({id:"uA_42",rid:"42",sid:"A",mine:true},"products")'),/data-del="42" data-k="products" data-u="A"/);
 assert.equal(run('delBtn({id:"q123",sample:true,mine:true},"products")'),'');
 assert.equal(run('delBtn({id:"q123",mine:false},"products")'),'');
});
