// Info pages: language toggle shared with the main site (same saved choice, localStorage "bb_lang").
(function(){
  var get=function(){try{var v=JSON.parse(localStorage.getItem("bb_lang")||"null");return v==="en"?"en":v==="es"?"es":null}catch(e){return null}};
  var q=new URLSearchParams(location.search).get("lang");
  var lang=q==="en"||q==="es"?q:(get()||((navigator.language||"").slice(0,2)==="es"?"es":"en"));
  function set(l){lang=l;document.documentElement.lang=l;
    document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.lang===l))});
    var t=document.querySelector("meta[name='title-"+l+"']");if(t)document.title=t.content;
    try{localStorage.setItem("bb_lang",JSON.stringify(l))}catch(e){}}
  document.addEventListener("click",function(e){var b=e.target.closest(".lang button");if(b)set(b.dataset.lang)});
  set(lang);
})();
