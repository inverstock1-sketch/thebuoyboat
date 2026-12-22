// TBB-05: localhost-only, network-isolated preview. No Supabase SDK, keys or credentials required.
import http from 'node:http';
import {readFile, readdir} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const CSP="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'none'; frame-src 'none'; object-src 'none'; worker-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";
const banner='<div role="status" style="background:#FFF4CF;color:#4B3500;padding:10px;text-align:center;font:700 13px system-ui">LAB ONLY / SOLO LABORATORIO · No live data, purchases or accounts / Sin datos, compras ni cuentas reales</div>';
const protection='<script>(()=>{document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(_){e.preventDefault();return}if(u.origin!==location.origin){e.preventDefault();e.stopImmediatePropagation();alert("Lab only: external navigation disabled / Navegación externa desactivada.")}},true);document.addEventListener("submit",e=>{const a=e.target.action;if(a&&new URL(a,location.href).origin!==location.origin){e.preventDefault();e.stopImmediatePropagation()}},true)})();</script>';
export function isolateHtml(html){
 // Remove third-party scripts and resource hints rather than merely relying on CSP.
 const result=html.replace(/<script\b(?=[^>]*\bsrc=["'](?:https?:)?\/\/)[^>]*>[\s\S]*?<\/script>/gi,'')
  .replace(/<link\b(?=[^>]*\bhref=["'](?:https?:)?\/\/)[^>]*>/gi,m=>/rel=["'](?:canonical|alternate)["']/i.test(m)?m:'');
 if(!/<body\b[^>]*>/i.test(result))throw Error('Missing body');
 return result.replace(/<body\b[^>]*>/i,m=>m+banner+protection);
}
async function publicFiles(root=ROOT){
 const allowed=new Set();
 async function walk(dir,base){
  for(const e of await readdir(dir,{withFileTypes:true})){
   if(e.isSymbolicLink())continue;
   const rel=base+e.name,p=path.join(dir,e.name);
   if(e.isDirectory())await walk(p,rel+'/');
   else if(e.isFile()&&MIME[path.extname(rel)]&&rel!=='sw.js'&&(rel==='index.html'||rel==='manifest.webmanifest'||/^(assets|icons|og)\//.test(rel)||/^(about|contact|guides|privacy|returns|terms)\/.*index\.html$/.test(rel)))allowed.add(rel);
  }
 }
 // Don't traverse hidden, backend or test directories, including installed dependencies.
 for(const dir of ['assets','icons','og','about','contact','guides','privacy','returns','terms'])await walk(path.join(root,dir),dir+'/');
 allowed.add('index.html');allowed.add('manifest.webmanifest');return allowed;
}
export async function startPreview({port=0}={}){
 if(!Number.isInteger(port)||port<0||port>65535)throw Error('Invalid port');
 const allowed=await publicFiles();
 const server=http.createServer(async(req,res)=>{
  const headers={'Cache-Control':'no-store','Content-Security-Policy':CSP,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()'};
  const reply=(status,body,type='text/plain; charset=utf-8')=>{res.writeHead(status,{...headers,'Content-Type':type});res.end(req.method==='HEAD'?undefined:body)};
  try{
   if(req.headers.host!=='127.0.0.1:'+server.address().port)return reply(403,'Loopback host only');
   if(!['GET','HEAD'].includes(req.method))return reply(405,'Read-only preview server');
   // Request targets never resolve outside the explicit public file list.
   if(!req.url.startsWith('/')||req.url.startsWith('//'))return reply(400,'Invalid target');
   const url=new URL(req.url,'http://127.0.0.1');
   let rel=decodeURIComponent(url.pathname).slice(1);
   if(rel===''||rel.endsWith('/'))rel+='index.html';
   if(!allowed.has(rel))return reply(404,'Not available in preview');
   const ext=path.extname(rel);let body=await readFile(path.join(ROOT,rel));
   if(ext==='.html')body=Buffer.from(isolateHtml(body.toString('utf8')));
   return reply(200,body,MIME[ext]);
  }catch(_){return reply(400,'Invalid request')}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve)});
 return {server,origin:'http://127.0.0.1:'+server.address().port,close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const port=process.argv[2]===undefined?4173:Number(process.argv[2]);
 const preview=await startPreview({port});
 console.log('TBB-05 — isolated local preview: '+preview.origin+' (Ctrl+C to stop)');
}
