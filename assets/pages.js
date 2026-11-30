// Info pages: language toggle shared with the main site (same saved choice, localStorage "bb_lang").
(function(){
  var get=function(){try{var v=JSON.parse(localStorage.getItem("bb_lang")||"null");return v==="en"?"en":v==="es"?"es":null}catch(e){return null}};
  var q=new URLSearchParams(location.search).get("lang");
  // Country chosen on the main site (localStorage "bb_market"): Venezuela visitors get Spanish first and Venezuela texts/links.
  var mk=null;try{mk=JSON.parse(localStorage.getItem("bb_market")||"null")}catch(e){}
  var lang=q==="en"||q==="es"?q:(get()||(mk==="vz"||(navigator.language||"").slice(0,2)==="es"?"es":"en"));
  function set(l){lang=l;document.documentElement.lang=l;
    document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.lang===l))});
    var t=document.querySelector("meta[name='title-"+l+"']");if(t)document.title=t.content;
    try{localStorage.setItem("bb_lang",JSON.stringify(l))}catch(e){}}
  document.addEventListener("click",function(e){var b=e.target.closest(".lang button");if(b)set(b.dataset.lang)});
  set(lang);
  if(mk==="vz"){
    document.querySelectorAll("[data-vz]").forEach(function(el){el.textContent=el.dataset.vz});
    document.querySelectorAll("[data-vz-href]").forEach(function(el){el.href=el.dataset.vzHref});
  }
})();
