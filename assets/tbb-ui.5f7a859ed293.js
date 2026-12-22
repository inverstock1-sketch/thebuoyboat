
(function(){
 const SHARE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A84FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const L={
  es:{btn:"Instalar app",barT:"Instala The BuoyBoat",barS:"Ábrela como una app desde tu teléfono.",go:"Instalar",ok:"Entendido",close:"Cerrar",
   iosT:"Agrega The BuoyBoat a tu iPhone",
   ios:['Abre esta página en <b>Safari</b>.','Toca el botón <b>Compartir</b> <span class="ic">'+SHARE+'</span> abajo (o arriba en iPad).','Desliza y toca <b>"Agregar a pantalla de inicio"</b> <span class="ic">＋</span>.','Toca <b>"Agregar"</b>. El ícono de The BuoyBoat aparece en tu teléfono.'],
   andT:"Agrega The BuoyBoat a tu teléfono",
   and:['Abre esta página en <b>Chrome</b>.','Toca los <b>3 puntos</b> <span class="ic">⋮</span> arriba a la derecha.','Toca <b>"Instalar app"</b> o <b>"Agregar a pantalla principal"</b>.','Confirma. El ícono de The BuoyBoat aparece en tu teléfono.'],
   done:"¡Listo! The BuoyBoat quedó instalada."},
  en:{btn:"Install app",barT:"Install The BuoyBoat",barS:"Open it like an app on your phone.",go:"Install",ok:"Got it",close:"Close",
   iosT:"Add The BuoyBoat to your iPhone",
   ios:['Open this page in <b>Safari</b>.','Tap the <b>Share</b> button <span class="ic">'+SHARE+'</span> at the bottom (top on iPad).','Scroll down and tap <b>"Add to Home Screen"</b> <span class="ic">＋</span>.','Tap <b>"Add"</b>. The BuoyBoat icon appears on your phone.'],
   andT:"Add The BuoyBoat to your phone",
   and:['Open this page in <b>Chrome</b>.','Tap the <b>3 dots</b> <span class="ic">⋮</span> at the top right.','Tap <b>"Install app"</b> or <b>"Add to Home screen"</b>.','Confirm. The BuoyBoat icon appears on your phone.'],
   done:"Done! The BuoyBoat is installed."}
 };
 const $=id=>document.getElementById(id);
 const ua=navigator.userAgent;
 const isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const isAndroid=/android/i.test(ua);
 const isMobile=isIOS||isAndroid;
 const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 let deferred=null,canShow=false;
 const lang=()=>document.documentElement.lang==="en"?"en":"es";
 const T=()=>L[lang()];
 function paint(){const t=T();
  $("installLbl").textContent=t.btn;$("pwaBarT").textContent=t.barT;$("pwaBarS").textContent=t.barS;$("pwaBarGo").textContent=t.go;
  $("pwaBarX").setAttribute("aria-label",t.close);$("pwaHelpOk").textContent=t.ok;
  if(!$("pwaHelp").hidden)fillHelp()}
 function fillHelp(){const t=T(),ios=isIOS;
  $("pwaHelpT").textContent=ios?t.iosT:t.andT;
  $("pwaHelpSteps").innerHTML=(ios?t.ios:t.and).map(s=>"<li>"+s+"</li>").join("")}
 function show(){if(standalone())return;canShow=true;$("installBtn").hidden=false;
  if(isMobile&&!ls.get("bb-install-x")&&!ls.get("bb-installed"))setTimeout(()=>{if(!standalone()&&!ls.get("bb-install-x"))$("pwaBar").hidden=false},4000)}
 function hideAll(){$("installBtn").hidden=true;$("pwaBar").hidden=true;$("pwaHelp").hidden=true}
 async function install(){$("pwaBar").hidden=true;
  if(deferred){const d=deferred;deferred=null;d.prompt();try{const r=await d.userChoice;if(r&&r.outcome==="accepted"){ls.set("bb-installed","1");hideAll()}}catch(e){}return}
  fillHelp();$("pwaHelp").hidden=false;$("pwaHelpOk").focus()}
 $("installBtn").addEventListener("click",install);
 $("pwaBarGo").addEventListener("click",install);
 $("pwaBarX").addEventListener("click",()=>{ls.set("bb-install-x","1");$("pwaBar").hidden=true});
 $("pwaHelpOk").addEventListener("click",()=>{$("pwaHelp").hidden=true});
 $("pwaHelp").addEventListener("click",e=>{if(e.target.id==="pwaHelp")$("pwaHelp").hidden=true});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")$("pwaHelp").hidden=true});
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;show()});
 window.addEventListener("appinstalled",()=>{ls.set("bb-installed","1");hideAll()});
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 paint();
 if(!standalone()){
  if(isIOS)show();
  else if(isAndroid)setTimeout(()=>{if(!canShow)show()},2500); // browsers without the install prompt get the steps instead
 }
 if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{}));
})();

;

// Footer social icons: shown only for the links filled in SOCIAL (top of the main script).
(function(){const box=document.getElementById("footSocial");if(!box||typeof SOCIAL!=="object")return;
 const IC={instagram:'<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2.2c-2.7 0-3 0-4 .1-3.6.2-5.6 2.1-5.8 5.8-.1 1-.1 1.3-.1 4s0 3 .1 4c.2 3.6 2.2 5.6 5.8 5.8 1 .1 1.3.1 4 .1s3 0 4-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.6-2.2-5.6-5.8-5.8-1-.1-1.3-.1-4-.1zm0 1.8c2.6 0 2.9 0 4 .1 2.6.1 3.8 1.4 3.9 3.9.1 1 .1 1.4.1 4s0 2.9-.1 4c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.4.1-4 .1s-2.9 0-4-.1c-2.6-.1-3.8-1.4-3.9-3.9-.1-1-.1-1.4-.1-4s0-2.9.1-4C4.2 5.4 5.4 4.2 8 4.1c1-.1 1.4-.1 4-.1z"/>',
  youtube:'<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/>',
  tiktok:'<path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7z"/>',
  facebook:'<path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.5H14c-4 0-4.9 3-4.9 4.9v2.1H6.8v4h2.3V22.5H14V12.5h3.3l.4-4H14z"/>'};
 const L={instagram:"Instagram",youtube:"YouTube",tiktok:"TikTok",facebook:"Facebook"};
 const html=Object.keys(IC).filter(k=>/^https:\/\/[^\s"<>]+$/.test(SOCIAL[k]||"")).map(k=>`<a href="${SOCIAL[k]}" target="_blank" rel="noopener" aria-label="${L[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg></a>`).join("");
 if(html){box.innerHTML=html;box.hidden=false}})();

;
document.getElementById("sellClose").addEventListener("click",()=>{document.body.classList.remove("sell-open");document.getElementById("pgrid").scrollIntoView({behavior:smooth()})});document.getElementById("dsShopBtn").addEventListener("click",e=>{e.preventDefault();document.getElementById("shopSearch").scrollIntoView({behavior:smooth()});document.getElementById("pq").focus({preventScroll:true})});