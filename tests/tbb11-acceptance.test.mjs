import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {expected,overall,installedBrowsers,nodeVerdict,browserVerdict,sqlVerdict} from '../tools/tbb11-acceptance.mjs';
test('acceptance fails closed; only all four complete suites can pass',()=>{
 assert.equal(overall(['PASS','PASS','PASS','PASS']),'PASS');
 assert.equal(overall(['PASS','PASS','BLOCKED','PASS']),'BLOCKED');
 assert.equal(overall(['PASS','FAIL','BLOCKED','PASS']),'FAIL');
 assert.equal(overall(['PASS']),'BLOCKED');assert.equal(overall([]),'BLOCKED');assert.equal(overall(['PASS','PASS','PASS'],3),'PASS');assert.equal(overall(['PASS'],1),'PASS');assert.equal(overall(['PASS','BLOCKED','PASS'],3),'BLOCKED');
});
test('Chrome and Edge separately detected; a generic override cannot substitute one for another',()=>{
 const env={PROGRAMFILES:'C:\\Program Files',TBB_BROWSER_PATH:'C:\\invalid.exe'};
 const chrome='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',edge='C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe';
 assert.deepEqual(installedBrowsers({platform:'win32',env,exists:p=>p===chrome}),{chrome,edge:null});
 assert.deepEqual(installedBrowsers({platform:'win32',env,exists:p=>[chrome,edge].includes(p)}),{chrome,edge});
});
test('Node result requires expected count, exact pass count and no skipped tests',()=>{
 const log=['# tests '+expected.node,'# pass '+expected.node,'# fail 0','# cancelled 0','# skipped 0','# todo 0'].join('\n');
 assert.equal(nodeVerdict(0,log).status,'PASS');
 assert.equal(nodeVerdict(1,log).status,'FAIL');
 assert.equal(nodeVerdict(0,log.replace('# skipped 0','# skipped 1')).status,'FAIL');
 assert.equal(nodeVerdict(0,'').status,'FAIL');
});
test('browser and SQL pass require complete evidence; absent runtime is blocked, not passed',()=>{
 const b={status:'PASS',checks:Array.from({length:14},()=>({status:'PASS'})),pageErrors:[],externalResponses:[],screenshots:Array(10).fill('png')};
 assert.equal(browserVerdict(b,true).status,'PASS');assert.equal(browserVerdict(b,false).status,'FAIL');
 assert.equal(browserVerdict({...b,externalResponses:['external']},true).status,'FAIL');
 assert.equal(browserVerdict({status:'BLOCKED',checks:[]},false).status,'BLOCKED');
 const sql={status:'PASS',sqlAssertions:Array.from({length:expected.sql},(_,i)=>String(i)),steps:Array.from({length:17},()=>({status:'PASS'})),cleanup:'PASS'};
 assert.equal(sqlVerdict(sql).status,'PASS');assert.equal(sqlVerdict({...sql,cleanup:'FAIL'},true).status,'FAIL');
 assert.equal(sqlVerdict({...sql,sqlAssertions:Array(expected.sql).fill('same')}).status,'FAIL');
});
test('mobile controls have explicit touch height, readable form text and dynamic viewport dialog; CDP verifies rendered targets',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const css=readFileSync(new URL('..'+html.match(/href="(\/assets\/tbb-main\.[a-f0-9]+\.css)"/)[1],import.meta.url),'utf8');
 assert.match(css,/TBB-11:[\s\S]*?@media \(max-width:600px\)[\s\S]*?min-height:44px/);
 assert.match(css,/TBB-11:[\s\S]*?#prodForm textarea \{font-size:16px/);assert.match(css,/100dvh - 32px/);
 const harness=readFileSync(new URL('../tools/tbb06-browser.mjs',import.meta.url),'utf8');
 assert.match(harness,/touchFits:[\s\S]*?r.height>=44&&r.width>=44/);assert.match(harness,/result\.touchFits/);
});
