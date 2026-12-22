// Dedicated PWA verification origin. Default TBB-05 preview remains unchanged.
// This server is read-only, anonymous, loopback-only and serves no account data.
import http from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {isolateHtml} from './tbb05-preview.mjs';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const CSP="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; worker-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";
const mime={'.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
export async function startPwaPreview(){
 const html=await readFile(path.join(ROOT,'index.html'),'utf8');
 const active=[...html.matchAll(/(?:src|href)="(\/assets\/tbb-(?:main|app|ui|retirement)\.[a-f0-9]{12}\.(?:js|css))"/g)].map(x=>x[1]);
 if(active.length!==4||new Set(active).size!==4)throw Error('Expected exactly four active versioned resources');
 const normal=new Map([['/','index.html'],['/index.html','index.html'],['/about/','about/index.html'],['/sw.js','sw.js'],['/manifest.webmanifest','manifest.webmanifest'],['/assets/hero-yacht.jpg','assets/hero-yacht.jpg'],...active.map(x=>[x,x.slice(1)]),...['icon-192','icon-512','apple-touch-icon','maskable-192','maskable-512'].map(x=>['/icons/'+x+'.png','icons/'+x+'.png'])]);
 for(const file of await readdir(path.join(ROOT,'assets','tbb-demo'))){
  if(/^s\d+-[a-f0-9]{12}\.jpg$/.test(file))normal.set('/assets/tbb-demo/'+file,'assets/tbb-demo/'+file);
 }
 const server=http.createServer(async(req,res)=>{
  const reply=(status,body,type='text/plain; charset=utf-8',cache='no-store',extra={})=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':cache,'Content-Security-Policy':CSP,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',...extra});res.end(req.method==='HEAD'?undefined:body)};
  try{
   if(req.headers.host!=='127.0.0.1:'+server.address().port)return reply(403,'Loopback only');
   if(!['GET','HEAD'].includes(req.method))return reply(405,'Read only');
   if(!req.url.startsWith('/')||req.url.startsWith('//'))return reply(400,'Invalid request');
   const u=new URL(req.url,'http://127.0.0.1');
   // Deliberately synthetic privacy probes; no real endpoint or credential.
   if(u.pathname==='/api/synthetic-private')return reply(200,'synthetic-private-marker');
   if(u.search)return reply(200,'synthetic-callback-marker');
   if(req.headers.authorization)return reply(200,'synthetic-authorized-marker');
   if(!normal.has(u.pathname))return reply(404,'Not a public lab resource');
   const rel=normal.get(u.pathname),ext=path.extname(rel);
   let body=await readFile(path.join(ROOT,rel));
   if(ext==='.html')body=Buffer.from(isolateHtml(body.toString('utf8')));
   return reply(200,body,mime[ext],u.pathname==='/sw.js'?'no-cache':'public, max-age=0');
  }catch{return reply(400,'Invalid lab request')}
 });
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok)});
 let closed=false;
 return {origin:'http://127.0.0.1:'+server.address().port,active,close:()=>new Promise((ok,no)=>{if(closed)return ok();closed=true;server.close(e=>e?no(e):ok());server.closeAllConnections()})};
}
