// Disposable local service preview. Never modifies deployed files or uses production keys.
import http from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {isolateHtml} from './tbb05-preview.mjs';
import {ORIGIN,localPublicConfig} from './tbb13-supabase.mjs';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const guard='if(!["thebuoyboat.com","www.thebuoyboat.com"].includes(location.hostname)){LIVE.status="error";renderLive();return}';
const settings=/^const SUPA=\{url:"https:\/\/[a-z0-9]+\.supabase\.co",key:"sb_publishable_[A-Za-z0-9_-]+",adminIds:\[\]\};$/gm;
export function transformCore(source,origin,config){
 if(!/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}$/.test(origin)||new URL(origin).port===''||origin===ORIGIN)throw Error('Local preview origin required');
 const {key}=localPublicConfig('API_URL="'+config.origin+'"\nANON_KEY="'+config.key+'"');
 if([...source.matchAll(settings)].length!==1||source.split(guard).length!==2)throw Error('Unexpected application configuration');
 const result=source.replace(settings,()=> 'const SUPA='+JSON.stringify({url:ORIGIN,key,adminIds:[]})+';')
  .replace(guard,()=> 'if(location.origin!=='+JSON.stringify(origin)+'||SUPA.url!=='+JSON.stringify(ORIGIN)+'){LIVE.status="error";renderLive();return}');
 if(/https:\/\/[a-z0-9]+\.supabase\.co|sb_publishable_/.test(result))throw Error('Production backend residue');
 return result;
}
export function permitLiveRequest(url,preview){
 try{const u=new URL(url);if(u.origin===preview)return true;
  if(u.origin===ORIGIN)return /^\/(auth|rest|storage|functions|realtime)\/v1\//.test(u.pathname);
  return u.protocol==='data:'||u.protocol==='blob:'&&u.origin===preview||u.href==='about:blank';
 }catch{return false}
}
export async function startLivePreview({config,sdkPath}){
 const html=await readFile(path.join(ROOT,'index.html'),'utf8');
 const active=[...html.matchAll(/(?:src|href)="(\/assets\/tbb-(?:main|app|ui|retirement)\.[a-f0-9]{12}\.(?:js|css))"/g)].map(x=>x[1]);
 if(active.length!==4||new Set(active).size!==4)throw Error('Versioned assets expected');
 const core=active.find(x=>x.includes('/tbb-app.'));
 const fileMap=new Map([...active.map(x=>[x,x.slice(1)]),['/assets/hero-yacht.jpg','assets/hero-yacht.jpg'],['/manifest.webmanifest','manifest.webmanifest'],...['icon-192','icon-512','apple-touch-icon','maskable-192','maskable-512'].map(x=>['/icons/'+x+'.png','icons/'+x+'.png'])]);
 for(const f of await readdir(path.join(ROOT,'assets/tbb-demo')))if(/^s\d+-[a-f0-9]{12}\.jpg$/.test(f))fileMap.set('/assets/tbb-demo/'+f,'assets/tbb-demo/'+f);
 const sdk=await readFile(sdkPath);if(sdk.length<10000)throw Error('Missing Supabase browser SDK');
 const scripts=/<script defer data-tbb-bundle="core" /g;
 const isolated=isolateHtml(html);
 if([...isolated.matchAll(scripts)].length!==1)throw Error('Core bundle not found');
 const pageHtml=isolated.replace(scripts,'<script defer src="/__lab-sdk.js"></script><script defer data-tbb-bundle="core" ');
 const original=await readFile(path.join(ROOT,core.slice(1)),'utf8');
 const csp="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: "+ORIGIN+"; font-src 'self'; connect-src "+ORIGIN+" ws://127.0.0.1:54321; object-src 'none'; frame-src 'none'; worker-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";
 const mime={'.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json'};
 let origin,transformed;
 const server=http.createServer(async(req,res)=>{
  const reply=(code,content,type='text/plain; charset=utf-8')=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','Content-Security-Policy':csp,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});res.end(req.method==='HEAD'?undefined:content)};
  try{
   if(!origin||req.headers.host!==new URL(origin).host)return reply(403,'Loopback only');
   if(!['GET','HEAD'].includes(req.method))return reply(405,'Read only');
   if(!req.url.startsWith('/')||req.url.startsWith('//'))return reply(400,'Invalid target');
   const u=new URL(req.url,origin);
   if(u.pathname==='/'||u.pathname==='/index.html')return reply(200,pageHtml,'text/html; charset=utf-8');
   if(u.pathname==='/__lab-sdk.js')return reply(200,sdk,mime['.js']);
   if(u.pathname===core)return reply(200,transformed,mime['.js']);
   const file=fileMap.get(u.pathname);if(!file)return reply(404,'Unavailable in lab');
   return reply(200,await readFile(path.join(ROOT,file)),mime[path.extname(file)]);
  }catch{return reply(400,'Invalid request')}
 });
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok)});
 const close=()=>new Promise((ok,no)=>{server.close(e=>e?no(e):ok());server.closeAllConnections()});
 try{origin='http://127.0.0.1:'+server.address().port;transformed=transformCore(original,origin,config);return {origin,close}}catch(e){await close();throw e}
}
