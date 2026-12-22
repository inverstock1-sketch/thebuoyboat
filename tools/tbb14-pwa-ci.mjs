// Run separate PWA suites on the same existing desktop runners. Fail closed.
import path from 'node:path';
import {installedBrowsers} from './tbb11-acceptance.mjs';
import {executePwa} from './tbb14-pwa.mjs';
const out=process.argv[2];
if(!out||!path.isAbsolute(out))throw Error('Absolute temporary evidence directory required');
const browsers=installedBrowsers();
let ok=true;
for(const kind of ['chrome','edge']){
 const browser=browsers[kind];
 if(!browser){console.log(kind+' PWA BLOCKED: browser missing');ok=false;continue}
 const r=await executePwa({browser,out:path.join(out,kind+'-pwa.json')});
 console.log(JSON.stringify({kind,...r},null,2));
 if(r.status!=='PASS')ok=false;
}
process.exitCode=ok?0:1;
