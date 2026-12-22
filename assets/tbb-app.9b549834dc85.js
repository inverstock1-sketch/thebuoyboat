
// Social links for the footer. Paste each full URL here; icons stay hidden until at least one is filled in.
const SOCIAL={instagram:"",youtube:"",tiktok:"",facebook:""};
const SUPA={url:"https://lctyeidaggzlxbnbfmks.supabase.co",key:"sb_publishable_6PgfORe18wAJ1MgnexJRyQ_iQNrsyoV",adminIds:[]};
const T={
 es:{wvTitle:"🌊 Pronóstico de olas",wvLeadVE:"Revisa las olas en la costa de Venezuela, Margarita y Los Roques antes de zarpar.",wvLeadUS:"Revisa las olas en Miami, los Cayos y el Sur de Florida antes de zarpar.",wvLoading:"Cargando mapa…",wvNote:"Mapa en vivo de Windy.com. Mueve el mapa y toca para ver la altura de las olas.",wvOpen:"Abrir en Windy.com ↗",navBoats:"Barcos en Venta",navShop:"Tienda Marina",navSell:"Publicar",navPlans:"Planes",navFav:"Favoritos",
  launchTag:"Lanzamiento",launchTxt:"Publicar barcos y productos, y anunciar tu negocio, es gratis por tiempo limitado.",
  heroTitle:'Compra y vende <em>embarcaciones, accesorios y repuestos</em> en Venezuela',
  heroSub:"El mercado náutico de Venezuela: botes, lanchas, yates, repuestos y servicios, de Oriente a Occidente. Publica gratis y habla directo con el vendedor por WhatsApp.",
  searchPh:"Busca por marca, modelo o marina",searchBtn:"Buscar",regAll:"Toda Venezuela",zOri:"Oriente",zIns:"Margarita y Los Roques",zCen:"Centro",zOcc:"Occidente",zones:{oriente:"Oriente",insular:"Insular",centro:"Centro",occidente:"Occidente"},stListings:"barcos en venta",stProducts:"productos en la tienda",stLang:"bilingüe",
  fType:"Tipo",fMake:"Marca",anyMake:"Todas las marcas",fCity:"Ubicación",fMax:"Precio máximo (USD)",fLen:"Eslora mínima (pies)",fSort:"Ordenar",reset:"Limpiar filtros",noLimit:"Sin límite",
  resTitle:"Embarcaciones en venta",favTitle:"Tus barcos favoritos",results:n=>`${n} resultado${n==1?"":"s"}`,
  empty:"No hay embarcaciones con esos filtros. Prueba ampliar el precio o cambiar la región.",emptyFav:"Aún no tienes favoritos. Toca el corazón en cualquier anuncio.",
  emptyProd:"No hay productos con esos filtros.",
  anyCity:"Todas las ubicaciones",sortNew:"Más recientes",sortLow:"Precio: menor a mayor",sortHigh:"Precio: mayor a menor",sortLen:"Eslora: mayor primero",
  types:{bote:"Bote",lancha:"Lancha",yate:"Yate",velero:"Velero",catamaran:"Catamarán",pesca:"Pesca deportiva"},allTypes:"Todos",
  shopTitle:'La tienda náutica: <em>accesorios, repuestos y surplus</em>',
  shopSub:"Compra y vende repuestos, motores, electrónica, accesorios, seguridad, filtros, pinturas y productos de limpieza, nuevos, usados o surplus. Muchos vendedores hacen envíos.",
  shopPh:"Busca hélices, GPS, filtros, chalecos…",pTitle:"Productos",
  cats:{all:"Todo",accesorios:"Accesorios",repuestos:"Repuestos",motores:"Motores",electronica:"Electrónica",electrico:"Eléctrico",seguridad:"Seguridad",filtros:"Filtros",pinturas:"Pinturas",limpieza:"Limpieza de botes",surplus:"Surplus",otro:"Otro"},
  conds:{all:"Cualquiera",nuevo:"Nuevo",usado:"Usado",surplus:"Surplus"},pCond:"Condición",pRegion:"Vendedor en",anyRegion:"Toda Venezuela",
  pShipF:"Solo con envío",ships:"Hace envíos",buyNow:"Cómpralo ya",orOffer:"o haz una oferta",
  adsTitle:"Negocios náuticos",adLbl:"Anuncio",adCtaT:"Anuncia tu negocio gratis",adCtaP:"Mecánicos, marinas, tapiceros, transporte, seguros. Durante el lanzamiento tu anuncio no cuesta nada.",adCtaB:"Crear anuncio",
  adName:"Nombre del negocio",adCity:"Ciudad",adMsg:"¿Qué ofreces?",adPhone:"Teléfono o WhatsApp",adSubmit:"Publicar anuncio gratis",cancel:"Cancelar",adDone:"Anuncio publicado",
  plansTitle:"Planes para vendedores",plansLead:"Comprar y contactar vendedores es gratis. Los planes son para quienes publican barcos y productos. Pago mensual, cancelas cuando quieras.",
  plansNote:"Versión de demostración: los botones activan el plan en este navegador. Para cobrar de verdad se conecta Stripe (tarjetas de EE. UU.) y Zelle o transferencia para Venezuela.",
  perMonth:"/ mes",free:"Gratis",popular:"Más popular",choose:"Elegir plan",current:"Tu plan actual",update:"Actualizar plan",
  planFree:"Plan Gratis",planPop:"Plan Popular",planExtra:"Plan Extra",
  fFree:["1 barco publicado","5 productos en la tienda","Contacto directo con compradores"],
  fPop:["Hasta 5 barcos","Hasta 20 productos","Contacto directo con compradores","Estadísticas de visitas"],
  fExtra:["Pagas solo lo que publicas","$2.50 por cada barco","$1.50 por cada producto"],
  boatsW:"Barcos",prodsW:"Productos",totalW:"Total mensual",perUnit:"por unidad",
  pill:p=>p,
  sellTitle:"Publica en BuoyBoat",sellTB:"Publica tu bote",sellTP:"Publica tu producto",seePlans:"Ver planes",
  used:(a,b)=>`${a} de ${b}`,lockBoat:"Llegaste al límite de barcos de tu plan.",lockProd:"Llegaste al límite de productos de tu plan.",
  sTitle:"Título del anuncio",sType:"Tipo",sCity:"Ubicación",sPrice:"Precio (USD)",sYear:"Año",sLen:"Eslora (pies)",sEngine:"Motores",sDesc:"Descripción",sPhone:"WhatsApp de contacto",sSubmit:"Publicar barco",
  pTitleL:"Nombre del producto",pCat:"Categoría",pShipL:"Hago envíos a todo el país",pSubmit:"Publicar producto",
  foot:"Precios en USD.",footAbout:"Nosotros",footReturns:"Envíos y devoluciones",footContact:"Contacto",footTerms:"Términos",footPrivacy:"Privacidad",navMore:"Otros productos marinos",navGuides:"Guías",gsideT:"Guías náuticas gratis",gsideS:"Consejos de capitán: filtros de combustible, revisión antes de zarpar, pintura de fondo, limpieza y más.",example:"Ejemplo",
  yr:"Año",len:"Eslora",eng:"Motores",hrs:"Horas de motor",loc:"Ubicación",typ:"Tipo",cat:"Categoría",cnd:"Condición",shp:"Hace envíos",yes:"Sí",no:"No",
  contactTitle:"Contactar al vendedor",copy:"Copiar número",copied:"Número copiado",offerPh:"Tu oferta en USD",offerBtn:"Enviar oferta",
  offerSent:v=>`Oferta de $${v} lista. Envíala al vendedor por WhatsApp.`,activated:p=>`${p} activado`,published:"Anuncio publicado",close:"Cerrar",yours:"Tu anuncio"},
 en:{wvTitle:"🌊 Wave forecast",wvLeadVE:"Check the waves on the coast of Venezuela, Margarita and Los Roques before you head out.",wvLeadUS:"Check the waves around Miami, the Florida Keys and South Florida before you head out.",wvLoading:"Loading map…",wvNote:"Live map from Windy.com. Drag the map and tap to see wave height.",wvOpen:"Open in Windy.com ↗",navBoats:"Boats for Sale",navShop:"Marine Store",navSell:"Post",navPlans:"Plans",navFav:"Favorites",
  launchTag:"Launch",launchTxt:"Listing boats and products, and advertising your business, is free for a limited time.",
  heroTitle:'Buy and sell <em>boats, accessories and parts</em> in Venezuela',
  heroSub:"Venezuela's marine marketplace: boats, center consoles, yachts, parts and services, east to west. Post for free and talk straight to the seller on WhatsApp.",
  searchPh:"Search by make, model or marina",searchBtn:"Search",regAll:"All of Venezuela",zOri:"East",zIns:"Margarita & Los Roques",zCen:"Central",zOcc:"West",zones:{oriente:"East",insular:"Islands",centro:"Central",occidente:"West"},stListings:"boats for sale",stProducts:"products in the store",stLang:"bilingual",
  fType:"Type",fMake:"Brand",anyMake:"All brands",fCity:"Location",fMax:"Max price (USD)",fLen:"Min length (ft)",fSort:"Sort",reset:"Clear filters",noLimit:"No limit",
  resTitle:"Boats for sale",favTitle:"Your saved boats",results:n=>`${n} result${n==1?"":"s"}`,
  empty:"No boats match these filters. Try a higher price or another region.",emptyFav:"No saved boats yet. Tap the heart on any listing.",
  emptyProd:"No products match these filters.",
  anyCity:"All locations",sortNew:"Newest",sortLow:"Price: low to high",sortHigh:"Price: high to low",sortLen:"Length: longest first",
  types:{bote:"Boat",lancha:"Center console",yate:"Yacht",velero:"Sailboat",catamaran:"Catamaran",pesca:"Sportfish"},allTypes:"All",
  shopTitle:'The marine store: <em>accessories, parts and surplus</em>',
  shopSub:"Buy and sell parts, engines, electronics, accessories, safety gear, filters, paint and cleaning products, new, used or surplus. Many sellers ship.",
  shopPh:"Search props, GPS, filters, life jackets…",pTitle:"Products",
  cats:{all:"All",accesorios:"Accessories",repuestos:"Parts",motores:"Engines",electronica:"Electronics",electrico:"Electrical",seguridad:"Safety",filtros:"Filters",pinturas:"Paint",limpieza:"Boat cleaning",surplus:"Surplus",otro:"Other"},
  conds:{all:"Any",nuevo:"New",usado:"Used",surplus:"Surplus"},pCond:"Condition",pRegion:"Seller in",anyRegion:"All of Venezuela",
  pShipF:"Only with shipping",ships:"Ships",buyNow:"Buy it now",orOffer:"or make an offer",
  adsTitle:"Marine businesses",adLbl:"Ad",adCtaT:"Advertise your business free",adCtaP:"Mechanics, marinas, upholstery, transport, insurance. During launch your ad costs nothing.",adCtaB:"Create ad",
  adName:"Business name",adCity:"City",adMsg:"What do you offer?",adPhone:"Phone or WhatsApp",adSubmit:"Publish free ad",cancel:"Cancel",adDone:"Ad published",
  plansTitle:"Plans for sellers",plansLead:"Buying and contacting sellers is free. Plans are for people who list boats and products. Billed monthly, cancel anytime.",
  plansNote:"Demo version: the buttons activate a plan in this browser. Real billing connects to Stripe (US cards) plus Zelle or bank transfer for Venezuela.",
  perMonth:"/ mo",free:"Free",popular:"Most popular",choose:"Choose plan",current:"Your current plan",update:"Update plan",
  planFree:"Free Plan",planPop:"Popular Plan",planExtra:"Extra Plan",
  fFree:["1 boat listed","5 products in the store","Direct contact with buyers"],
  fPop:["Up to 5 boats","Up to 20 products","Direct contact with buyers","View statistics"],
  fExtra:["Pay only for what you list","$2.50 per boat","$1.50 per product"],
  boatsW:"Boats",prodsW:"Products",totalW:"Monthly total",perUnit:"each",
  pill:p=>p,
  sellTitle:"Post on BuoyBoat",sellTB:"List your boat",sellTP:"List your product",seePlans:"See plans",
  used:(a,b)=>`${a} of ${b}`,lockBoat:"You reached your plan's boat limit.",lockProd:"You reached your plan's product limit.",
  sTitle:"Listing title",sType:"Type",sCity:"Location",sPrice:"Price (USD)",sYear:"Year",sLen:"Length (ft)",sEngine:"Engines",sDesc:"Description",sPhone:"Contact WhatsApp",sSubmit:"Publish boat",
  pTitleL:"Product name",pCat:"Category",pShipL:"I ship nationwide",pSubmit:"Publish product",
  foot:"Prices in USD.",footAbout:"About us",footReturns:"Shipping & returns",footContact:"Contact",footTerms:"Terms",footPrivacy:"Privacy",navMore:"More marine products",navGuides:"Guides",gsideT:"Free boating guides",gsideS:"Captain's tips: fuel filters, pre-departure checklist, bottom paint, boat care and more.",example:"Sample",
  yr:"Year",len:"Length",eng:"Engines",hrs:"Engine hours",loc:"Location",typ:"Type",cat:"Category",cnd:"Condition",shp:"Ships",yes:"Yes",no:"No",
  contactTitle:"Contact the seller",copy:"Copy number",copied:"Number copied",offerPh:"Your offer in USD",offerBtn:"Send offer",
  offerSent:v=>`$${v} offer ready. Send it to the seller on WhatsApp.`,activated:p=>`${p} activated`,published:"Listing published",close:"Close",yours:"Your listing"}
};
// Active market, chosen with the 🇻🇪 / 🇺🇸 selector in the header and remembered per visitor (localStorage "bb_market").
// "vz" = Venezuela (the original site, unchanged). "mia" = USA (Miami / South Florida, English first).
// Links: thebuoyboat.com/?country=us opens USA, ?country=ve opens Venezuela. First visit: US time zone -> USA, anywhere else -> Venezuela.
// USA-ONLY SWITCH: true = the site always opens in USA (South Florida) mode and the VE/USA selector is hidden.
// To bring back the Venezuela option, change true to false.
const USA_ONLY=true;
const MARKET=(()=>{if(USA_ONLY)return "mia";let m=null;
 try{const q=(new URLSearchParams(location.search).get("country")||"").toLowerCase();if(q==="us"||q==="usa")m="mia";else if(q==="ve"||q==="vz")m="vz";
  if(m)localStorage.setItem("bb_market",JSON.stringify(m));else m=JSON.parse(localStorage.getItem("bb_market")||"null")}catch(e){}
 if(m!=="mia"&&m!=="vz"){let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
  m=/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota|Juneau|Sitka|Nome|Yakutat|Metlakatla|Menominee|Adak)|Pacific\/Honolulu)/.test(tz)?"mia":"vz"}
 return m})();
// USA texts: in USA mode these replace the Venezuela texts with the same key. Venezuela mode never reads them.
const TUS={
 es:{heroTitle:'Compra y vende <em>botes, lanchas y yates</em> en Miami y el Sur de Florida',
  heroSub:"El mercado náutico bilingüe de Miami, Fort Lauderdale, los Cayos y Palm Beach: botes, yates, motores, repuestos y servicios. Publica gratis y habla directo con el vendedor por mensaje privado.",
  regAll:"Todo el Sur de Florida",anyRegion:"Todo el Sur de Florida",zMia:"Miami-Dade",zBro:"Fort Lauderdale / Broward",zKeys:"Cayos de la Florida",zPalm:"Palm Beach",
  zones:{miami:"Miami-Dade",broward:"Broward",keys:"Florida Keys",palm:"Palm Beach"},
  rentTitle:'Alquiler de <em>botes y paseos</em> en el Sur de Florida',
  rentSub:"Paseos por la Bahía de Biscayne, los sandbars, los Cayos y la Intracostal: elige la embarcación, cuántos van, el destino, qué incluye y el precio. Reserva directo con el capitán.",
  navMore:"Otros productos marinos",navGuides:"Guías",gsideT:"Guías náuticas gratis",gsideS:"Filtros Racor, revisión antes de zarpar, pintura de fondo, huracanes en Florida y más."},
 en:{heroTitle:'Buy and sell <em>boats, yachts and marine parts</em> in Miami and South Florida',
  heroSub:"The bilingual marine marketplace for Miami, Fort Lauderdale, the Florida Keys and Palm Beach: boats, yachts, engines, parts and services. List for free and talk straight to the seller by private message.",
  regAll:"All of South Florida",anyRegion:"All of South Florida",zMia:"Miami-Dade",zBro:"Fort Lauderdale / Broward",zKeys:"Florida Keys",zPalm:"Palm Beach",
  zones:{miami:"Miami-Dade",broward:"Broward",keys:"Florida Keys",palm:"Palm Beach"},
  rentTitle:'Boat <em>rentals and trips</em> in South Florida',
  rentSub:"Trips on Biscayne Bay, the sandbars, the Florida Keys and the Intracoastal: pick the boat, how many people, where to go, what's included and the price. Book straight with the captain.",
  navMore:"More marine products",navGuides:"Guides",gsideT:"Free boating guides",gsideS:"Racor filters, pre-departure checklist, bottom paint, Florida hurricane prep and more."}};
const REGS=()=>MARKET==="mia"?[["all","regAll"],["miami","zMia"],["broward","zBro"],["keys","zKeys"],["palm","zPalm"]]:[["all","regAll"],["oriente","zOri"],["insular","zIns"],["centro","zCen"],["occidente","zOcc"]];
const CITIES=[
 {id:"miami",r:"mia",z:"miami",n:"Miami, FL"},{id:"miami-beach",r:"mia",z:"miami",n:"Miami Beach, FL"},{id:"coconut-grove",r:"mia",z:"miami",n:"Coconut Grove, FL"},{id:"key-biscayne",r:"mia",z:"miami",n:"Key Biscayne, FL"},
 {id:"north-miami",r:"mia",z:"miami",n:"North Miami Beach, FL"},{id:"hialeah",r:"mia",z:"miami",n:"Hialeah, FL"},{id:"homestead",r:"mia",z:"miami",n:"Homestead, FL"},
 {id:"fort-lauderdale",r:"mia",z:"broward",n:"Fort Lauderdale, FL"},{id:"dania-beach",r:"mia",z:"broward",n:"Dania Beach, FL"},{id:"pompano-beach",r:"mia",z:"broward",n:"Pompano Beach, FL"},
 {id:"key-largo",r:"mia",z:"keys",n:"Key Largo, FL"},{id:"islamorada",r:"mia",z:"keys",n:"Islamorada, FL"},{id:"marathon",r:"mia",z:"keys",n:"Marathon, FL"},{id:"key-west",r:"mia",z:"keys",n:"Key West, FL"},
 {id:"boca-raton",r:"mia",z:"palm",n:"Boca Raton, FL"},{id:"west-palm-beach",r:"mia",z:"palm",n:"West Palm Beach, FL"},{id:"jupiter",r:"mia",z:"palm",n:"Jupiter, FL"},
 {id:"lecheria",r:"vz",z:"oriente",n:"Lechería / Puerto La Cruz"},{id:"mochima",r:"vz",z:"oriente",n:"Mochima / Santa Fe"},{id:"cumana",r:"vz",z:"oriente",n:"Cumaná"},{id:"carupano",r:"vz",z:"oriente",n:"Carúpano"},
 {id:"margarita",r:"vz",z:"insular",n:"Isla de Margarita"},{id:"los-roques",r:"vz",z:"insular",n:"Los Roques"},
 {id:"la-guaira",r:"vz",z:"centro",n:"La Guaira"},{id:"naiguata",r:"vz",z:"centro",n:"Naiguatá / Puerto Azul"},{id:"higuerote",r:"vz",z:"centro",n:"Higuerote"},{id:"rio-chico",r:"vz",z:"centro",n:"Río Chico"},
 {id:"puerto-cabello",r:"vz",z:"occidente",n:"Puerto Cabello"},{id:"morrocoy",r:"vz",z:"occidente",n:"Tucacas / Morrocoy"},{id:"chichiriviche",r:"vz",z:"occidente",n:"Chichiriviche"},{id:"maracaibo",r:"vz",z:"occidente",n:"Maracaibo"}];
const ACITY=CITIES.filter(c=>MARKET==="all"||c.r===MARKET);
const inMarket=x=>MARKET==="all"||city(x.city).r===MARKET;
const badgeTxt=c=>c.r==="mia"?(t("zones")[c.z]||"Florida"):(t("zones")[c.z]||"Venezuela");
const PRICE={pop:5.99,boat:2.5,prod:1.5};
// LAUNCH SWITCH: true = listing is free (no plans, no paywall). To start charging again, change true to false.
const FREE_LAUNCH=true;
// STORE-ONLY SWITCH: true = only the Tienda Marina is shown; boats for sale, rentals, businesses, ads, plans and favorites are hidden (not deleted).
// To bring the whole site back, change true to false.
const SHOP_ONLY=true;
// PAYPAL "BUY" BUTTON: shown only on products posted by the accounts listed in sellerIds (your own store account).
// clientId = PayPal Business > developer.paypal.com > Apps & Credentials > Live > Client ID (public, safe to put here).
// sellerIds = your account's User UID from Supabase > Authentication > Users. Leave either empty to hide the button.
const PAYPAL={clientId:"",sellerIds:[]};
const canPay=p=>!!(PAYPAL.clientId&&p&&!p.sample&&p.sid&&PAYPAL.sellerIds.includes(p.sid)&&p.price>0);
const SAMPLE=[
 ["Sea Ray SLX 280","lancha","miami-beach",149000,2021,28,"1x Mercury 350 HP",180,"#FFFFFF","#0F7C8C"],
 ["Boston Whaler 330 Outrage","pesca","coconut-grove",389000,2022,33,"3x Mercury 300 HP",240,"#F4F1E8","#1D3A5C"],
 ["Azimut 55 Fly","yate","fort-lauderdale",825000,2017,55,"2x Volvo IPS 950",1100,"#FFFFFF","#22303F"],
 ["Yellowfin 36 Offshore","pesca","key-biscayne",310000,2019,36,"3x Mercury 400 HP",520,"#E9EEF2","#C0392B"],
 ["Contender 25 Open","lancha","north-miami",32000,1991,25,"1x Yamaha 300 HP",900,"#FFFFFF","#2C3E50"],
 ["Lagoon 42","catamaran","miami-beach",640000,2023,42,"2x Yanmar 57 HP",1400,"#FAFAF7","#0F7C8C"],
 ["Bertram 30 Express Fisherman","pesca","margarita",59000,1994,30,"2x Caterpillar 3126",2100,"#FFFFFF","#103A6B"],
 ["Grady-White Freedom 325","lancha","lecheria",395000,2026,32,"2x Yamaha 300 HP",60,"#FFFFFF","#5A7184"],
 ["Lancha Peñero 26' Fibra","bote","higuerote",18500,2016,26,"1x Yamaha Enduro 40 HP",1500,"#FFFFFF","#E8590C"],
 ["Beneteau Oceanis 45","velero","puerto-cabello",165000,2013,45,"1x Yanmar 54 HP",2300,"#F7F5EF","#1E4C7A"],
 ["Sunseeker Manhattan 60","yate","la-guaira",690000,2012,60,"2x MAN 1200 HP",1900,"#FFFFFF","#1B2733"],
 ["Bote Pescador 22' Panga","bote","los-roques",12000,2018,22,"1x Suzuki 115 HP",1100,"#F1E9D8","#0F7C8C"],
 ["Intrepid 375 Nomad","lancha","lecheria",275000,2016,37,"3x Yamaha 425 HP",650,"#FFFFFF","#2B2B2B"],
 ["Carver 41 Command Bridge","yate","margarita",185000,2006,41,"2x Cummins 480 HP",1700,"#FFFFFF","#3D5A80"]
].map((a,i)=>[a,i]).filter(([a])=>MARKET==="all"||(CITIES.find(c=>c.id===a[2])||{}).r===MARKET).map(([a,i])=>({id:"s"+i,title:a[0],type:a[1],city:a[2],price:a[3],year:a[4],len:a[5],eng:a[6],hrs:a[7],hull:a[8],stripe:a[9],
 phone:(CITIES.find(c=>c.id===a[2]).r==="mia"?"+1 305 555 01":"+58 414 555 01")+String(10+i),sample:true}));
const PSAMPLE=[
 ["Hélice acero inoxidable 14 x 19 (Yamaha)","Stainless prop 14 x 19 (Yamaha)","repuestos","usado",420,"miami-beach",true],
 ["Chalecos salvavidas USCG tipo III, pack de 4","USCG Type III life jackets, 4-pack","seguridad","nuevo",129,"hialeah",true],
 ["GPS / sonda Garmin ECHOMAP 9 pulgadas","Garmin ECHOMAP 9-inch GPS / fishfinder","electronica","usado",690,"fort-lauderdale",true],
 ["Motor fuera de borda Yamaha 40 HP 2016","Yamaha 40 HP outboard, 2016","motores","usado",3900,"lecheria",false],
 ["Ancla Danforth 13 lb + 30 pies de cadena","Danforth 13 lb anchor + 30 ft chain","accesorios","nuevo",95,"north-miami",true],
 ["Bimini top 4 arcos, lona Sunbrella","4-bow bimini top, Sunbrella canvas","accesorios","usado",260,"margarita",false],
 ["Lote de 6 filtros Racor 500FG","Lot of 6 Racor 500FG filters","filtros","surplus",150,"hialeah",true],
 ["Bomba de achique Rule 1100 GPH","Rule 1100 GPH bilge pump","repuestos","nuevo",45,"coconut-grove",true],
 ["Lote de 6 defensas inflables","Lot of 6 inflatable fenders","surplus","usado",80,"puerto-cabello",false],
 ["Radio VHF Standard Horizon GX1400","Standard Horizon GX1400 VHF radio","electronica","nuevo",160,"miami-beach",true],
 ["Cargador de baterías ProMariner 3 bancos 12 V","ProMariner 3-bank 12 V battery charger","electrico","usado",180,"coconut-grove",true],
 ["Kit impulsor bomba de agua Mercury","Mercury water pump impeller kit","repuestos","nuevo",38,"la-guaira",false],
 ["Silla de pesca con pedestal (surplus de astillero)","Fishing chair with pedestal (yard surplus)","surplus","surplus",210,"higuerote",false]
].map((a,i)=>[a,i]).filter(([a])=>MARKET==="all"||(CITIES.find(c=>c.id===a[5])||{}).r===MARKET).map(([a,i])=>({id:"p"+i,title:{es:a[0],en:a[1]},cat:a[2],cond:a[3],price:a[4],city:a[5],ship:a[6],
 phone:(CITIES.find(c=>c.id===a[5]).r==="mia"?"+1 786 555 02":"+58 424 555 02")+String(10+i),sample:true}));
const ADSAMPLE=[
 {n:"Servicio Marino Margarita",c:"Porlamar, Margarita",m:{es:"Mantenimiento de motores fuera de borda en marina o a domicilio.",en:"Outboard engine service, at the marina or at your dock."},p:"+58 414 555 0190"},
 {n:"Tapicería Náutica Oriente",c:"Lechería, VE",m:{es:"Cojines, biminis y lonas a la medida.",en:"Custom cushions, biminis and canvas."},p:"+58 414 555 0191"},
 {n:"Carga Miami–La Guaira",c:"Doral, FL",m:{es:"Envío de repuestos y lanchas pequeñas a Venezuela.",en:"Shipping parts and small boats to Venezuela."},p:"+1 786 555 0192"}];

const store={trySet(k,v){try{localStorage.setItem("bb_"+k,JSON.stringify(v));return true}catch(e){return false}},get(k,d){try{const v=localStorage.getItem("bb_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("bb_"+k,JSON.stringify(v))}catch(e){}}};
let S={lang:(()=>{const v=store.get("lang",MARKET==="mia"?"en":"es");return ["en","es"].includes(v)?v:(MARKET==="mia"?"en":"es")})(),plan:store.get("plan",{id:"free"}),favs:store.get("favs",[]),mine:store.get("mine",[]),mineP:store.get("mineP",[]),ads:store.get("ads",[]),
 region:"all",rzone:"all",rents:store.get("rents",[]),bizL:store.get("bizL",[]),ncat:"all",type:"all",cat:"all",view:"all",sell:"boat",calc:store.get("calc",{b:2,p:10})};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const t=k=>{const o=MARKET==="mia"&&TUS[S.lang];return o&&k in o?o[k]:T[S.lang][k]};
const fmt=n=>{n=+n||0;return "$"+(n%1?n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):n.toLocaleString("en-US"))};
const money=n=>"$"+n.toFixed(2);
const ft2m=f=>(f*0.3048).toFixed(1);
const LIVE={on:false,uid:null,sessionEpoch:0,owner:false,me:null,boats:[],prods:[],ads:[],sellers:0,db:null,assets:null,ref:null,q:Promise.resolve(),status:"local"};
// TBB-05: each asynchronous private operation belongs to one authenticated session.
const sessionSnapshot=()=>({sb:LIVE.sb,uid:LIVE.uid,epoch:LIVE.sessionEpoch});
const sessionCurrent=s=>!!s&&s.sb===LIVE.sb&&s.uid===LIVE.uid&&s.epoch===LIVE.sessionEpoch;
const localDemoAllowed=()=>["localhost","127.0.0.1","[::1]"].includes(location.hostname)&&!LIVE.on;
const canPublish=()=>LIVE.on?(!LIVE.sb||LIVE.status==="ok"):localDemoAllowed();
function requirePublish(){if(canPublish())return true;toast(t("publishUnavailable"));return false}
const boats=()=>[...(LIVE.on?LIVE.boats:(localDemoAllowed()?S.mine.map(x=>({...x,mine:true})):[])),...SAMPLE].filter(inMarket);
const DELIVS=["pickup","local","ship","intl"];
const dv=x=>DELIVS.includes(x.deliv)?x.deliv:(x.ship?"ship":"pickup");
const prods=()=>[...(LIVE.on?LIVE.prods:(localDemoAllowed()?S.mineP.map(x=>({...x,mine:true})):[])),...PSAMPLE].filter(inMarket);
const myBoats=()=>LIVE.on?(LIVE.me?LIVE.me.boats:[]):S.mine;
const myProds=()=>LIVE.on?(LIVE.me?LIVE.me.products:[]):S.mineP;
const photosOf=x=>{const a=Array.isArray(x.photos)?x.photos:[];return x.photo&&/^[0-9a-f]{32}$/.test(x.photo)?[{a:x.photo},...a]:a};
const imgTag=(f,x)=>f.a&&/^[0-9a-f]{32}$/.test(f.a)?`<img src="${blobUrl(f.a)}" alt="" loading="lazy">`:f.d&&/^[A-Za-z0-9_-]{1,60}$/.test(f.d)?`<img data-ph="${esc(x.sid||"")}|${f.d}" alt="">`:f.u&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f.u)?`<img src="${f.u}" alt="">`:"";
const picOf=x=>{const f=photosOf(x)[0];return f?imgTag(f,x):""};
const galOf=x=>{const L=photosOf(x).map(f=>imgTag(f,x)).filter(Boolean);return L.length>1?`<div class="gal">${L.join("")}</div><button type="button" class="garr l" data-gal="-1" aria-label="Previous">‹</button><button type="button" class="garr r" data-gal="1" aria-label="Next">›</button><span class="gcount">📷 ${L.length}</span>`:L[0]||""};
const ownerTag=x=>x.sample?t("example"):x.mine?t("yours"):(x.seller?esc(x.seller):"");
const city=id=>CITIES.find(c=>c.id===id)||{id:"",r:MARKET==="all"?"vz":MARKET,z:"",n:"—"};
const ptitle=p=>typeof p.title==="string"?p.title:p.title[S.lang];
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
function limits(){if(LIVE&&LIVE.owner)return{b:200,p:500,admin:true};if(FREE_LAUNCH)return{b:50,p:200,free:true};const p=S.plan;if(p.id==="pop")return{b:5,p:20};if(p.id==="extra")return{b:p.b,p:p.p};return{b:1,p:5}}
function planName(){if(FREE_LAUNCH)return t("freePlanName");return S.plan.id==="pop"?t("planPop"):S.plan.id==="extra"?t("planExtra"):t("planFree")}
const extraTotal=c=>c.b*PRICE.boat+c.p*PRICE.prod;

function boatSVG(b){
 const sky=b.type==="velero"||b.type==="catamaran"?"#BFE3F0":"#CDEBF5",sea="#1B7FA3";let body="";
 if(b.type==="yate"){body=`<path d="M40 130 L300 130 L280 160 L70 160 Z" fill="${b.hull}"/><path d="M40 130 L300 130 L296 138 L46 138 Z" fill="${b.stripe}"/>
  <path d="M90 130 L110 100 L250 100 L270 130 Z" fill="${b.hull}" stroke="#c9d3dc"/><path d="M120 100 L135 80 L225 80 L240 100Z" fill="${b.hull}" stroke="#c9d3dc"/>
  <rect x="120" y="108" width="120" height="12" rx="3" fill="#1d2b3a"/><rect x="145" y="86" width="70" height="8" rx="3" fill="#1d2b3a"/>`}
 else if(b.type==="velero"){body=`<path d="M70 135 L290 135 L270 160 L90 160Z" fill="${b.hull}"/><path d="M70 135 L290 135 L287 141 L73 141Z" fill="${b.stripe}"/>
  <rect x="178" y="30" width="4" height="105" fill="#555"/><path d="M182 34 L182 128 L262 128Z" fill="#fff" stroke="#ccd"/><path d="M178 44 L178 128 L112 128Z" fill="#f4f4f4" stroke="#ccd"/>`}
 else if(b.type==="catamaran"){body=`<path d="M70 140 L290 140 L280 160 L80 160Z" fill="${b.hull}"/><path d="M90 125 L270 125 L280 140 L80 140Z" fill="${b.hull}" stroke="#c9d3dc"/>
  <rect x="120" y="128" width="110" height="8" rx="3" fill="#1d2b3a"/><rect x="178" y="30" width="4" height="95" fill="#555"/><path d="M182 36 L182 120 L250 120Z" fill="#fff" stroke="#ccd"/><rect x="74" y="152" width="212" height="4" fill="${b.stripe}"/>`}
 else {const P=b.type==="pesca";body=`<path d="M50 135 L300 128 L270 160 L80 160Z" fill="${b.hull}"/><path d="M52 135 L300 128 L296 136 L56 142Z" fill="${b.stripe}"/>
  <path d="M150 128 L160 ${P?95:108} L215 ${P?95:108} L222 128Z" fill="none" stroke="#2a3644" stroke-width="3"/><rect x="152" y="${P?92:105}" width="68" height="5" fill="#2a3644"/>
  ${P?'<path d="M185 92 L185 60 M170 92 L170 70" stroke="#2a3644" stroke-width="2"/>':""}<rect x="60" y="128" width="16" height="32" rx="3" fill="#2a3644"/>`}
 return `<svg viewBox="0 0 340 212" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(b.title)}"><rect width="340" height="212" fill="${sky}"/><circle cx="290" cy="45" r="20" fill="#FFE29A"/>
  <rect y="150" width="340" height="62" fill="${sea}"/><path d="M0 158 Q20 152 40 158 T80 158 T120 158 T160 158 T200 158 T240 158 T280 158 T320 158 T360 158" stroke="#7FD0E8" stroke-width="2" fill="none"/>${body}
  <path d="M60 170 Q120 166 170 172 T300 168" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></svg>`;
}
function prodSVG(p){
 const bg={accesorios:"#E3EEF5",repuestos:"#EDE7DD",motores:"#E2E8EE",electronica:"#E1ECEA",electrico:"#FFF4CC",seguridad:"#FBE7DA",filtros:"#FBE9DF",pinturas:"#E1EDF6",limpieza:"#E2F5F7",surplus:"#F3EFD9"}[p.cat]||"#E3EEF5";
 let g="";const ink="#23384D";
 if(p.cat==="repuestos")g=`<circle cx="170" cy="106" r="14" fill="${ink}"/>${[0,120,240].map(a=>`<ellipse cx="170" cy="66" rx="16" ry="40" fill="#8FA3B5" transform="rotate(${a} 170 106)"/>`).join("")}<circle cx="170" cy="106" r="10" fill="#C9D3DC"/>`;
 else if(p.cat==="seguridad")g=`<path d="M130 60 h30 l10 14 l10 -14 h30 v96 h-80z" fill="#E8590C"/><rect x="138" y="96" width="64" height="8" fill="#F7F7F7"/><rect x="138" y="120" width="64" height="8" fill="#F7F7F7"/>`;
 else if(p.cat==="electronica")g=`<rect x="110" y="56" width="120" height="90" rx="10" fill="${ink}"/><rect x="120" y="66" width="100" height="62" rx="4" fill="#1B7FA3"/><path d="M124 116 Q150 90 170 110 T216 96" stroke="#FFD23F" stroke-width="3" fill="none"/><circle cx="200" cy="136" r="4" fill="#8FA3B5"/>`;
 else if(p.cat==="electrico")g=`<rect x="118" y="70" width="104" height="80" rx="8" fill="${ink}"/><rect x="134" y="58" width="16" height="14" rx="2" fill="#5E7386"/><rect x="190" y="58" width="16" height="14" rx="2" fill="#5E7386"/><path d="M176 80 l-22 36 h16 l-8 26 l26 -38 h-16 l10 -24z" fill="#FFD23F"/>`;
 else if(p.cat==="motores")g=`<rect x="140" y="40" width="60" height="58" rx="12" fill="${ink}"/><rect x="156" y="98" width="28" height="56" fill="#5E7386"/><path d="M150 154 h56 l-8 12 h-48z" fill="#5E7386"/><rect x="150" y="54" width="40" height="8" rx="3" fill="#E8590C"/>`;
 else if(p.cat==="filtros")g=`<rect x="140" y="52" width="60" height="16" rx="4" fill="#5E7386"/><rect x="144" y="68" width="52" height="84" rx="8" fill="#E8590C"/><rect x="144" y="92" width="52" height="10" fill="${ink}"/><rect x="152" y="152" width="36" height="14" rx="3" fill="#C9D3DC"/>`;
 else if(p.cat==="pinturas")g=`<rect x="126" y="70" width="88" height="86" rx="8" fill="#1B7FA3"/><ellipse cx="170" cy="70" rx="44" ry="10" fill="#8FA3B5"/><rect x="126" y="100" width="88" height="26" fill="#F7F7F7"/><path d="M140 64 Q170 30 200 64" stroke="${ink}" stroke-width="4" fill="none"/><path d="M200 156 q6 14 0 22 q-6 -8 0 -22z" fill="#1B7FA3"/>`;
 else if(p.cat==="limpieza")g=`<rect x="146" y="76" width="50" height="84" rx="10" fill="#3CC2D1"/><rect x="156" y="56" width="22" height="22" fill="${ink}"/><path d="M178 60 h22 v8 h-22z" fill="${ink}"/><rect x="152" y="104" width="38" height="22" rx="3" fill="#F7F7F7"/><circle cx="222" cy="62" r="6" fill="#BFEAF0"/><circle cx="236" cy="78" r="4" fill="#BFEAF0"/><circle cx="218" cy="86" r="3" fill="#BFEAF0"/>`;
 else if(p.cat==="accesorios")g=`<path d="M170 46 v96 M140 70 h60" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><path d="M118 118 Q170 170 222 118" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="170" cy="44" r="10" fill="none" stroke="${ink}" stroke-width="6"/>`;
 else g=`<path d="M110 80 l60 -26 l60 26 v62 l-60 26 l-60 -26z" fill="#C9A86A"/><path d="M110 80 l60 26 l60 -26 M170 106 v62" stroke="#8A6D3B" stroke-width="3" fill="none"/><rect x="146" y="118" width="48" height="14" rx="2" fill="#F7F1E1" transform="skewY(-20) translate(0 60)"/>`;
 return `<svg viewBox="0 0 340 212" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(ptitle(p))}"><rect width="340" height="212" fill="${bg}"/>${g}</svg>`;
}

function boatCard(b){
 const c=city(b.city),fav=S.favs.includes(b.id);
 if(b.sample)return `<article class="card sold"><div class="pic">${SAMPLE_PHOTOS[b.id]?`<img src="${SAMPLE_PHOTOS[b.id]}" alt="${esc(b.title)}" loading="lazy" decoding="async">`:sceneSVG(b)}<span class="badge ${c.r}">${badgeTxt(c)}</span><div class="soldrib"><span>${t("sold")}</span></div></div>
  <div class="body" aria-disabled="true"><h3>${esc(b.title)}</h3><span class="price">${fmt(b.price)}</span>
   <span class="specs"><span>${b.year}</span><span>${b.len} ft · ${ft2m(b.len)} m</span><span>${t("types")[b.type]}</span></span>
   <span class="loc">📍 ${c.n}</span><span class="example">${t("soldNote")}</span></div></article>`;
 return `<article class="card"><div class="pic" data-open="${b.id}" title="${esc(b.title)}">${picOf(b)||boatSVG(b)}<span class="badge ${c.r}">${badgeTxt(c)}</span>
  <button class="fav" data-fav="${b.id}" aria-pressed="${fav}" aria-label="Favorite">${fav?"♥":"♡"}</button></div>
  <button class="body" data-open="${b.id}"><h3>${esc(b.title)}</h3><span class="price">${fmt(b.price)}</span>
   <span class="specs"><span>${b.year}</span><span>${b.len} ft · ${ft2m(b.len)} m</span><span>${t("types")[b.type]}</span></span>
   <span class="loc">📍 ${c.n}</span><span class="example">${ownerTag(b)}</span></button></article>`;
}
// TBB-10: visible manufacturer identity before opening an available listing.
function productCardReference(p){
 const brand=typeof p.brand==="string"?p.brand.trim():"",part=typeof p.part==="string"?p.part.trim():"";
 if(!brand&&!part)return "";
 return `<span class="product-reference">${brand?`<span class="product-brand">${esc(brand)}</span>`:""}${part?`<span class="product-part">${t("pPartS")}: ${esc(part)}</span>`:""}</span>`;
}
function productCardDelivery(p){
 return `<span class="product-delivery">${esc(t("delivs")[dv(p)]||"")}</span>`;
}
function prodCard(p){
 const c=city(p.city);
 if(p.sample)return `<article class="card sold"><div class="pic">${prodSVG(p)}<span class="badge ${c.r}">${badgeTxt(c)}</span><div class="soldrib"><span>${t("sold")}</span></div></div>
  <div class="body" aria-disabled="true"><h3>${esc(ptitle(p))}</h3><span class="buy-row"><span class="price">${fmt(p.price)}</span></span>
   ${psShort(p)?`<span class="specs">${esc(psShort(p))}</span>`:""}<span class="loc">📍 ${c.n}</span><span class="example">${t("soldNote")}</span></div></article>`;
 return `<article class="card"><div class="pic" data-popen="${p.id}" title="${esc(ptitle(p))}">${picOf(p)||prodSVG(p)}<span class="badge ${c.r}">${badgeTxt(c)}</span><span class="cond ${p.cond}">${t("conds")[p.cond]}</span></div>
  <button class="body" data-popen="${p.id}"><h3>${esc(ptitle(p))}</h3>
   ${productCardReference(p)}
   <span class="buy-row"><span class="price">${fmt(p.price)}</span><small>${canPay(p)?t("buyNow"):t("shopViewDetails")}</small></span>
   ${psShort(p,false)?`<span class="specs">${esc(psShort(p,false))}</span>`:""}<span class="loc">📍 ${c.n}</span>${productCardDelivery(p)}${canPay(p)?`<span class="ship">🔒 ${t("ppBadge")}</span>`:""}<span class="example">${ownerTag(p)}</span></button></article>`;
}
function adCard(a,mine){return `<div class="ad"><span class="lbl">${t("adLbl")}${mine?"":" · "+t("example")}</span><h3>${esc(a.n)}</h3><p>${esc(typeof a.m==="string"?a.m:a.m[S.lang])}</p><span class="loc">📍 ${esc(a.c)}</span><span class="tel">${esc(a.p)}</span></div>`}

function fillSelect(sel,pairs){const v=sel.value;sel.innerHTML=pairs.map(([k,l])=>`<option value="${k}">${l}</option>`).join("");if(pairs.some(p=>p[0]===v))sel.value=v}

// USA mode only: page title, meta description, the Guides link in the top menu.
function renderUSA(){
 document.title=S.lang==="es"?"The BuoyBoat · Botes, yates y repuestos marinos en Miami y el Sur de Florida":"The BuoyBoat · Boats, yachts and marine parts in Miami & South Florida";
 const m=document.querySelector('meta[name="description"]');if(m)m.content=S.lang==="es"?"Compra y vende botes, yates, motores y repuestos marinos en Miami, Fort Lauderdale, los Cayos y Palm Beach. Guías náuticas gratis.":"Buy and sell boats, yachts, engines and marine parts in Miami, Fort Lauderdale, the Florida Keys and Palm Beach. Free boating guides.";
 document.body.classList.add("us");$("#navGuides").hidden=false}
function render(){
 document.body.classList.toggle("usa-only",USA_ONLY);document.body.classList.toggle("shop-only",SHOP_ONLY);document.body.classList.toggle("us",MARKET==="mia");
 const logo=$(".logo");logo.href=SHOP_ONLY?"#tienda":"#barcos";logo.dataset.go=SHOP_ONLY?"tienda":"barcos";
 $("#logoSub").textContent=SHOP_ONLY?"More Marine Products":(S.lang==="es"?"Botes · Repuestos · Rentas":"Boats · Parts · Rentals");
 $$("input[type=tel]").forEach(el=>{if(el.id.endsWith("PhoneIn"))el.placeholder=MARKET==="mia"?"+1 305 555 0100":"+58 414 555 0100"});
 if(SHOP_ONLY){document.body.classList.add("shop-only");if(location.hash!=="#tienda")try{history.replaceState(null,"",location.pathname+location.search+"#tienda")}catch(e){location.hash="tienda"}}
 document.documentElement.lang=S.lang;
 $$("[data-i]").forEach(el=>{const v=t(el.dataset.i);if(typeof v==="string")el.innerHTML=v});
 $$("[data-ph]").forEach(el=>el.placeholder=t(el.dataset.ph));
 $$("[data-a11y]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.a11y)));
 $("#fMax").placeholder=$("#pMax").placeholder=t("noLimit");
 $("#lang-es").setAttribute("aria-pressed",S.lang==="es");$("#lang-en").setAttribute("aria-pressed",S.lang==="en");
 $$("[data-mkt]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mkt===MARKET));
 if(MARKET==="mia")renderUSA();
 if(SHOP_ONLY){document.title=t("shopTitleDoc");const m=document.querySelector('meta[name="description"]');if(m)m.content=t("shopMeta");}
 syncShopFilters();
 $("#wvLead").textContent=t(MARKET==="mia"?"wvLeadUS":"wvLeadVE");
 $("#planPill").textContent=LIVE.owner?"⭐ Admin":planName();
 const shop=location.hash==="#tienda",rentV=location.hash==="#rentas",biz=location.hash==="#negocios",rent=rentV||biz;
 $("#viewBoats").hidden=shop||rent;$("#viewShop").hidden=!shop;$("#viewRent").hidden=!rentV;$("#viewBiz").hidden=!biz;$("#anuncios").hidden=rent;
 $$("nav button").forEach(b=>b.setAttribute("aria-current",(b.dataset.go==="tienda"&&shop)||(b.dataset.go==="rentas"&&rentV)||(b.dataset.go==="negocios"&&biz)||(b.dataset.go==="favoritos"&&S.view==="fav"&&!shop&&!rent)||(b.dataset.go==="barcos"&&!shop&&!rent&&S.view!=="fav")));
 // boats filters
 $("#types").innerHTML=[["all",t("allTypes")],...Object.entries(t("types"))].map(([k,v])=>`<button type="button" class="chip" data-type="${k}" aria-pressed="${S.type===k}">${v}</button>`).join("");
 fillSelect($("#fMake"),[["",t("anyMake")],...BRANDS.map(x=>[x,x])]);
 fillSelect($("#fCity"),[["",t("anyCity")],...ACITY.filter(c=>S.region==="all"||c.z===S.region).map(c=>[c.id,c.n])]);
 fillSelect($("#fSort"),[["new",t("sortNew")],["low",t("sortLow")],["high",t("sortHigh")],["len",t("sortLen")]]);
 if(MARKET==="mia")$("#bRegs").innerHTML=REGS().map(([k,i])=>`<button class="chip" data-region="${k}" aria-pressed="false">${t(i)}</button>`).join("");
 $$("[data-region]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.region===S.region));
 // shop filters
 $("#cats").innerHTML=Object.entries(t("cats")).map(([k,v])=>`<button type="button" class="chip" data-cat="${k}" aria-pressed="${S.cat===k}">${v}</button>`).join("");
 fillSelect($("#pCond"),Object.entries(t("conds")));
 fillSelect($("#pLoc"),[["",t("anyCity")],...ACITY.map(c=>[c.id,c.n])]);fillSelect($("#pDeliv"),[["all",t("anyDeliv")],...Object.entries(t("delivs"))]);fillSelect($("#pDelivIn"),Object.entries(t("delivs")));
 fillSelect($("#pSort"),[["new",t("sortNew")],["low",t("sortLow")],["high",t("sortHigh")]]);
 // forms
 fillSelect($("#sTypeIn"),Object.entries(t("types")));fillSelect($("#sCityIn"),ACITY.map(c=>[c.id,c.n]));
 fillSelect($("#pCatIn"),Object.entries(t("cats")).filter(([k])=>k!=="all"));fillSelect($("#pCondIn"),Object.entries(t("conds")).filter(([k])=>k!=="all"));fillSelect($("#pCityIn"),ACITY.map(c=>[c.id,c.n]));
 fillSpecSelects();renderPlans();renderSell();renderAds();renderGrid();renderShop();renderRent();
}
function renderPlans(){
 if(FREE_LAUNCH)return renderFreePromo();
 const id=S.plan.id,c=S.calc;
 const li=a=>`<ul>${a.map(f=>`<li>${f}</li>`).join("")}</ul>`;
 $("#plans").innerHTML=`
 <div class="plan"><h3>${t("planFree")}</h3><div class="amt">${t("free")}</div>${li(t("fFree"))}
  <button class="btn ${id==="free"?"ghost":"sea"}" data-plan="free" ${id==="free"?"disabled":""}>${id==="free"?t("current"):t("choose")}</button></div>
 <div class="plan hot"><span class="tag">${t("popular")}</span><h3>${t("planPop")}</h3><div class="amt">${money(PRICE.pop)} <small>${t("perMonth")}</small></div>${li(t("fPop"))}
  <button class="btn ${id==="pop"?"ghost":""}" data-plan="pop" ${id==="pop"?"disabled":""}>${id==="pop"?t("current"):t("choose")}</button></div>
 <div class="plan"><h3>${t("planExtra")}</h3><div class="amt">${money(extraTotal(c))} <small>${t("perMonth")}</small></div>${li(t("fExtra"))}
  <div class="calc">
   <div class="step"><span>${t("boatsW")} · ${money(PRICE.boat)}</span><span class="ctl"><button type="button" data-step="b" data-d="-1" aria-label="-">−</button><output>${c.b}</output><button type="button" data-step="b" data-d="1" aria-label="+">+</button></span></div>
   <div class="step"><span>${t("prodsW")} · ${money(PRICE.prod)}</span><span class="ctl"><button type="button" data-step="p" data-d="-1" aria-label="-">−</button><output>${c.p}</output><button type="button" data-step="p" data-d="1" aria-label="+">+</button></span></div>
   <div class="tot"><span>${t("totalW")}</span><span>${money(extraTotal(c))}</span></div></div>
  <button class="btn sea" data-plan="extra">${id==="extra"?(S.plan.b===c.b&&S.plan.p===c.p?t("current"):t("update")):t("choose")}</button></div>`;
}
function renderSell(){
 if(!S.edit)S.sell=location.hash==="#tienda"?"prod":"boat";
 const L=limits(),nb=myBoats().length,np=myProds().length,isB=S.sell==="boat";
 $("#sellH").textContent=isB?t("sellTB"):t("sellTP");
 renderLive();
 $("#usage").innerHTML=`<span>${L.admin?"⭐ Admin":planName()}</span>${SHOP_ONLY?"":`<span>${t("boatsW")}: <strong>${L.admin?nb+" · ∞":t("used")(nb,L.b)}</strong></span>`}<span>${t("prodsW")}: <strong>${L.admin?np+" · ∞":t("used")(np,L.p)}</strong></span>`;
 const needAcct=LIVE.on&&(LIVE.sb?!sellerOK():!LIVE.me),full=!canPublish()||needAcct||(!S.edit&&(isB?nb>=L.b:np>=L.p));
 $("#sellLock").hidden=!full;$("#lockTxt").textContent=!canPublish()?t("publishUnavailable"):needAcct?(LIVE.uid?t("needReg"):t("needAcct")):isB?t("lockBoat"):t("lockProd");
 const lb=$("#sellLock .btn");lb.hidden=!canPublish();if(needAcct){lb.removeAttribute("data-go");lb.id="lockAcct";lb.textContent=LIVE.uid?t("regFinish"):t("signUp")}else{lb.dataset.go="planes";lb.id="";lb.textContent=t("seePlans")}
 $$(".photo-f").forEach(el=>el.hidden=false);
 if(typeof renderEdit==="function")renderEdit();
 {const ph=(LIVE.me&&LIVE.me.phone)||(LIVE.priv&&LIVE.priv.phone)||"";if(ph)["#sPhoneIn","#pPhoneIn"].forEach(q=>{if(!$(q).value)$(q).value=ph})}
 $("#sellForm").hidden=!isB;$("#prodForm").hidden=isB;
 $$(`#${isB?"sellForm":"prodForm"} input,#${isB?"sellForm":"prodForm"} select,#${isB?"sellForm":"prodForm"} textarea,#${isB?"sellForm":"prodForm"} button`).forEach(el=>el.disabled=full);
}
function renderAds(){
 $("#adRow").innerHTML=(LIVE.on?LIVE.ads:S.ads).map(a=>adCard(a,true)).join("")+ADSAMPLE.map(a=>adCard(a,false)).join("")+
  `<div class="ad cta"><span class="lbl" style="color:inherit">${t("launchTag")}</span><h3>${t("adCtaT")}</h3><p>${t("adCtaP")}</p><button class="btn" type="button" id="adOpen">${t("adCtaB")}</button></div>`;
}
// Sold demo listings go last, and stay folded behind a button while there are real listings to show.
const SOLDV={b:false,p:false},SOLDN={b:0,p:0};
function soldLast(list,k){const real=list.filter(x=>!x.sample),sold=list.filter(x=>x.sample);SOLDN[k]=real.length&&!SOLDV[k]?sold.length:0;
 return real.length&&!SOLDV[k]?real:[...real,...sold]}
const soldBtn=(list,k)=>SOLDN[k]?`<div class="soldmore"><button type="button" class="btn sm ghost" data-showsold="${k}">${t("showSold")(SOLDN[k])}</button></div>`:"";
function renderGrid(){
 const q=$("#q").value.trim().toLowerCase(),cityV=$("#fCity").value,makeV=$("#fMake").value,max=+$("#fMax").value||Infinity,minL=+$("#fLen").value||0,sort=$("#fSort").value||"new";
 let list=boats().filter(b=>{const c=city(b.city);
  if(S.view==="fav"&&!S.favs.includes(b.id))return false;if(S.region!=="all"&&c.z!==S.region)return false;if(S.type!=="all"&&b.type!==S.type)return false;
  if(cityV&&b.city!==cityV)return false;if(b.price>max||b.len<minL)return false;
  if(makeV&&brandOf(b)!==makeV)return false;
  if(q&&!(b.title+" "+c.n+" "+b.eng+" "+brandOf(b)+" "+((b.specs&&b.specs.model)||"")).toLowerCase().includes(q))return false;return true});
 if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else if(sort==="len")list.sort((a,b)=>b.len-a.len);
 list=soldLast(list,"b");
 $("#resTitle").textContent=S.view==="fav"?t("favTitle"):t("resTitle");
 $("#count").textContent=t("results")(list.length);
 $("#stCount").textContent=boats().length;$("#stProd").textContent=prods().length;
 $("#grid").innerHTML=list.length?list.map(boatCard).join("")+soldBtn(list,"b"):`<div class="empty">${S.view==="fav"?t("emptyFav"):t("empty")}</div>`;
}
// TBB-04: distinguish live inventory, cached/local listings, and sold samples.
function shopPriceLimit(value){
 if(String(value).trim()==="")return Infinity;
 const n=Number(value);return Number.isFinite(n)&&n>=0?n:Infinity;
}
function shopResultLabel(real,examples,on,status){
 const label=on&&status==="ok"?t("shopAvailable")(real):t("shopUnverified")(real);
 return examples?label+" · "+t("shopExampleCount")(examples):label;
}
function renderCatalogStatus(){
 const el=$("#pStatus");if(!el)return;
 const msg=LIVE.on&&LIVE.status==="ok"?"":LIVE.status==="loading"?t("shopLoading"):LIVE.status==="slow"?t("shopSlow"):t("shopOffline");
 el.textContent=msg;el.hidden=!msg;
}
function syncShopFilters(){
 const toggle=$("#pFilterToggle");if(!toggle)return;
 const open=toggle.getAttribute("aria-expanded")==="true";
 $("#pFilterLabel").textContent=t(open?"shopHideFilters":"shopShowFilters");
 $("#pFilterChevron").textContent=open?"⌃":"⌄";
}
// TBB-09: tolerant buyer search across the same public catalog fields.
// Part-number punctuation can vary between a label, manual, and seller listing.
// Compact matching is limited to the part field, never concatenates unrelated fields.
function shopNormalize(value){
 return String(value??"").normalize("NFKD").replace(/\p{M}+/gu,"").toLowerCase()
   .replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
}
function shopQuery(value){
 const raw=String(value??"").trim(),normalized=shopNormalize(raw),terms=normalized?normalized.split(" "):[];
 return {active:raw.length>0,normalized,terms,compact:terms.join(""),
   explicitPart:!(/\s/u.test(raw))&&/\d/.test(raw)&&/[-./_]/.test(raw)};
}
function shopMatches(p,c,q){
 if(!q.active)return true;
 if(!q.terms.length)return false;
 const part=shopNormalize(p.part),partCompact=part.replace(/ /g,"");
 const haystack=shopNormalize([ptitle(p),c.n,p.brand,p.part,...psPairs(p).map(a=>a[1])].filter(v=>v!=null).join(" "));
 // A compact reference must match within the actual part field. For an explicit
 // punctuated reference, don't equate separate fragments with a different model.
 if(q.explicitPart)return (q.compact.length>=3&&partCompact.includes(q.compact))||haystack.includes(q.normalized);
 if(q.compact.length>=3&&/\d/.test(q.compact)&&partCompact.includes(q.compact))return true;
 return q.terms.every(term=>haystack.includes(term)||(term.length>=3&&/\d/.test(term)&&partCompact.includes(term)));
}
function renderShop(){
 const q=shopQuery($("#pq").value),cond=$("#pCond").value||"all",loc=$("#pLoc").value||"",max=shopPriceLimit($("#pMax").value),dlv=$("#pDeliv").value||"all",sort=$("#pSort").value||"new";
 const {subF,brF}=shopSubFilters();
 let list=prods().filter(p=>{const c=city(p.city);
  if(S.cat!=="all"&&p.cat!==S.cat)return false;if(cond!=="all"&&p.cond!==cond)return false;if(subF&&subF.v){const sv=(p.ps||{})[subF.k];if(subF.v==="other"?(sv!=="other"):(sv!==subF.v))return false}if(brF&&(p.brand||"").trim().toLowerCase()!==brF)return false;if(loc&&p.city!==loc)return false;
  if(p.price>max)return false;if(dlv!=="all"&&dv(p)!==dlv)return false;if(!shopMatches(p,c,q))return false;return true});
 if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);
 list=soldLast(list,"p");
 $("#pTitle").textContent=S.cat==="all"?t("pTitle"):t("cats")[S.cat];
 const real=list.filter(p=>!p.sample).length,examples=list.length-real;
 $("#pCount").dataset.real=String(real);$("#pCount").dataset.examples=String(examples);
 $("#pCount").textContent=shopResultLabel(real,examples,LIVE.on,LIVE.status);
 renderCatalogStatus();
 $("#pgrid").innerHTML=list.length?list.map(prodCard).join("")+soldBtn(list,"p"):`<div class="empty shop-empty"><p>${t("emptyProd")}</p><button type="button" class="btn ghost" data-shop-reset>${t("reset")}</button></div>`;
}
function waLink(phone,title){
 const raw=String(phone||"").trim();let d=raw.replace(/\D/g,"");
 if(raw.startsWith("+")){}else if(d.startsWith("00"))d=d.slice(2);
 else if(MARKET==="mia"&&/^\d{10}$/.test(d))d="1"+d;
 else if(MARKET!=="mia"&&/^0\d{10}$/.test(d))d="58"+d.slice(1);
 else if(MARKET!=="mia"&&/^4\d{9}$/.test(d))d="58"+d;
 return /^[1-9]\d{7,14}$/.test(d)?`https://wa.me/${d}?text=${encodeURIComponent(t("waMsg")(title||""))}`:"";
}
function openBoat(id){
 const b=boats().find(x=>x.id===id),c=city(b.city);$("#modal").dataset.kind="b";$("#modal").dataset.id=id;
 $("#modal").innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="pic">${galOf(b)||boatSVG(b)}</div><div class="in">
  <div class="row"><h3>${esc(b.title)}</h3><span class="price" style="font-size:24px">${fmt(b.price)}</span></div>
  <div class="spec-table"><div><span>${t("typ")}</span><strong>${t("types")[b.type]}</strong></div><div><span>${t("yr")}</span><strong>${b.year}</strong></div>
   <div><span>${t("len")}</span><strong>${b.len} ft / ${ft2m(b.len)} m</strong></div><div><span>${t("eng")}</span><strong>${esc(b.eng||"—")}</strong></div>
   <div><span>${t("hrs")}</span><strong>${b.hrs?b.hrs.toLocaleString("en-US"):"—"}</strong></div><div><span>${t("loc")}</span><strong>${c.n}</strong></div>${specRows(b)}</div>${specChips(b)}
  ${b.desc?`<p style="margin:0">${esc(b.desc)}</p>`:""}${contactBlock(b.phone,false,b.title,b,"b")}${b.sample?`<span class="example">${t("example")}</span>`:""}<div style="display:flex;gap:8px;flex-wrap:wrap">${editBtn(b,"boats")}${delBtn(b,"boats")}</div></div>`;
 $("#scrim").hidden=false;$("#modal .close").focus();
}
function openProd(id){
 const p=prods().find(x=>x.id===id),c=city(p.city);$("#modal").dataset.kind="p";$("#modal").dataset.id=id;
 $("#modal").innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="pic">${galOf(p)||prodSVG(p)}</div><div class="in">
  <div class="row"><h3>${esc(ptitle(p))}</h3><span class="price" style="font-size:24px">${fmt(p.price)}</span></div>
  <div class="spec-table"><div><span>${t("cat")}</span><strong>${t("cats")[p.cat]}</strong></div><div><span>${t("cnd")}</span><strong>${t("conds")[p.cond]}</strong></div>${psRows(p)}
   <div><span>${t("loc")}</span><strong>${c.n}</strong></div><div><span>${t("pDelivL")}</span><strong>${t("delivs")[dv(p)]}</strong></div>${p.brand?`<div><span>${t("pBrandS")}</span><strong>${esc(p.brand)}</strong></div>`:""}${p.part?`<div><span>${t("pPartS")}</span><strong>${esc(p.part)}</strong></div>`:""}<div><span>${t("pQtyS")}</span><strong>${p.qty||1}</strong></div>${p.neg?`<div><span>${t("sPrice")}</span><strong>${t("pNegS")}</strong></div>`:""}</div>
  ${p.desc?`<p style="margin:0">${esc(p.desc)}</p>`:""}${canPay(p)?`<div class="ppbox"><strong>${t("ppBuy")}</strong><div id="ppBtns"></div><small>${t("ppNote")} <a href="/returns/" target="_blank">${t("footReturns")}</a></small></div>`:""}${contactBlock(p.phone,true,ptitle(p),p,"p")}${p.sample?`<span class="example">${t("example")}</span>`:""}<div style="display:flex;gap:8px;flex-wrap:wrap">${editBtn(p,"products")}${delBtn(p,"products")}</div></div>`;
 $("#scrim").hidden=false;$("#modal .close").focus();if(canPay(p))ppRender(p);
}
function toast(m){const el=$("#toast");el.textContent=m;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2600)}
const smooth=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";
function go(w){
 if(SHOP_ONLY&&["barcos","favoritos","rentas","negocios","planes","anuncios","olas"].includes(w))w="tienda";
 if(w==="rentas"){if(location.hash!=="#rentas")location.hash="rentas";else render();window.scrollTo({top:0,behavior:smooth()});return}
 if(w==="negocios"){if(location.hash!=="#negocios")location.hash="negocios";else render();window.scrollTo({top:0,behavior:smooth()});return}
 if(w==="tienda"){if(location.hash!=="#tienda")location.hash="tienda";else render();window.scrollTo({top:0,behavior:smooth()});return}
 if(w==="barcos"||w==="favoritos"){S.view=w==="favoritos"?"fav":"all";if(location.hash==="#tienda"||location.hash==="#rentas"||location.hash==="#negocios")location.hash="barcos";render();
  document.querySelector(w==="favoritos"?"#viewBoats .main":"#viewBoats").scrollIntoView({behavior:smooth()});return}
 if(w==="vender")document.body.classList.add("sell-open");
 document.querySelector("#"+w).scrollIntoView({behavior:smooth()});
}
addEventListener("hashchange",render);

document.addEventListener("click",e=>{
 const el=e.target.closest("button,[data-go],[data-open],[data-popen],[data-ropen]");if(!el)return;const d=el.dataset;
 if(d.ropen){openRent(d.ropen);return}
 if(d.rzone){S.rzone=d.rzone;renderRent();return}
 if(el.id==="rentPostBtn"){$("#rentPost").scrollIntoView({behavior:smooth()});return}
 if(el.id==="rReset"){S.rzone="all";["#rq","#rCapF","#rMaxF"].forEach(q=>$(q).value="");["#rDestF","#rDurF","#rModeF"].forEach(q=>$(q).value="");renderRent();return}
 if(el.id==="rentLockBtn"){openAcct(true);return}
 if(d.go){e.preventDefault();go(d.go);return}
 if(d.region){S.region=d.region;$("#fCity").value="";render();return}
 if(d.type){S.type=d.type;render();return}
 if(d.cat){S.cat=d.cat;renderShop();$$("[data-cat]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===S.cat));return}
 if(d.fav){const i=S.favs.indexOf(d.fav);if(i>=0)S.favs.splice(i,1);else S.favs.push(d.fav);store.set("favs",S.favs);renderGrid();return}
 if(d.open){const bb=boats().find(x=>x.id===d.open);if(bb&&!bb.sample)openBoat(d.open);return}
 if(d.popen){const pp=prods().find(x=>x.id===d.popen);if(pp&&!pp.sample)openProd(d.popen);return}
 if(d.step){const k=d.step;S.calc[k]=Math.max(k==="b"?0:0,Math.min(99,S.calc[k]+ +d.d));store.set("calc",S.calc);renderPlans();return}
 if(d.plan){S.plan=d.plan==="extra"?{id:"extra",b:S.calc.b,p:S.calc.p}:{id:d.plan};store.set("plan",S.plan);if(LIVE.on&&LIVE.me){LIVE.me.plan=S.plan;saveMe()}render();toast(t("activated")(planName()));return}
 if(d.sell){S.sell=d.sell;renderSell();return}
 if(d.copy!==undefined){try{navigator.clipboard.writeText(d.copy).then(()=>toast(t("copied")),()=>{})}catch(err){}return}
 if(d.offer!==undefined){const v=+$("#offerIn").value;if(!(v>0)){$("#offerIn").focus();return}if(LIVE.sb){sendOffer(v);return}toast(t("offerLocal")(v.toLocaleString("en-US")));return}
 if(d.edit){startEdit(d.k,d.edit);return}
 if(d.rmph!==undefined&&S.edit){const f=S.edit.photos.splice(+d.rmph,1)[0];if(f)S.edit.gone.push(f);renderEdit();return}
 if(el.id==="cancelEdit"){cancelEdit();return}
 if(d.agree!==undefined){openAgree();return}
 if(el.id==="agreeOk"){$$(".agreeIn").forEach(i=>i.checked=true);$("#scrim").hidden=true;return}
 if(d.gal){const g=$("#modal .gal");if(g)g.scrollBy({left:+d.gal*g.clientWidth,behavior:smooth()});return}
 if(el.id==="qrBtn"){openQR();return}
 if(el.id==="qrShare"){const u="https://thebuoyboat.com/";if(navigator.share)navigator.share({title:"The BuoyBoat",text:t("qrShareTxt"),url:u}).catch(()=>{});else{try{navigator.clipboard.writeText(u).then(()=>toast(t("qrCopied")),()=>{})}catch(e){}}return}
 if(el.id==="lockAcct"){openAcct(true);return}
 if(el.id==="acctBtn"){if(loggedIn())toggleMenu();else{clearAfter();openAcct()}return}
 if(d.menu){closeMenu();doMenu(d.menu);return}
 if(d.acct!==undefined){const M=$("#modal");if(M.dataset.id&&"bprn".includes(M.dataset.kind||"x"))setAfter({a:"item",k:M.dataset.kind,id:M.dataset.id});openAcct();return}
 if(d.del){delItem(d.del,d.k,d.u);return}
 if(el.id==="acctSave"){return}
 if(el.hasAttribute("data-close")){$("#scrim").hidden=true;return}
 if(el.id==="adOpen"){go("negocios");return}
 if(el.id==="adCancel"){$("#adForm").hidden=true;return}
 if(el.dataset&&el.dataset.showsold){SOLDV[el.dataset.showsold]=true;el.dataset.showsold==="b"?renderGrid():renderShop();return}
 if(d.mkt){if(d.mkt!==MARKET){store.set("market",d.mkt);store.set("lang",d.mkt==="mia"?"en":"es");try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}location.reload()}return}
 if(el.id==="lang-es"||el.id==="lang-en"){S.lang=el.id.slice(5);store.set("lang",S.lang);render();if(!$("#scrim").hidden){$("#modal").dataset.kind==="notif"?openNotif():$("#modal").dataset.kind==="msgs"?openInbox():$("#modal").dataset.kind==="chat"?($("#modal").dataset.id?openChat($("#modal").dataset.id):0):$("#modal").dataset.kind==="agree"?openAgree():$("#modal").dataset.kind==="qr"?openQR():$("#modal").dataset.kind==="n"?openBiz($("#modal").dataset.id):$("#modal").dataset.kind==="r"?openRent($("#modal").dataset.id):$("#modal").dataset.kind==="acct"?openAcctMain():$("#modal").dataset.kind==="mylist"?openMyListings():$("#modal").dataset.kind==="sum"?openSummary():$("#modal").dataset.kind==="p"?openProd($("#modal").dataset.id):openBoat($("#modal").dataset.id)}return}
 if(el.id==="reset"){S.type="all";S.region="all";["#q","#fMax","#fLen"].forEach(s=>$(s).value="");$("#fCity").value="";$("#fMake").value="";$("#fSort").value="new";render();return}
 if(el.id==="pFilterToggle"){el.setAttribute("aria-expanded",String(el.getAttribute("aria-expanded")!=="true"));syncShopFilters();return}
 if(el.id==="preset"||el.hasAttribute("data-shop-reset")){S.cat="all";["#pq","#pMax"].forEach(s=>$(s).value="");$("#pCond").value="all";$("#pLoc").value="";$("#pDeliv").value="all";$("#pSort").value="new";$("#pSub").value="";$("#pBrandF").value="";render();return}
});
$("#scrim").addEventListener("click",e=>{if(e.target.id==="scrim")$("#scrim").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#scrim").hidden=true});
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();S.view="all";renderGrid();$("#viewBoats .main").scrollIntoView({behavior:smooth()})});
$("#shopSearch").addEventListener("submit",e=>{e.preventDefault();renderShop();$("#viewShop .main").scrollIntoView({behavior:smooth()})});
["#q","#fMake","#fCity","#fMax","#fLen","#fSort"].forEach(s=>$(s).addEventListener("input",renderGrid));
["#pq","#pCond","#pLoc","#pMax","#pDeliv","#pSort","#pSub","#pBrandF"].forEach(s=>$(s).addEventListener("input",renderShop));
$("#sellForm").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;if(!S.edit&&myBoats().length>=limits().b)return;
 const item=({id:"m"+Date.now(),title:$("#sTitleIn").value,type:$("#sTypeIn").value,city:$("#sCityIn").value,price:+$("#sPriceIn").value,year:+$("#sYearIn").value,len:+$("#sLenIn").value,
  eng:$("#sEngineIn").value,desc:$("#sDescIn").value,hrs:+$("#sHrsIn").value||0,specs:readSpecs(),phone:phVal("sPhoneIn"),ph:phVal("sPhoneIn")?1:0,hull:"#FFFFFF",stripe:"#E8590C",sample:false});
 if(S.edit&&S.edit.kind==="boats"){if(!await saveEdit("boats",item,$("#sPhotoIn")))return}else if(LIVE.on){if(!await liveAdd("boats",item,$("#sPhotoIn")))return}else{item.photos=await localPhotos($("#sPhotoIn"),MAXPH.boats);S.mine.unshift(item);if(!store.trySet("mine",S.mine)){item.photos=[];store.set("mine",S.mine)}}$("#sPhotoN").textContent="";e.target.reset();S.view="all";if(location.hash==="#tienda"||location.hash==="#rentas"||location.hash==="#negocios")location.hash="barcos";render();toast(t(LIVE.on?"published":"localSaved"));$("#viewBoats .main").scrollIntoView({behavior:smooth()})});
$("#prodForm").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;if(!S.edit&&myProds().length>=limits().p)return;
 const item=({id:"q"+Date.now(),title:$("#pTitleIn").value,cat:$("#pCatIn").value,cond:$("#pCondIn").value,price:Math.round(+$("#pPriceIn").value*100)/100,city:$("#pCityIn").value,
  deliv:$("#pDelivIn").value,brand:$("#pBrandIn").value.trim(),part:$("#pPartIn").value.trim(),qty:Math.max(1,+$("#pQtyIn").value||1),neg:$("#pNegIn").checked,ps:readPSpecs(),desc:$("#pDescIn").value,phone:phVal("pPhoneIn"),ph:phVal("pPhoneIn")?1:0,sample:false});
 if(S.edit&&S.edit.kind==="products"){if(!await saveEdit("products",item,$("#pPhotoIn")))return}else if(LIVE.on){if(!await liveAdd("products",item,$("#pPhotoIn")))return}else{item.photos=await localPhotos($("#pPhotoIn"),MAXPH.products);S.mineP.unshift(item);if(!store.trySet("mineP",S.mineP)){item.photos=[];store.set("mineP",S.mineP)}}$("#pPhotoN").textContent="";e.target.reset();S.cat="all";location.hash="tienda";render();toast(t(LIVE.on?"published":"localSaved"))});
$("#adForm").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;
 const ad={n:$("#adNameIn").value,c:$("#adCityIn").value,m:$("#adMsgIn").value,p:$("#adPhoneIn").value};
 if(LIVE.on){if(LIVE.sb&&sellerOK())ensureMe();if(!LIVE.me||!sellerOK()){openAcct(true);return}if(!await liveAdd("ads",ad,null))return}else{S.ads.unshift(ad);store.set("ads",S.ads)}e.target.reset();$("#adForm").hidden=true;renderAds();toast(t(LIVE.on?"adDone":"localSaved"))});
// ---- Live accounts & shared listings ----
Object.assign(T.es,{mbb:"My BuoyBoat",mSum:"Resumen",mList:"Mis anuncios",mSell:"Publicar un anuncio",mFav:"Favoritos",mPlans:"Mi plan",mInfo:"Mi información personal",mHi:"Hola",sumLead:"Este es el resumen de tu actividad en The BuoyBoat.",sumBoats:"Barcos",sumProds:"Productos",sumRents:"Alquileres",sumAds:"Publicidad",infoLead:"Estos datos son privados. No se muestran en tus anuncios.",
 signUp:"Iniciar sesión o registrarse",myAcct:"Mi cuenta",needAcct:"Regístrate gratis para publicar tus anuncios.",photoL:"Foto (opcional)",
 acctTitle:"Tu cuenta",acctLead:"Para comprar o vender en The BuoyBoat completa tu registro. Los campos con * son obligatorios.",acctName:"Nombre público o de tu negocio",
 acctPhone:"WhatsApp de contacto",acctCity:"Ciudad",acctSave:"Guardar cuenta",myListings:"Mis anuncios",none:"Todavía no tienes anuncios.",del:"Eliminar",
 saved:"Cuenta guardada. Ya puedes publicar.",saveErr:"No se pudo guardar. Intenta de nuevo.",uploading:"Subiendo foto…",photoErr:"La foto no se pudo subir; se publicó sin foto.",
 photoBig:"La foto debe pesar menos de 10 MB.",
 liveWait:"Conectando con los anuncios publicados…",liveSlow:"Los anuncios publicados tardan en cargar; puede que no estén al día.",
 liveFail:"No se pudo conectar con los anuncios publicados.",liveOff:"Modo de prueba: lo que publiques se guarda solo en este dispositivo.",
 localAcct:"Las cuentas funcionan cuando abres la app desde su enlace en línea. Aquí estás en modo de prueba.",deleted:"Anuncio eliminado.",adsW:"Anuncios",noWrite:"Tu acceso a esta app es solo de lectura, así que no puedes publicar."});
Object.assign(T.en,{mbb:"My BuoyBoat",mSum:"Summary",mList:"My listings",mSell:"Post a listing",mFav:"Watchlist",mPlans:"My plan",mInfo:"My personal info",mHi:"Hi",sumLead:"Here is a summary of your activity on The BuoyBoat.",sumBoats:"Boats",sumProds:"Products",sumRents:"Rentals",sumAds:"Ads",infoLead:"This information is private. It is not shown on your listings.",
 signUp:"Log in or sign up",myAcct:"My account",needAcct:"Sign up for free to post your listings.",photoL:"Photo (optional)",
 acctTitle:"Your account",acctLead:"To buy or sell on The BuoyBoat, complete your registration. Fields marked * are required.",acctName:"Public or business name",
 acctPhone:"Contact WhatsApp",acctCity:"City",acctSave:"Save account",myListings:"My listings",none:"You have no listings yet.",del:"Delete",
 saved:"Account saved. You can post now.",saveErr:"Could not save. Please try again.",uploading:"Uploading photo…",photoErr:"The photo could not upload; posted without a photo.",
 photoBig:"The photo must be under 10 MB.",
 liveWait:"Connecting to posted listings…",liveSlow:"Posted listings are slow to load and may be out of date.",
 liveFail:"Could not connect to posted listings.",liveOff:"Test mode: what you post is saved on this device only.",
 localAcct:"Accounts work when the app is opened from its online link. You are in test mode here.",deleted:"Listing deleted.",adsW:"Ads",noWrite:"Your access to this app is view-only, so you can't post."});

const sstr=(v,n)=>typeof v==="string"?v.slice(0,n):"";
const snum=v=>Number.isFinite(+v)?Math.max(0,+v):0;
const sid=v=>String(v).replace(/[^A-Za-z0-9_-]/g,"").slice(0,40);
const okPhoto=v=>typeof v==="string"&&/^[0-9a-f]{32}$/.test(v)?v:"";
function cleanBoat(x,u,name,mine){const types=Object.keys(T.en.types);return{id:"u"+sid(u).slice(0,10)+"_"+sid(x.id),rid:sid(x.id),sid:u,mine,seller:sstr(name,40),
 title:sstr(x.title,80)||"—",type:types.includes(x.type)?x.type:types[0],city:sstr(x.city,40),price:snum(x.price),year:snum(x.year),len:snum(x.len),
 eng:sstr(x.eng,60),desc:sstr(x.desc,800),hrs:snum(x.hrs),phone:x.ph?sstr(x.phone,30):"",hull:"#FFFFFF",stripe:"#E8590C",photo:okPhoto(x.photo),photos:cleanPhotos(x.photos),specs:cleanSpecs(x.specs),sample:false,t:sstr(x.at,30)}}
function cleanProd(x,u,name,mine){const cats=Object.keys(T.en.cats).filter(k=>k!=="all"),conds=Object.keys(T.en.conds).filter(k=>k!=="all");
 return{id:"u"+sid(u).slice(0,10)+"_"+sid(x.id),rid:sid(x.id),sid:u,mine,seller:sstr(name,40),title:sstr(x.title,80)||"—",cat:cats.includes(x.cat)?x.cat:cats[0],
 cond:conds.includes(x.cond)?x.cond:conds[0],price:Math.round(snum(x.price)*100)/100,city:sstr(x.city,40),ship:!!x.ship,deliv:DELIVS.includes(x.deliv)?x.deliv:(x.ship?"ship":"pickup"),brand:sstr(x.brand,40),part:sstr(x.part,40),qty:Math.min(9999,Math.max(1,Math.floor(snum(x.qty))||1)),neg:!!x.neg,ps:cleanPSpecs(x.ps,x.cat),desc:sstr(x.desc,800),phone:x.ph?sstr(x.phone,30):"",photo:okPhoto(x.photo),photos:cleanPhotos(x.photos),sample:false,t:sstr(x.at,30)}}
function cleanAd(x,u){return{rid:sid(x.id),sid:u,n:sstr(x.n,60),c:sstr(x.c,40),m:sstr(x.m,120),p:sstr(x.p,30)}}
const byNew=(a,b)=>(b.t||"").localeCompare(a.t||"");

function renderLive(){
 paintAcct();if(!loggedIn())closeMenu();
 const lb=$("#liveBar");if(!lb)return;
 const lt=!LIVE.on?(localDemoAllowed()?t("liveOff"):t("publishUnavailable")):LIVE.status==="loading"?t("liveWait"):LIVE.status==="slow"?t("liveSlow"):LIVE.status==="error"?t("liveFail"):"";lb.textContent=lt;lb.hidden=!lt;renderCatalogStatus();
 const pc=$("#pCount");if(pc&&pc.dataset.real!==undefined)pc.textContent=shopResultLabel(+pc.dataset.real,+pc.dataset.examples,LIVE.on,LIVE.status);
 if(!canPublish()){const lock=$("#sellLock"),txt=$("#lockTxt"),btn=$("#sellLock .btn");if(lock)lock.hidden=false;if(txt)txt.textContent=t("publishUnavailable");if(btn)btn.hidden=true;$$("#sellForm input,#sellForm select,#sellForm textarea,#sellForm button,#prodForm input,#prodForm select,#prodForm textarea,#prodForm button").forEach(el=>el.disabled=true)}
}
async function initLive(){
 if(SUPA.url&&!SUPA.url.startsWith("__"))return initSupa();
 try{
  if(!window.claude||typeof claude.use!=="function")return;
  const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);
  if(!db||!user)return;
  const uid=await user.id();if(!uid)return;
  LIVE.db=db;LIVE.uid=uid;LIVE.on=true;LIVE.status="loading";LIVE.ref=db.doc("sellers/"+uid);LIVE.raw={};
  LIVE.owner=(await user.isOwner())??false;
  claude.use("assets").then(a=>{LIVE.assets=a;renderSell()},()=>{});
  render();
  const timer=setTimeout(()=>{if(LIVE.status==="loading"){LIVE.status="slow";renderLive()}},10000);
  db.collection("sellers").onSnapshot(snap=>{
   if(!snap.metadata.fromCache){clearTimeout(timer);LIVE.status="ok"}
   const B=[],P=[],A=[],R=[],N=[];let me=null;LIVE.raw={};
   snap.docs.forEach(d=>{const x=d.data()||{},u=d.id,mine=u===uid,name=sstr(x.name,40);
    LIVE.raw[u]=x;
    (Array.isArray(x.boats)?x.boats:[]).slice(0,200).forEach(i=>i&&B.push(cleanBoat(i,u,name,mine)));
    (Array.isArray(x.products)?x.products:[]).slice(0,500).forEach(i=>i&&P.push(cleanProd(i,u,name,mine)));
    (Array.isArray(x.ads)?x.ads:[]).slice(0,20).forEach(i=>i&&A.push(cleanAd(i,u)));(Array.isArray(x.rentals)?x.rentals:[]).slice(0,100).forEach(i=>i&&R.push(cleanRent(i,u,name,mine)));(Array.isArray(x.biz)?x.biz:[]).slice(0,20).forEach(i=>i&&N.push(cleanBiz(i,u,name,mine)));
    if(mine)me={agreeV:sstr(x.agreeV,10),agreedAt:sstr(x.agreedAt,30),name:sstr(x.name,60),phone:sstr(x.phone,30),city:sstr(x.city,60),plan:x.plan&&typeof x.plan==="object"?x.plan:{id:"free"},
     boats:Array.isArray(x.boats)?x.boats.map(i=>({...i})):[],products:Array.isArray(x.products)?x.products.map(i=>({...i})):[],ads:Array.isArray(x.ads)?x.ads.map(i=>({...i})):[],rentals:Array.isArray(x.rentals)?x.rentals.map(i=>({...i})):[],biz:Array.isArray(x.biz)?x.biz.map(i=>({...i})):[]};
   });
   LIVE.boats=B.sort(byNew);LIVE.prods=P.sort(byNew);LIVE.ads=A;LIVE.rents=R.sort(byNew);LIVE.biz=N.sort(byNew);LIVE.sellers=snap.size;LIVE.me=me;
   if(me&&["free","pop","extra"].includes(me.plan.id)){S.plan=me.plan.id==="extra"?{id:"extra",b:snum(me.plan.b),p:snum(me.plan.p)}:{id:me.plan.id}}
   render();
  },err=>{clearTimeout(timer);LIVE.status="error";renderLive()});
 }catch(e){LIVE.status="error";renderLive()}
}
function saveMe(){
 const session=sessionSnapshot(),ref=LIVE.ref,m=LIVE.me;
 if(!m||!ref||!session.uid)return Promise.resolve(false);
 const noPh=a=>(a||[]).map(i=>i&&!i.ph&&i.phone?{...i,phone:""}:i);
 const body=JSON.parse(JSON.stringify({name:m.name,city:m.city,plan:S.plan,agreeV:m.agreeV||"",agreedAt:m.agreedAt||"",boats:noPh(m.boats),products:noPh(m.products),ads:m.ads,rentals:noPh(m.rentals),biz:noPh(m.biz),updated:new Date().toISOString()}));
 LIVE.q=LIVE.q.catch(()=>false).then(async()=>{
  if(!sessionCurrent(session))return false;
  try{await ref.set(body);return sessionCurrent(session)}
  catch(e){if(sessionCurrent(session))toast(e&&(e.code==="permission_denied"||e.code==="not_granted")?t("noWrite"):t("saveErr"));return false}
 });
 return LIVE.q;
}
function ensureMe(){if(LIVE.me||!LIVE.uid)return;const P=LIVE.priv||{},u=LIVE.pub||{};
 LIVE.me={name:u.name||P.full_name||"",phone:u.phone||P.phone||"",city:u.city||P.city||"",plan:{id:"free"},boats:[],products:[],ads:[],rentals:[],biz:[]}}
async function liveAdd(kind,item,fileIn){
 if(LIVE.sb&&sellerOK())ensureMe();
 if(!LIVE.me||!sellerOK()){openAcct(true);return false}
 const session=sessionSnapshot(),me=LIVE.me;
 item={...item};delete item.sample;delete item.hull;delete item.stripe;
 item.agreeV=AGREE_V;LIVE.me.agreeV=AGREE_V;LIVE.me.agreedAt=new Date().toISOString();
 item.id=kind[0]+Date.now().toString(36)+Math.random().toString(36).slice(2,6);item.at=new Date().toISOString();
 const files=[...(fileIn&&fileIn.files||[])].filter(f=>/^image\//.test(f.type)).slice(0,MAXPH[kind]||0);
 if(files.length){item.photos=[];let failed=0;
  for(let i=0;i<files.length;i++){toast(t("uploadingN")(i+1,files.length));
   try{
    if(LIVE.assets){const bl=await shrink(files[i],1600,.82,false);if(!sessionCurrent(session))return false;const r=await LIVE.assets.upload(bl,{contentType:"image/jpeg"});if(!sessionCurrent(session))return false;if(r&&okPhoto(r.id)){item.photos.push({a:r.id});continue}}
    const du=await shrink(files[i],1280,.75,true),pid=sid(item.id+"_"+i);
    if(!sessionCurrent(session))return false;await LIVE.db.doc("sellers/"+session.uid+"/photos/"+pid).set({img:du});if(!sessionCurrent(session))return false;PHC[session.uid+"|"+pid]=du;item.photos.push({d:pid});
   }catch(e){failed++}
  }
  if(failed)toast(t("photoErr"));
 }
 if(!sessionCurrent(session)||LIVE.me!==me)return false;const prev=me[kind];me[kind]=[item,...prev];
 const ok=await saveMe();if(!ok&&sessionCurrent(session)&&LIVE.me===me)me[kind]=prev;return ok&&sessionCurrent(session);
}
function delBtn(x,kind){
 if(x.sample||!(x.mine||LIVE.owner))return "";
 return `<button class="btn sm danger" type="button" data-del="${esc(x.rid||sid(x.id))}" data-k="${kind}" data-u="${esc(x.sid||"")}">${t("del")}</button>`;
}
async function delItem(rid,kind,u){
 if(!["boats","products","ads","rentals","biz"].includes(kind))return;
 if(!LIVE.on){if(!localDemoAllowed())return;const key=kind==="boats"?"mine":kind==="products"?"mineP":kind==="rentals"?"rents":kind==="biz"?"bizL":"ads";S[key]=S[key].filter(x=>String(x.id)!==rid);store.set(key,S[key]);toast(t("deleted"));$("#scrim").hidden=true;render();return}
 const session=sessionSnapshot();
 if(u===LIVE.uid&&LIVE.me){const me=LIVE.me,prev=me[kind],gone=prev.find(x=>sid(x.id)===rid);me[kind]=prev.filter(x=>sid(x.id)!==rid);if(!await saveMe()){if(sessionCurrent(session)&&LIVE.me===me)me[kind]=prev;return}if(!sessionCurrent(session))return;
  (gone&&Array.isArray(gone.photos)?gone.photos:[]).forEach(f=>{if(f&&f.d)LIVE.db.doc("sellers/"+LIVE.uid+"/photos/"+sid(f.d)).delete().catch(()=>{})})}
 else if(LIVE.owner&&LIVE.sb){try{
    const deletingAs=LIVE.uid;
    // An administrator reads only the target private row on demand; never use a public projection for a write.
    const row=await LIVE.sb.from("sellers").select("data").eq("id",u).maybeSingle();
    if(row.error||!row.data||!LIVE.owner||LIVE.uid!==deletingAs||!sessionCurrent(session))throw new Error("seller_read");
    const x=row.data.data||{},body={...x,[kind]:(Array.isArray(x[kind])?x[kind]:[]).filter(i=>sid(i&&i.id)!==rid)};
    await LIVE.db.doc("sellers/"+u).set(body)
  }catch(e){if(sessionCurrent(session))toast(t("saveErr"));return}}
 else if(LIVE.owner&&!LIVE.sb&&LIVE.raw[u]){const x=LIVE.raw[u],body={...x,[kind]:(Array.isArray(x[kind])?x[kind]:[]).filter(i=>sid(i&&i.id)!==rid)};
  try{await LIVE.db.doc("sellers/"+u).set(body)}catch(e){toast(t("saveErr"));return}}
 else return;
 if(!sessionCurrent(session))return;toast(t("deleted"));
 const mk=$("#modal").dataset.kind;if(mk==="mylist")openMyListings();else if(mk==="sum")openSummary();else if(mk==="acct")openAcctMain();else $("#scrim").hidden=true;
}
function openAcct(seller){LIVE.wantSeller=!!seller;if(LIVE.sb&&!LIVE.uid)return openAuth();openAcctMain()}
function loggedIn(){return !!(LIVE.me||(LIVE.sb&&LIVE.uid))}
function closeMenu(){const m=$("#acctMenu"),b=$("#acctBtn");if(m)m.hidden=true;if(b)b.setAttribute("aria-expanded","false")}
function toggleMenu(){const m=$("#acctMenu"),b=$("#acctBtn");if(!m)return;if(!m.hidden){closeMenu();return}
 const nm=(LIVE.me&&LIVE.me.name)||(LIVE.priv&&LIVE.priv.full_name)||"";
 const it=(k,l)=>`<button type="button" role="menuitem" data-menu="${k}">${l}</button>`;
 m.innerHTML=`<div class="mh">${t("mHi")}${nm?`, <b>${esc(sstr(nm,40))}</b>`:""}</div>`+
  it("sum",t("mSum"))+it("msgs",t("mMsgs")+(unreadN()?` <span class="mbadge">${unreadN()}</span>`:""))+it("list",t("mList"))+it("sell",t("mSell"))+(SHOP_ONLY?"":it("fav",t("mFav"))+it("plans",t("mPlans")))+
  "<hr>"+it("info",t("mInfo"))+it("notif","🔔 "+t("mNotif"))+(LIVE.sb?it("out",t("logout")):"");
 m.hidden=false;b.setAttribute("aria-expanded","true");const f=m.querySelector("button");if(f)f.focus()}
async function doMenu(k){
 if(k==="sum")return openSummary();if(k==="msgs")return openInbox();if(k==="list")return openMyListings();if(k==="info"){LIVE.wantSeller=false;return openAcctMain()}
 if(k==="notif")return openNotif();if(k==="sell")return go("vender");if(k==="fav")return go("favoritos");if(k==="plans")return go("planes");
 if(k==="out"&&LIVE.sb)return signOutCurrent()}
async function signOutCurrent(){
 const session=sessionSnapshot(),sub=NF.sub;if(!session.sb||!session.uid)return false;
 if(sub){try{await session.sb.rpc("remove_push",{p_endpoint:sub.endpoint})}catch(e){}}
 if(!sessionCurrent(session))return false;
 try{const r=await session.sb.auth.signOut();
  if(!sessionCurrent(session))return LIVE.uid===null;
  if(r&&r.error){toast(t("authErr"));return false}
  setSession(null);$("#scrim").hidden=true;loadSellers();return true;
 }catch(e){if(sessionCurrent(session))toast(t("authErr"));return false}
}
document.addEventListener("click",e=>{if(!e.target.closest(".acct-wrap"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
function myData(){return LIVE.me||{name:"",boats:[],products:[],ads:[],rentals:[],biz:[]}}
function myItems(){const m=myData();
 const row=(x,k,label)=>`<li><span>${esc(label)}</span><span style="display:flex;gap:6px">${k!=="ads"&&k!=="rentals"&&k!=="biz"?`<button class="btn sm sea" type="button" data-edit="${esc(sid(x.id))}" data-k="${k}">${t("edit")}</button>`:""}<button class="btn sm danger" type="button" data-del="${esc(sid(x.id))}" data-k="${k}" data-u="${esc(LIVE.uid)}">${t("del")}</button></span></li>`;
 return [...(m.boats||[]).map(x=>row(x,"boats","⛵ "+sstr(x.title,80))),...(m.products||[]).map(x=>row(x,"products","🛒 "+sstr(x.title,80))),...(m.ads||[]).map(x=>row(x,"ads","📣 "+sstr(x.n,60))),...(m.rentals||[]).map(x=>row(x,"rentals","🏝️ "+sstr(x.title,80))),...(m.biz||[]).map(x=>row(x,"biz","🏪 "+sstr(x.title,80)))]}
function showModal(kind,html){const M=$("#modal");M.dataset.kind=kind;M.dataset.id="";
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in">${html}</div>`;$("#scrim").hidden=false;M.querySelector(".close").focus()}
function openMyListings(){const items=myItems();
 showModal("mylist",`<h3>${t("mList")}</h3>${items.length?`<ul class="mylist">${items.join("")}</ul>`:`<p style="margin:0;color:var(--muted)">${t("none")}</p>`}
  <div><button class="btn" type="button" data-menu="sell">+ ${t("mSell")}</button></div>`)}
function openSummary(){const m=myData(),n=a=>(a||[]).length,nm=m.name||(LIVE.priv&&LIVE.priv.full_name)||"";
 showModal("sum",`<h3>${t("mbb")}</h3><p style="margin:0;color:var(--muted)">${t("mHi")}${nm?", "+esc(sstr(nm,40)):""}. ${t("sumLead")}</p>
  <div class="sumgrid"><div><b>${n(m.boats)}</b>${t("sumBoats")}</div><div><b>${n(m.products)}</b>${t("sumProds")}</div><div><b>${n(m.rentals)}</b>${t("sumRents")}</div><div><b>${n(m.ads)+n(m.biz)}</b>${t("sumAds")}</div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" data-menu="list">${t("mList")}</button><button class="btn ghost" type="button" data-menu="sell">+ ${t("mSell")}</button><button class="btn ghost" type="button" data-menu="info">${t("mInfo")}</button></div>`)}
function openAcctMain(){setTimeout(addLogout,0);const SEL=!!LIVE.wantSeller,rq=SEL?"required":"",st=SEL?" *":"";
 const M=$("#modal");M.dataset.kind="acct";M.dataset.id="";
 if(!LIVE.on){M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in"><h3>${t("acctTitle")}</h3><p>${t(localDemoAllowed()?"localAcct":"publishUnavailable")}</p></div>`;
  $("#scrim").hidden=false;M.querySelector(".close").focus();return}
 const m=LIVE.me||{name:"",phone:"",city:"",boats:[],products:[],ads:[],rentals:[]};
 const row=(x,k,label)=>`<li><span>${esc(label)}</span><span style="display:flex;gap:6px">${k!=="ads"&&k!=="rentals"&&k!=="biz"?`<button class="btn sm sea" type="button" data-edit="${esc(sid(x.id))}" data-k="${k}">${t("edit")}</button>`:""}<button class="btn sm danger" type="button" data-del="${esc(sid(x.id))}" data-k="${k}" data-u="${esc(LIVE.uid)}">${t("del")}</button></span></li>`;
 const items=[...m.boats.map(x=>row(x,"boats","⛵ "+sstr(x.title,80))),...m.products.map(x=>row(x,"products","🛒 "+sstr(x.title,80))),...m.ads.map(x=>row(x,"ads","📣 "+sstr(x.n,60))),...(m.rentals||[]).map(x=>row(x,"rentals","🏝️ "+sstr(x.title,80)))];
 const P=LIVE.priv||{};
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in">
  <h3>${loggedIn()&&profileOK()?t("mInfo"):t("acctTitle")}</h3><p style="margin:0;color:var(--muted)">${loggedIn()&&profileOK()?"🔒 "+t("infoLead"):t("acctLead")}</p>
  <form class="grid2" id="acctForm">
   ${LIVE.email?`<label class="full"><span>${t("authEmail")}</span><input value="${esc(LIVE.email)}" disabled></label>`:""}
   <label class="full"><span>${t("regFull")} *</span><input id="aFull" required minlength="3" maxlength="120" autocomplete="name"></label>
   <div class="full dob-wrap" role="group" aria-labelledby="dobLbl"><span id="dobLbl" class="dob-lbl">${t("regDob")}${st}</span>${dobPick(rq)}<input id="aDob" type="hidden"></div>
   <label><span>${t("regPhone")} *</span><input id="aPhone" type="tel" required minlength="7" maxlength="30" placeholder="${MARKET==="mia"?"+1 305 555 0100":"+58 414 555 0100"}" autocomplete="tel"></label>
   ${SEL?"":`<p class="full" style="margin:0;font-weight:700">${t("regSellerHdr")}</p>`}
   <label class="full"><span>${t("regAddr")}${st}</span><input id="aAddr" ${rq} minlength="5" maxlength="200" autocomplete="street-address"></label>
   <label><span>${t("regCity")}${st}</span><input id="aCity" ${rq} minlength="2" maxlength="80" autocomplete="address-level2"></label>
   <label><span>${t("regState")}</span><input id="aState" maxlength="80" autocomplete="address-level1"></label>
   <label><span>${t("regZip")}</span><input id="aZip" maxlength="20" autocomplete="postal-code"></label>
   <label><span>${t("regCountry")}${st}</span><input id="aCountry" ${rq} minlength="2" maxlength="60" list="countryList" autocomplete="country-name"><datalist id="countryList"><option value="Venezuela"><option value="United States"><option value="Colombia"><option value="Panamá"><option value="República Dominicana"><option value="Puerto Rico"><option value="México"></datalist></label>
   <label class="full"><span>${t("acctName")}</span><input id="aName" maxlength="60" placeholder="${t("regNamePh")}"></label>
   <p class="full" style="margin:0;color:var(--muted);font-size:13px">🔒 ${t("regPrivate")}</p>
   <div class="full"><button class="btn" type="submit">${t("acctSave")}</button></div>
  </form>
 </div>`;
 const sv=(q,v)=>{$(q).value=v||""};
 sv("#aFull",P.full_name);sv("#aDob",P.birth_date);dobFill(P.birth_date);sv("#aPhone",P.phone||m.phone);sv("#aAddr",P.address);sv("#aCity",P.city||m.city);
 sv("#aState",P.state);sv("#aZip",P.postal_code);sv("#aCountry",P.country||(MARKET==="mia"?"United States":"Venezuela"));sv("#aName",m.name);
 $("#acctForm").addEventListener("submit",async e=>{e.preventDefault();
  if(dobBad()){toast(t("regDobBad"));$("#dobD").focus();return}
  const v=q=>$(q).value.trim(),dob=v("#aDob"),sellerAny=dob||v("#aAddr")||v("#aCity");
  if(SEL||sellerAny){
   if(!dob||dob>adultMax()){toast(t("regAdult"));$("#dobD").focus();return}
   for(const q of ["#aAddr","#aCity","#aCountry"])if(v(q).length<2){toast(t("regSellerNeed"));$(q).focus();return}}
  const session=sessionSnapshot(),nz=x=>x||null;
  const priv={id:session.uid,full_name:v("#aFull"),birth_date:nz(dob),phone:v("#aPhone"),address:nz(v("#aAddr")),city:nz(v("#aCity")),state:v("#aState"),postal_code:v("#aZip"),country:nz(sellerAny?v("#aCountry"):""),updated_at:new Date().toISOString()};
  const pub={name:v("#aName")||priv.full_name,phone:priv.phone,city:priv.city};
  if(LIVE.sb){const r=await session.sb.from("profiles_private").upsert(priv);if(!sessionCurrent(session))return;if(r.error){toast(/check|violat/i.test(r.error.message||"")?t("regAdult"):t("saveErr"));return}LIVE.priv=priv}
  LIVE.pub=pub;
  // Buyers stay private: the public seller row is only written once the person has posted something.
  if(LIVE.me){const was=LIVE.me;LIVE.me={...m,...LIVE.pub};const saved=LIVE.me;if(!await saveMe()){if(sessionCurrent(session)&&LIVE.me===saved)LIVE.me=was;return}}
  if(!sessionCurrent(session))return;
  toast(t("saved"));$("#scrim").hidden=true;render();runAfter();
 });
 $("#scrim").hidden=false;$("#aFull").focus();
}
// Buyers need name + phone to see contacts; sellers also need address and date of birth (Supabase only).
function profileOK(){if(!LIVE.sb)return true;const P=LIVE.priv;return !!(LIVE.uid&&P&&P.full_name&&P.phone)}
function sellerOK(){if(!LIVE.sb)return true;const P=LIVE.priv;return !!(profileOK()&&P.birth_date&&P.address&&P.city&&P.country)}
// Birth date as three big dropdowns (Day / Month / Year): much easier on phones than a calendar.
function dobPick(rq){
 const ms=t("dobMonths"),maxY=+adultMax().slice(0,4);
 const o=(v,l)=>`<option value="${v}">${l}</option>`;
 let d=o("",t("dobD")),m=o("",t("dobM")),y=o("",t("dobY"));
 for(let i=1;i<=31;i++)d+=o(String(i).padStart(2,"0"),i);
 ms.forEach((n,i)=>{m+=o(String(i+1).padStart(2,"0"),n)});
 for(let i=maxY;i>=1920;i--)y+=o(i,i);
 const a=`${rq} onchange="dobSync()"`;
 return `<div class="dob"><select id="dobD" aria-label="${t("dobD")}" autocomplete="bday-day" ${a}>${d}</select><select id="dobM" aria-label="${t("dobM")}" autocomplete="bday-month" ${a}>${m}</select><select id="dobY" aria-label="${t("dobY")}" autocomplete="bday-year" ${a}>${y}</select></div>`}
function dobVals(){return[$("#dobY").value,$("#dobM").value,$("#dobD").value]}
function dobBad(){const[y,m,d]=dobVals();if(!y&&!m&&!d)return false;if(!y||!m||!d)return true;const x=new Date(Date.UTC(+y,+m-1,+d));return x.getUTCMonth()!==+m-1}
function dobSync(){const[y,m,d]=dobVals();$("#aDob").value=y&&m&&d&&!dobBad()?`${y}-${m}-${d}`:""}
function dobFill(v){const r=/^(\d{4})-(\d{2})-(\d{2})/.exec(v||"");if(!r)return;$("#dobY").value=r[1];$("#dobM").value=r[2];$("#dobD").value=r[3];dobSync()}
function adultMax(){const d=new Date();d.setFullYear(d.getFullYear()-18);return d.toISOString().slice(0,10)}
async function loadPriv(){
 const session=sessionSnapshot(),{sb,uid}=session,seq=(loadPriv.seq||0)+1;loadPriv.seq=seq;
 if(!sb||!uid){LIVE.priv=null;return}
 try{const r=await sb.from("profiles_private").select("*").eq("id",uid).maybeSingle();
  if(sessionCurrent(session)&&loadPriv.seq===seq)LIVE.priv=!r.error&&r.data?.id===uid?r.data:null;
 }catch(e){if(sessionCurrent(session)&&loadPriv.seq===seq)LIVE.priv=null}
}
Object.assign(T.es,{dobD:"Día",dobM:"Mes",dobY:"Año",dobMonths:["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],regDobBad:"Revisa la fecha de nacimiento: ese día no existe en ese mes.",regFull:"Nombre completo",regDob:"Fecha de nacimiento",regPhone:"Teléfono / WhatsApp",regAddr:"Dirección (calle y número)",regCity:"Ciudad",regState:"Estado / Provincia",
 regZip:"Código postal",regCountry:"País",regNamePh:"Nombre que verán los compradores (opcional)",regPrivate:"Tu dirección y fecha de nacimiento son privadas: solo tú y el administrador las ven. Los compradores solo ven tu nombre, ciudad y teléfono de contacto.",
 regAdult:"Debes tener 18 años o más para publicar.",regToContact:"Regístrate gratis (solo nombre y teléfono) para ver el contacto del vendedor y escribirle por WhatsApp.",regFinish:"Completar registro",
 needReg:"Para publicar, completa en tu cuenta tu dirección y fecha de nacimiento.",regSellerHdr:"Para publicar barcos o productos (opcional si solo vas a comprar):",regSellerNeed:"Para publicar completa dirección, ciudad y país.",
 waMsg:x=>`Hola, vi tu anuncio en The BuoyBoat${x?": "+x:""}. ¿Sigue disponible?`,qrTitle:"Código QR de The BuoyBoat",qrLead:"Escanéalo con la cámara del teléfono para entrar directo. Imprímelo en tarjetas, volantes o pégalo en tu barco.",
 qrDl:"Descargar QR",qrShare:"Compartir enlace",qrShareTxt:"El mercado náutico de Venezuela",qrCopied:"Enlace copiado"});
Object.assign(T.en,{dobD:"Day",dobM:"Month",dobY:"Year",dobMonths:["January","February","March","April","May","June","July","August","September","October","November","December"],regDobBad:"Check the date of birth: that day does not exist in that month.",regFull:"Full name",regDob:"Date of birth",regPhone:"Phone / WhatsApp",regAddr:"Street address",regCity:"City",regState:"State / Province",
 regZip:"ZIP / Postal code",regCountry:"Country",regNamePh:"Name buyers will see (optional)",regPrivate:"Your address and date of birth are private: only you and the site admin can see them. Buyers only see your name, city and contact phone.",
 regAdult:"You must be 18 or older to post.",regToContact:"Sign up for free (just name and phone) to see the seller's contact and message them on WhatsApp.",regFinish:"Finish registration",
 needReg:"To post, add your address and date of birth in your account.",regSellerHdr:"To post boats or products (optional if you are only buying):",regSellerNeed:"To post, fill in address, city and country.",
 waMsg:x=>`Hi, I saw your listing on The BuoyBoat${x?": "+x:""}. Is it still available?`,qrTitle:"The BuoyBoat QR code",qrLead:"Scan it with your phone camera to go straight to the site. Print it on cards or flyers, or stick it on your boat.",
 qrDl:"Download QR",qrShare:"Share link",qrShareTxt:"Venezuela's marine marketplace",qrCopied:"Link copied"});
function openQR(){const M=$("#modal");M.dataset.kind="qr";M.dataset.id="";
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in qrbox">
  <h3>${t("qrTitle")}</h3><img src="qr.png" alt="QR thebuoyboat.com" width="792" height="982">
  <p style="margin:0;color:var(--muted)">${t("qrLead")}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><a class="btn" style="text-decoration:none" href="qr.png" download="thebuoyboat-qr.png">${t("qrDl")}</a><button class="btn sea" type="button" id="qrShare">${t("qrShare")}</button></div></div>`;
 $("#scrim").hidden=false;M.querySelector(".close").focus()}

// ---- Photos ----
const MAXPH={boats:10,products:5,rentals:6,biz:6};
const PHC={};
Object.assign(T.es,{photoB:"Fotos del barco (hasta 10)",photoP:"Fotos del producto (hasta 5)",uploadingN:(i,n)=>`Subiendo foto ${i} de ${n}…`,
 nPhotos:(n,m)=>n>m?`${n} fotos elegidas; se usarán las primeras ${m}.`:`${n} foto${n===1?"":"s"} lista${n===1?"":"s"} para publicar.`,photoErr:"Alguna foto no se pudo subir; el anuncio se publicó igual."});
Object.assign(T.en,{photoB:"Boat photos (up to 10)",photoP:"Product photos (up to 5)",uploadingN:(i,n)=>`Uploading photo ${i} of ${n}…`,
 nPhotos:(n,m)=>n>m?`${n} photos chosen; the first ${m} will be used.`:`${n} photo${n===1?"":"s"} ready to post.`,photoErr:"Some photos could not upload; the listing was posted anyway."});
function cleanPhotos(a){return (Array.isArray(a)?a:[]).slice(0,10).map(f=>f&&typeof f==="object"?(okPhoto(f.a)?{a:f.a}:typeof f.d==="string"&&/^[A-Za-z0-9_-]{1,60}$/.test(f.d)?{d:f.d}:null):null).filter(Boolean)}
function loadImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);res(im)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("img"))};im.src=u})}
// Resize to max side; asData=true returns a JPEG data URL kept under ~230 KB
async function shrink(file,max,q,asData){
 const im=await loadImg(file);let w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,max/Math.max(w,h));
 for(let tries=0;tries<6;tries++){
  const c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);
  const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
  if(!asData)return await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("blob")),"image/jpeg",q));
  const du=c.toDataURL("image/jpeg",q);if(du.length<235000)return du;
  q=Math.max(.45,q-.1);k*=.82;
 }
 throw new Error("too big");
}
async function localPhotos(input,max){
 const files=[...(input&&input.files||[])].filter(f=>/^image\//.test(f.type)).slice(0,Math.min(max,3)),out=[];
 for(const f of files){try{out.push({u:await shrink(f,800,.7,true)})}catch(e){}}
 return out;
}
function hydratePics(root){
 (root||document).querySelectorAll("img[data-ph]:not([src])").forEach(img=>{
  const key=img.dataset.ph;if(PHC[key]){img.src=PHC[key];return}
  if(!LIVE.db)return;const [u,pid]=key.split("|");if(!u||!pid)return;
  if(hydratePics.pending[key]){hydratePics.pending[key].push(img);return}
  hydratePics.pending[key]=[img];
  LIVE.db.doc("sellers/"+u+"/photos/"+pid).get().then(d=>{const v=d.exists&&d.data().img;
   if(typeof v==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)){PHC[key]=v;hydratePics.pending[key].forEach(i=>i.src=v)}
  }).catch(()=>{}).finally(()=>{delete hydratePics.pending[key]});
 });
}
hydratePics.pending={};
new MutationObserver(()=>hydratePics()).observe(document.body,{childList:true,subtree:true});
[["#sPhotoIn","#sPhotoN","boats"],["#pPhotoIn","#pPhotoN","products"]].forEach(([i,n,k])=>$(i).addEventListener("change",()=>{const c=$(i).files.length;$(n).textContent=c?t("nPhotos")(c,MAXPH[k]):""}));

Object.assign(T.es,{sellBoatBtn:"+ Publica tu bote",sellProdBtn:"+ Publica tu producto",pDelivL:"Entrega",anyDeliv:"Cualquiera",delivs:{pickup:"Solo recoger en persona",local:"Entrega local",ship:"Envío nacional",intl:"Envío internacional"},
 pBrandL:"Marca (opcional)",pBrandPh:"Ej. Yamaha, Garmin",pPartL:"Modelo o N.º de parte (opcional)",pPartPh:"Ej. 6E5-45947-01",pQtyL:"Cantidad disponible",pNegL:"Precio negociable",
 pBrandS:"Marca",pPartS:"Modelo / N.º de parte",pQtyS:"Cantidad",pNegS:"Negociable",
 shopSub:"Compra y vende repuestos, motores, electrónica, accesorios, seguridad, filtros, pinturas y productos de limpieza, nuevos, usados o surplus. Cualquier usuario registrado puede publicar según su plan."});
Object.assign(T.en,{sellBoatBtn:"+ List your boat",sellProdBtn:"+ List your product",pDelivL:"Delivery",anyDeliv:"Any",delivs:{pickup:"Local pickup only",local:"Local delivery",ship:"Ships nationwide",intl:"Ships internationally"},
 pBrandL:"Brand (optional)",pBrandPh:"E.g. Yamaha, Garmin",pPartL:"Model or part # (optional)",pPartPh:"E.g. 6E5-45947-01",pQtyL:"Quantity available",pNegL:"Price negotiable",
 pBrandS:"Brand",pPartS:"Model / part #",pQtyS:"Quantity",pNegS:"Negotiable",
 shopSub:"Buy and sell parts, engines, electronics, accessories, safety gear, filters, paint and cleaning products, new, used or surplus. Any registered user can post based on their plan."});
$("#sellBoatBtn").addEventListener("click",()=>{S.sell="boat";if(location.hash==="#tienda"||location.hash==="#rentas"||location.hash==="#negocios"){location.hash="barcos";render()}if(LIVE.sb&&!LIVE.uid){setAfter({a:"sell",s:"boat"});openAuth();return}renderSell();go("vender")});
$("#sellProdBtn").addEventListener("click",()=>{S.sell="prod";if(location.hash!=="#tienda"){location.hash="tienda";render()}if(LIVE.sb&&!LIVE.uid){setAfter({a:"sell",s:"prod"});openAuth();return}renderSell();go("vender")});
// ---- Detailed boat specs ----
// [key, kind, es, en, placeholder]
const SPEC_F=[
 ["make","text","Marca / astillero","Make / builder","Azimut"],
 ["model","text","Modelo","Model","55 Fly"],
 ["fuel","sel","Combustible","Fuel",""],
 ["engHp","text","Potencia total","Total power","2x 725 HP"],
 ["gen","text","Generador(es)","Generator(s)","Onan 13.5 kW"],
 ["genHrs","num","Horas del generador","Generator hours","900"],
 ["beam","num","Manga (pies)","Beam (ft)","15.5"],
 ["draft","num","Calado (pies)","Draft (ft)","4.2"],
 ["hullM","sel","Material del casco","Hull material",""],
 ["cabins","num","Cabinas","Cabins","3"],
 ["heads","num","Baños (heads)","Heads","2"],
 ["berths","num","Literas / duerme","Sleeps","6"],
 ["fuelCap","num","Tanque de combustible (gal)","Fuel tank (gal)","660"],
 ["waterCap","num","Tanque de agua (gal)","Water tank (gal)","150"],
 ["cruise","num","Velocidad crucero (nudos)","Cruise speed (kn)","26"],
 ["maxSpd","num","Velocidad máxima (nudos)","Top speed (kn)","32"],
 ["tender","text","Tender / auxiliar","Tender","AB 10 ft + Yamaha 30 HP"]
];
const SPEC_SEL={fuel:{diesel:["Diésel","Diesel"],gas:["Gasolina","Gas"],elec:["Eléctrico","Electric"],other:["Otro","Other"]},
 hullM:{fg:["Fibra de vidrio","Fiberglass"],alu:["Aluminio","Aluminum"],steel:["Acero","Steel"],wood:["Madera","Wood"],other:["Otro","Other"]}};
const SPEC_ELEC={gps:["GPS / plotter","GPS / chartplotter"],radar:["Radar","Radar"],auto:["Piloto automático","Autopilot"],vhf:["Radio VHF","VHF radio"],
 sonar:["Sonda / fishfinder","Sonar / fishfinder"],ais:["AIS","AIS"],thermal:["Cámara térmica","Thermal camera"],sat:["TV satelital","Satellite TV"],wifi:["Wi-Fi / Starlink","Wi-Fi / Starlink"]};
const SPEC_EQ={ac:["Aire acondicionado","Air conditioning"],water:["Desalinizadora","Watermaker"],bow:["Hélice de proa","Bow thruster"],stern:["Hélice de popa","Stern thruster"],
 stab:["Estabilizador / Seakeeper","Stabilizer / Seakeeper"],inv:["Inversor","Inverter"],solar:["Paneles solares","Solar panels"],hyd:["Plataforma hidráulica","Hydraulic swim platform"],
 davit:["Grúa (davit)","Davit"],uwl:["Luces submarinas","Underwater lights"],outr:["Outriggers","Outriggers"],tower:["T-top / torre","T-top / tower"],
 live:["Vivero (livewell)","Livewell"],ice:["Máquina de hielo","Ice maker"],wash:["Lavadora / secadora","Washer / dryer"],wind:["Molinete (windlass)","Windlass"]};
const LI=()=>S.lang==="es"?0:1;
Object.assign(T.es,{specT:"Detalles del barco (opcional, pero ayuda a vender)",elecT:"Electrónica",equipT:"Equipos",moreEq:"Otros equipos o notas",moreEqPh:"Ej.: juguetes acuáticos, lona nueva 2024, mantenimiento al día…",sHrs:"Horas de motor"});
Object.assign(T.en,{specT:"Boat details (optional, but helps it sell)",elecT:"Electronics",equipT:"Equipment",moreEq:"Other equipment or notes",moreEqPh:"E.g. water toys, new canvas 2024, service up to date…",sHrs:"Engine hours"});
SPEC_F.forEach(([k,,es,en])=>{T.es["sp_"+k]=es;T.en["sp_"+k]=en});
Object.entries({...SPEC_ELEC,...SPEC_EQ}).forEach(([k,[es,en]])=>{T.es["eq_"+k]=es;T.en["eq_"+k]=en});
(function buildSpecBox(){
 const box=$("#specBox");if(!box)return;
 const f=SPEC_F.map(([k,kind,,,ph])=>kind==="sel"?`<label><span data-i="sp_${k}"></span><select id="sp_${k}"></select></label>`:
  `<label><span data-i="sp_${k}"></span><input id="sp_${k}" ${kind==="num"?'type="number" min="0" step="any"':'maxlength="60"'} placeholder="${esc(ph)}"></label>`).join("");
 const cb=(obj)=>Object.keys(obj).map(k=>`<label class="chk"><input type="checkbox" value="${k}"><span data-i="eq_${k}"></span></label>`).join("");
 box.innerHTML=`<details class="specbox" open><summary data-i="specT"></summary><div class="grid2">${f}</div>
  <fieldset class="chks" id="spElec"><legend data-i="elecT"></legend>${cb(SPEC_ELEC)}</fieldset>
  <fieldset class="chks" id="spEquip"><legend data-i="equipT"></legend>${cb(SPEC_EQ)}</fieldset>
  <label class="full"><span data-i="moreEq"></span><textarea id="sp_more" rows="2" maxlength="600" data-ph="moreEqPh"></textarea></label></details>`;
})();
function fillSpecSelects(){Object.entries(SPEC_SEL).forEach(([k,o])=>{const el=$("#sp_"+k);if(el)fillSelect(el,[["","—"],...Object.entries(o).map(([v,l])=>[v,l[LI()]])])})}
function readSpecs(){
 const o={};SPEC_F.forEach(([k,kind])=>{const v=$("#sp_"+k).value.trim();if(v!=="")o[k]=kind==="num"?+v:v});
 const el=[...$$("#spElec input:checked")].map(i=>i.value),eq=[...$$("#spEquip input:checked")].map(i=>i.value);
 if(el.length)o.elec=el;if(eq.length)o.equip=eq;const m=$("#sp_more").value.trim();if(m)o.more=m;return o;
}
function cleanSpecs(x){
 if(!x||typeof x!=="object")return {};const o={};
 SPEC_F.forEach(([k,kind])=>{const v=x[k];if(v==null||v==="")return;
  if(kind==="num"){if(Number.isFinite(+v)&&+v>=0)o[k]=Math.min(+v,1e6)}else if(kind==="sel"){if(SPEC_SEL[k][v])o[k]=v}else o[k]=sstr(v,60)});
 if(Array.isArray(x.elec))o.elec=x.elec.filter(k=>SPEC_ELEC[k]);if(Array.isArray(x.equip))o.equip=x.equip.filter(k=>SPEC_EQ[k]);
 if(typeof x.more==="string"&&x.more.trim())o.more=x.more.slice(0,600);return o;
}
function specRows(b){
 const s=b.specs||{};return SPEC_F.filter(([k])=>s[k]!==undefined&&s[k]!==""&&k!=="engHrs").map(([k,kind])=>{
  let v=s[k];if(kind==="sel")v=(SPEC_SEL[k][v]||["",""])[LI()];else if(kind==="num")v=(+v).toLocaleString("en-US");
  return `<div><span>${t("sp_"+k)}</span><strong>${esc(v)}</strong></div>`}).join("");
}
function specChips(b){
 const s=b.specs||{},sec=(arr,dict,title)=>arr&&arr.length?`<div class="eqsec"><h4>${title}</h4><div class="eqchips">${arr.filter(k=>dict[k]).map(k=>`<span>✓ ${dict[k][LI()]}</span>`).join("")}</div></div>`:"";
 return sec(s.elec,SPEC_ELEC,t("elecT"))+sec(s.equip,SPEC_EQ,t("equipT"))+(s.more?`<div class="eqsec"><h4>${t("moreEq")}</h4><p style="margin:0">${esc(s.more)}</p></div>`:"");
}
// Showcase details on two sample yachts
(()=>{const az=SAMPLE.find(b=>b.title==="Azimut 55 Fly");if(az)az.specs={make:"Azimut",model:"55 Fly",fuel:"diesel",engHp:"2x 725 HP",gen:"Onan 13.5 kW",genHrs:950,beam:15.7,draft:4.3,hullM:"fg",cabins:3,heads:2,berths:6,fuelCap:660,waterCap:150,cruise:26,maxSpd:31,tender:"AB 10 ft + Yamaha 30 HP",elec:["gps","radar","auto","vhf","ais","sat"],equip:["ac","water","bow","stab","inv","hyd","uwl","ice","wind"],more:"Mantenimiento al día / service up to date."};
 const sm=SAMPLE.find(b=>b.title==="Sunseeker Manhattan 60");if(sm)sm.specs={make:"Sunseeker",model:"Manhattan 60",fuel:"diesel",gen:"Kohler 17 kW",beam:16,draft:4.6,hullM:"fg",cabins:4,heads:3,berths:8,cruise:24,maxSpd:30,tender:"Williams 325 Jet",elec:["gps","radar","auto","vhf"],equip:["ac","bow","hyd","davit","ice"]}})();

// ---- Product specs by category (engines, electronics, electrical, parts) ----
// field: [key, kind, es, en, placeholder|options, required]
function pspecDef(){if(pspecDef.d)return pspecDef.d;
 const VOLT={"12dc":["12 V DC","12 V DC"],"24dc":["24 V DC","24 V DC"],"dual":["12 / 24 V DC","12 / 24 V DC"],"32dc":["32 V DC","32 V DC"],"48dc":["48 V DC","48 V DC"],
  "120ac":["110–120 V AC","110–120 V AC"],"240ac":["220–240 V AC","220–240 V AC"],multi:["Multivoltaje","Multi-voltage"],other:["Otro","Other"]};
 return pspecDef.d={
 motores:{brands:["Yamaha","Mercury","Suzuki","Honda","Evinrude","Tohatsu","Volvo Penta","MerCruiser","Yanmar","Cummins","Caterpillar","MAN","Detroit Diesel","John Deere","Kohler","Onan","Northern Lights"],f:[
  ["hp","num","Potencia (HP)","Horsepower (HP)","150",1],
  ["etype","sel","Tipo de motor","Engine type",{out:["Fuera de borda","Outboard"],inb:["Interno (inboard)","Inboard"],sd:["Dentro-fuera (sterndrive)","Sterndrive (I/O)"],jet:["Jet","Jet drive"],pod:["Pod (IPS / Zeus)","Pod drive (IPS / Zeus)"],gen:["Generador","Generator"],troll:["Motor de pesca (trolling)","Trolling motor"],other:["Otro","Other"]},1],
  ["fuel","sel","Combustible","Fuel",{gas:["Gasolina","Gasoline"],diesel:["Diésel","Diesel"],elec:["Eléctrico","Electric"],other:["Otro","Other"]},1],
  ["stroke","sel","Tiempos","Stroke",{s4:["4 tiempos","4-stroke"],s2:["2 tiempos","2-stroke"],na:["No aplica (eléctrico)","N/A (electric)"]},1],
  ["cyl","num","Número de cilindros","Number of cylinders","4"],
  ["year","num","Año del motor","Engine year","2020"],
  ["hours","num","Horas de uso","Engine hours","350"],
  ["shaft","sel","Largo de pata (fuera de borda)","Shaft length (outboard)",{s15:['15" corta','15" short'],s20:['20" larga','20" long'],s25:['25" extra larga (XL)','25" extra long (XL)'],s30:['30" XXL','30" XXL'],na:["No aplica","N/A"]}],
  ["start","sel","Arranque","Starting",{el:["Eléctrico","Electric"],man:["Manual","Manual (pull)"],both:["Eléctrico y manual","Electric and manual"]}],
  ["ctrl","sel","Controles","Controls",{mech:["Mecánicos","Mechanical"],dig:["Digitales (DTS / DEC)","Digital (DTS / DEC)"],tiller:["Caña (tiller)","Tiller"],none:["No incluye","Not included"]}],
  ["cool","sel","Enfriamiento","Cooling",{raw:["Agua de mar","Raw water"],closed:["Circuito cerrado (agua dulce)","Closed / freshwater"],air:["Aire","Air"]}],
  ["serial","text","N.º de serie (opcional)","Serial number (optional)","6ML-1023456"],
  ["incl","text","Incluye","Includes",["Hélice, controles, cables, tanque","Prop, controls, cables, tank"]]]},
 electronica:{brands:["Garmin","Raymarine","Simrad","Lowrance","Furuno","Humminbird","B&G","Standard Horizon","Icom","Cobra","Uniden","Vesper","em-trak","FLIR","KVH","Fusion","JL Audio","Starlink"],f:[
  ["eqtype","sel","Tipo de equipo","Equipment type",{gps:["GPS / plotter","GPS / chartplotter"],combo:["GPS + sonda (combo)","GPS + fishfinder combo"],sonar:["Sonda / fishfinder","Fishfinder / sonar"],mfd:["Pantalla multifunción (MFD)","Multifunction display (MFD)"],radar:["Radar","Radar"],vhf:["Radio VHF fija","VHF radio (fixed)"],vhfh:["Radio VHF portátil","VHF radio (handheld)"],ssb:["Radio SSB / HF","SSB / HF radio"],ais:["AIS","AIS"],auto:["Piloto automático","Autopilot"],xdcr:["Transductor","Transducer"],inst:["Instrumentos / medidores","Instruments / gauges"],ant:["Antena","Antenna"],cam:["Cámara térmica / cámara","Thermal camera / camera"],sat:["TV satelital / Starlink / Wi-Fi","Satellite TV / Starlink / Wi-Fi"],audio:["Equipo de sonido","Stereo / audio"],other:["Otro","Other"]},1],
  ["volt","sel","Voltaje","Voltage",VOLT,1],
  ["screen","num","Pantalla (pulgadas)","Screen size (in)","9"],
  ["power","text","Potencia / alcance","Power / range","25 W · 4 kW · 48 nm"],
  ["net","sel","Conexión","Connectivity",{n2k:["NMEA 2000","NMEA 2000"],n0183:["NMEA 0183","NMEA 0183"],both:["NMEA 2000 y 0183","NMEA 2000 and 0183"],eth:["Red Ethernet de la marca","Brand Ethernet network"],wifi:["Wi-Fi / Bluetooth","Wi-Fi / Bluetooth"],none:["Ninguna","None"]}],
  ["charts","text","Cartas / mapas incluidos","Charts / maps included","Navionics+ Caribe"],
  ["incl","text","Incluye","Includes",["Transductor, soporte, cables, tapa","Transducer, mount, cables, cover"]]]},
 electrico:{brands:["Victron","Mastervolt","Blue Sea Systems","ProMariner","Xantrex","Magnum","Optima","Battle Born","Lifeline","Trojan","Interstate","Marinco","Balmar","Lumitec","Rule","Johnson Pump","Lewmar","Ancor"],f:[
  ["etype","sel","Tipo de producto","Product type",{batt:["Batería","Battery"],chg:["Cargador de baterías","Battery charger"],inv:["Inversor / inversor-cargador","Inverter / inverter-charger"],alt:["Alternador","Alternator"],starter:["Motor de arranque","Starter motor"],solar:["Panel / controlador solar","Solar panel / controller"],shore:["Toma de muelle (shore power)","Shore power"],panel:["Panel / breakers / switches","Panel / breakers / switches"],wire:["Cable / terminales","Wire / terminals"],light:["Luces / LED","Lights / LED"],pump:["Bomba","Pump"],winch:["Motor de molinete / winche","Windlass / winch motor"],iso:["Transformador / aislador","Transformer / isolator"],other:["Otro","Other"]},1],
  ["volt","sel","Voltaje","Voltage",VOLT,1],
  ["amps","text","Amperaje / capacidad","Amperage / capacity","100 Ah · 30 A"],
  ["watts","num","Potencia (W)","Power (W)","2000"],
  ["phase","sel","Corriente","Current",{dc:["Continua (DC)","DC"],ac:["Alterna (AC)","AC"],both:["AC y DC","AC and DC"]}],
  ["chem","sel","Tipo de batería","Battery type",{agm:["AGM","AGM"],gel:["Gel","Gel"],flood:["Ácido (plomo)","Flooded lead-acid"],li:["Litio (LiFePO4)","Lithium (LiFePO4)"],na:["No aplica","N/A"]}],
  ["incl","text","Incluye","Includes",["Cables, fusible, manual","Cables, fuse, manual"]]]},
 filtros:{brands:["Racor","Caterpillar","Fleetguard","Cummins","Yamaha","Mercury","Quicksilver","Sierra","Volvo Penta","Yanmar","Perkins","John Deere","MAN","Detroit Diesel","Suzuki","Honda","Donaldson","Baldwin","Parker","Separ","WIX","Fram","Mann-Filter","Groco","Westerbeke","Kohler","Onan"],f:[
  ["ftype","sel","Tipo de filtro","Filter type",{sep:["Separador de agua y combustible","Fuel / water separator"],fuel:["Combustible","Fuel"],oil:["Aceite","Oil"],air:["Aire","Air"],raw:["Agua de mar (colador)","Raw water strainer"],water:["Agua potable","Drinking water"],wm:["Desalinizador (watermaker)","Watermaker"],hyd:["Hidráulico","Hydraulic"],trans:["Transmisión","Transmission"],cool:["Refrigerante","Coolant"],ac:["Aire acondicionado","Air conditioning"],other:["Otro","Other"]},1],
  ["fits","text","Compatible con (motor / modelo)","Fits (engine / model)","Caterpillar C18, Racor 1000FG"],
  ["micron","sel","Micras","Micron rating",{m2:["2 micras","2 micron"],m10:["10 micras","10 micron"],m30:["30 micras","30 micron"],na:["No aplica","N/A"]}],
  ["oem","sel","Original o alternativo","OEM or aftermarket",{oem:["Original (OEM)","OEM"],alt:["Alternativo","Aftermarket"]}]]},
 pinturas:{brands:["Awlgrip","DuPont / Imron","Interlux (International)","Pettit","Sea Hawk","Alexseal","Jotun","Hempel","PPG","Sherwin-Williams","Epifanes","TotalBoat","Rust-Oleum Marine","West System","Star brite","Boero","Sikkens","Nautical","Petit Vivid","Micron (Interlux)"],f:[
  ["ptype","sel","Tipo de pintura","Paint type",{af:["Antifouling (fondo)","Antifouling (bottom)"],top:["Esmalte de casco / cubierta (poliuretano)","Topside / deck enamel (polyurethane)"],primer:["Primer / fondo","Primer"],epoxy:["Epoxi / barrera","Epoxy / barrier coat"],varn:["Barniz","Varnish"],gel:["Gelcoat","Gelcoat"],ns:["Antideslizante","Non-skid"],metal:["Metal / aluminio / motor","Metal / aluminum / engine"],thin:["Diluyente / reductor","Thinner / reducer"],fill:["Masilla / relleno","Fairing / filler"],other:["Otra","Other"]},1],
  ["color","text","Color","Color","Blanco, azul navy, negro"],
  ["size","sel","Presentación","Size",{qt:["Cuarto (1 qt)","Quart"],gal:["Galón","Gallon"],g5:["5 galones","5 gallons"],aer:["Aerosol","Spray can"],kit:["Kit (base + catalizador)","Kit (base + catalyst)"]}],
  ["afkind","sel","Antifouling: tipo","Antifouling type",{abl:["Ablativa","Ablative"],hard:["Dura","Hard"],hyb:["Híbrida","Hybrid"],na:["No aplica","N/A"]}]]},
 limpieza:{brands:["Orpine","Star brite","Meguiar's","3M","Shurhold","Collinite","Iosso","Simple Green","Mary Kate","Aurora","303","Bio-Kleen","Davis","Thetford","Spray Nine","CRC","WD-40","TotalBoat","Sudbury","On & Off","West Marine"],f:[
  ["ctype","sel","Tipo de producto","Product type",{soap:["Jabón para lavar botes / yates","Boat / yacht wash soap"],bilge:["Limpiador de sentinas","Bilge cleaner"],degr:["Desengrasante","Degreaser"],hull:["Limpiador de casco / gelcoat","Hull / gelcoat cleaner"],wax:["Cera / pulimento / sellador","Wax / polish / sealant"],rust:["Removedor de óxido y manchas","Rust and stain remover"],teak:["Limpiador de teca","Teak cleaner"],vinyl:["Limpiador de vinilo / lona","Vinyl / canvas cleaner"],metal:["Limpiador de acero inoxidable / metal","Stainless / metal cleaner"],glass:["Limpiador de vidrios","Glass cleaner"],head:["Inodoro / tanque de aguas negras","Head / holding tank"],tools:["Cepillos / esponjas / accesorios","Brushes / sponges / tools"],other:["Otro","Other"]},1],
  ["size","text","Presentación","Size","1 galón, 32 oz"]]},
 otro:{brands:[],f:[
  ["kind","text","¿Qué tipo de producto es?","What kind of product is it?",["Ej. Ropa náutica, cuerdas, toldos","E.g. Marine clothing, ropes, covers"],1]]},
 repuestos:{brands:["Yamaha","Mercury","Suzuki","Volvo Penta","MerCruiser","Yanmar","Cummins","Caterpillar","Racor","Sierra","Quicksilver","Jabsco"],f:[
  ["fits","text","Compatible con (marca / modelo)","Fits (make / model)","Yamaha F250, Mercury Verado 300"],
  ["oem","sel","Original o alternativo","OEM or aftermarket",{oem:["Original (OEM)","OEM"],alt:["Alternativo","Aftermarket"]}]]}
 }}
function psFields(cat){return (pspecDef()[cat]||{f:[]}).f}
function psL(o){return o[S.lang==="es"?0:1]}
function cleanPSpecs(x,cat){
 if(!x||typeof x!=="object")return {};const o={};
 psFields(cat).forEach(([k,kind,,,opt])=>{const v=x[k];if(v==null||v==="")return;
  if(kind==="num"){if(Number.isFinite(+v)&&+v>=0)o[k]=Math.min(+v,1e6)}else if(kind==="sel"){if(opt[v]||v==="other"){o[k]=v;if(v==="other"&&x[k+"_o"])o[k+"_o"]=sstr(String(x[k+"_o"]),60)}}else o[k]=sstr(String(v),60)});
 return o;
}
function readPSpecs(){
 const o={};psFields($("#pCatIn").value).forEach(([k,kind])=>{const el=$("#ps_"+k);if(!el)return;const v=el.value.trim();if(v!=="")o[k]=kind==="num"?+v:v;if(kind==="sel"&&v==="other"){const ot=$("#ps_"+k+"_o"),tv=ot?ot.value.trim():"";if(tv)o[k+"_o"]=tv}});return o;
}
function renderPSpec(vals){
 const box=$("#pSpecBox");if(!box)return;const cat=$("#pCatIn").value,def=pspecDef()[cat];
 if(vals===undefined){vals={};$$("#pSpecBox [id^=ps_]").forEach(el=>{if(el.value!=="")vals[el.id.slice(3)]=el.value});if($("#pSpecBox").dataset.cat!==cat)vals={}}
 const dl=$("#pBrandList");if(dl)dl.innerHTML=(def?def.brands:[]).map(b=>`<option value="${esc(b)}">`).join("");
 syncBrandSel();if(!def){box.innerHTML="";box.dataset.cat=cat;return}
 const title={motores:["Datos del motor","Engine details"],electronica:["Datos del equipo electrónico","Electronics details"],electrico:["Datos del equipo eléctrico","Electrical details"],repuestos:["Datos del repuesto","Part details"],filtros:["Datos del filtro","Filter details"],pinturas:["Datos de la pintura","Paint details"],limpieza:["Datos del producto de limpieza","Cleaning product details"],otro:["¿Qué producto es?","What product is it?"]}[cat];
 const f=def.f.map(([k,kind,es,en,opt,req])=>{const lab=`<span>${esc(psL([es,en]))}${req?' <b style="color:#E8590C">*</b>':""}</span>`,r=req?" required":"";
  if(kind==="sel")return `<label>${lab}<select id="ps_${k}" data-oth="${k}"${r}><option value="">—</option>${Object.entries(opt).filter(([v])=>v!=="other").map(([v,l])=>`<option value="${v}">${esc(psL(l))}</option>`).join("")}<option value="other">${esc(psL(["Otro (escríbelo)","Other (type it)"]))}</option></select><input id="ps_${k}_o" maxlength="60" hidden placeholder="${esc(psL(["Escribe cuál","Type which one"]))}" style="margin-top:6px"></label>`;
  return `<label>${lab}<input id="ps_${k}"${r} ${kind==="num"?'type="number" min="0" step="any"':'maxlength="60"'} placeholder="${esc(Array.isArray(opt)?psL(opt):(opt||""))}"></label>`}).join("");
 const note=def.f.some(a=>a[5])?`<small style="color:var(--muted)">${psL(["* Obligatorio. Lo demás es opcional, pero ayuda a vender.","* Required. Everything else is optional but helps it sell."])}</small>`:"";
 box.innerHTML=`<div class="specbox"><strong>${psL(title)}</strong><div class="grid2">${f}</div>${note}</div>`;box.dataset.cat=cat;
 Object.entries(vals||{}).forEach(([k,v])=>{const el=$("#ps_"+k);if(el)el.value=v==null?"":v});
 $$("#pSpecBox select[data-oth]").forEach(syncOth);
}
function psPairs(p){
 const s=p&&p.ps||{};return psFields(p&&p.cat).filter(([k])=>s[k]!==undefined&&s[k]!=="").map(([k,kind,es,en,opt])=>{
  let v=s[k];if(kind==="sel")v=v==="other"?(s[k+"_o"]||psL(opt.other||["Otro","Other"])):opt[v]?psL(opt[v]):"";else if(kind==="num")v=(+v).toLocaleString("en-US");return [psL([es,en]).replace(/ \(opcional\)| \(optional\)/,""),String(v)]}).filter(a=>a[1]);
}
function psRows(p){return psPairs(p).map(([l,v])=>`<div><span>${esc(l)}</span><strong>${esc(v)}</strong></div>`).join("")}
function psShort(p,includeBrand=true){
 const s=p&&p.ps||{},d=pspecDef()[p&&p.cat];if(!d)return "";const lab=k=>{const f=d.f.find(a=>a[0]===k);if(f&&s[k]==="other")return s[k+"_o"]||"";return f&&s[k]&&f[4][s[k]]?psL(f[4][s[k]]):""};
 if(p.cat==="motores")return [s.hp?s.hp+" HP":"",lab("etype"),lab("fuel"),lab("stroke")].filter(Boolean).join(" · ");
 if(p.cat==="electronica"||p.cat==="electrico")return [lab(p.cat==="electronica"?"eqtype":"etype"),lab("volt")].filter(Boolean).join(" · ");
 if(p.cat==="repuestos")return s.fits?psL(["Para ","Fits "])+s.fits:"";
 if(p.cat==="filtros")return [lab("ftype"),includeBrand?(p.brand||""):"",s.fits?psL(["Para ","Fits "])+s.fits:""].filter(Boolean).join(" · ");
 if(p.cat==="pinturas")return [lab("ptype"),includeBrand?(p.brand||""):"",s.color||""].filter(Boolean).join(" · ");
 if(p.cat==="limpieza")return [lab("ctype"),includeBrand?(p.brand||""):""].filter(Boolean).join(" · ");
 if(p.cat==="otro")return s.kind||"";return "";
}
function shopSubFilters(){
 const sw=$("#pSubW"),bw=$("#pBrandFW"),ss=$("#pSub"),bs=$("#pBrandF");if(!sw||!bw)return {};
 const def=S.cat!=="all"?pspecDef()[S.cat]:null,pf=def?def.f.find(a=>a[1]==="sel"&&a[5]):null;
 if(ss.dataset.cat!==S.cat){ss.value="";bs.value="";ss.dataset.cat=S.cat}
 let subF=null,brF="";
 if(pf){const keep=ss.value;$("#pSubL").textContent=psL([pf[2],pf[3]]);
  ss.innerHTML=`<option value="">${esc(psL(["Todos","All"]))}</option>`+Object.entries(pf[4]).filter(([v])=>v!=="other").map(([v,l])=>`<option value="${v}">${esc(psL(l))}</option>`).join("")+`<option value="other">${esc(psL(["Otro","Other"]))}</option>`;
  ss.value=keep;sw.hidden=false;subF={k:pf[0],v:ss.value}}else{sw.hidden=true;ss.innerHTML=""}
 if(S.cat!=="all"){const seen=new Map();(def?def.brands:[]).forEach(b=>seen.set(b.toLowerCase(),b));prods().forEach(p=>{const b=(p.brand||"").trim();if(p.cat===S.cat&&b&&!seen.has(b.toLowerCase()))seen.set(b.toLowerCase(),b)});
  if(seen.size){const keep=bs.value;bs.innerHTML=`<option value="">${esc(t("anyMake"))}</option>`+[...seen.values()].map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join("");bs.value=keep;bw.hidden=false;brF=bs.value.toLowerCase()}else bw.hidden=true}
 else bw.hidden=true;
 return {subF,brF};
}
function syncOth(sel){const o=$("#"+sel.id+"_o");if(!o)return;const on=sel.value==="other";o.hidden=!on;o.required=on&&sel.required;if(!on)o.value=""}
$("#pSpecBox").addEventListener("change",e=>{const el=e.target;if(el.matches&&el.matches("select[data-oth]")){syncOth(el);if(el.value==="other")$("#"+el.id+"_o").focus()}});
function syncBrandSel(){const sel=$("#pBrandSel"),inp=$("#pBrandIn");if(!sel||!inp)return;const def=pspecDef()[$("#pCatIn").value],br=def?def.brands:[];
 if(!br.length){sel.hidden=true;inp.hidden=false;return}
 sel.innerHTML=`<option value="">—</option>`+br.map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join("")+`<option value="__o">${esc(psL(["Otra marca (escríbela)","Other brand (type it)"]))}</option>`;
 const v=inp.value.trim(),hit=br.find(b=>b.toLowerCase()===v.toLowerCase());sel.hidden=false;
 if(hit){sel.value=hit;inp.value=hit;inp.hidden=true}else if(v||sel.dataset.o==="1"){sel.value="__o";inp.hidden=false}else{sel.value="";inp.hidden=true}}
$("#pBrandSel").addEventListener("change",e=>{const v=e.target.value,inp=$("#pBrandIn");e.target.dataset.o=v==="__o"?"1":"";if(v==="__o"){inp.value="";inp.hidden=false;inp.focus()}else{inp.value=v;inp.hidden=true}});
$("#pCatIn").addEventListener("change",()=>{const s=$("#pBrandSel");if(s&&s.value!=="__o")$("#pBrandIn").value="";if(s)s.dataset.o="";renderPSpec({})});
$("#prodForm").addEventListener("reset",()=>setTimeout(()=>{const s=$("#pBrandSel");if(s)s.dataset.o="";renderPSpec({})},0));
{const _baseRender=render;render=function(){const r=_baseRender.apply(this,arguments);renderPSpec();return r}}
renderPSpec({});
// Showcase specs on sample products
(()=>{const set=(cat,ps)=>{const p=PSAMPLE.find(x=>x.cat===cat);if(p)p.ps=ps};
 set("motores",{hp:40,etype:"out",fuel:"gas",stroke:"s4",cyl:3,year:2016});set("electronica",{eqtype:"combo",volt:"12dc",screen:9});set("electrico",{etype:"chg",volt:"12dc",amps:"3 x 10 A"});})();

// ---- Brands ----
const BRANDS=["Absolute", "Albemarle", "Aquila", "Axopar", "Azimut", "Bavaria", "Bayliner", "Beneteau", "Benetti", "Bertram", "Blackfin", "Boston Whaler", "Cabo", "Carver", "Catalina", "Caymas", "Chaparral", "Chris-Craft", "Cigarette", "Cobalt", "Cobia", "Contender", "Cranchi", "Crownline", "Cruisers Yachts", "Donzi", "Edgewater", "Everglades", "Fairline", "Ferretti", "Formula", "Fountain", "Fountaine Pajot", "Freeman", "Galeon", "Glasstream", "Grady-White", "Grand Banks", "Hatteras", "Hinckley", "Hunter", "Hydra-Sports", "Intrepid", "Invincible", "Jeanneau", "Key West", "Lagoon", "Larson", "Leopard", "Mainship", "Mako", "Mangusta", "Marquis", "MasterCraft", "Meridian", "Midnight Express", "Monterey", "Nautique", "Nor-Tech", "Nordhavn", "Ocean Alexander", "Ocean Yachts", "Parker", "Pathfinder", "Pershing", "Post", "Prestige", "Princess", "Pursuit", "Regal", "Regulator", "Riva", "Riviera", "Robalo", "Sailfish", "Sanlorenzo", "Scout", "Sea Fox", "Sea Hunt", "Sea Pro", "Sea Ray", "Sealine", "SeaVee", "Silverton", "Southport", "Sportsman", "Sunseeker", "Tiara", "Twin Vee", "Valhalla", "Viking", "Wellcraft", "Yamaha", "Yellowfin"];
function brandOf(b){const m=b.specs&&b.specs.make;if(m){const f=BRANDS.find(x=>x.toLowerCase()===String(m).toLowerCase());return f||String(m)}
 const tl=(b.title||"").toLowerCase();return BRANDS.filter(x=>tl.startsWith(x.toLowerCase())).sort((a,c)=>c.length-a.length)[0]||""}
(function(){const opts=BRANDS.map(x=>`<option value="${x}">`).join("");$("#brandList").innerHTML=opts;
 const dl=document.createElement("datalist");dl.id="makeList";dl.innerHTML=opts;document.body.appendChild(dl);
 const mk=$("#sp_make");if(mk){mk.setAttribute("list","makeList");mk.setAttribute("autocomplete","off")}})();

// ---- Seller Listing Agreement ----
const AGREE_V="1.1";
const AGREE_HTML="<p>This Seller Listing Agreement (the \"Agreement\") is a binding contract between you and The BuoyBoat (\"BuoyBoat,\" \"we,\" \"us,\" or \"our\"), the operator of the BuoyBoat website and app (the \"Platform\"). It applies every time you post a boat, product, part, accessory, or business advertisement (a \"Listing\"). By checking the acceptance box and posting, you agree to this Agreement. If you do not agree, do not post.</p><h4>1. Eligibility</h4><p>You must be at least 18 years old and legally able to enter into contracts. If you post on behalf of a business, you confirm that you are authorized to bind that business, and \"you\" includes that business.</p><h4>2. What BuoyBoat is, and what it is not</h4><ol><li>BuoyBoat is an online advertising venue only. We let sellers display Listings and let buyers contact sellers.</li><li>BuoyBoat is <strong>not</strong> a yacht broker, ship broker, dealer, auctioneer, agent, escrow service, surveyor, lender, insurer, title company, or shipping company. We do not negotiate, sell, or buy any vessel or product, and we do not receive any commission on any sale.</li><li>BuoyBoat is <strong>not a party</strong> to any sale, purchase, trade, charter, or other transaction between users. Any agreement is made solely between buyer and seller.</li><li>We do not own, inspect, survey, or verify any vessel or product, its title, its condition, or any statement in a Listing, and we do not verify the identity of users.</li></ol><h4>3. Your promises about every Listing</h4><p>For every Listing you post, you represent and warrant that:</p><ol><li><strong>Ownership and authority.</strong> You own the item, or you have written authority from the owner to advertise and sell it.</li><li><strong>Title.</strong> The vessel or item is not stolen. Any lien, loan, mortgage, or other claim against it is disclosed in the Listing, and you are able to deliver legal title at closing.</li><li><strong>Accuracy.</strong> All information is true, complete, and not misleading, including price, year, make, model, length, engine and generator hours, equipment, condition, damage history, and location. You will update or remove the Listing promptly if anything changes or the item is sold.</li><li><strong>Real offer.</strong> The item is actually available for sale at the stated price. No \"bait\" listings, fake prices, or placeholder ads.</li><li><strong>Photos and content.</strong> You own, or have permission to use, every photo, video, and text you upload, and the photos show the actual item being sold.</li><li><strong>Legal compliance.</strong> The Listing and the sale comply with all applicable laws, including federal, state, and local laws on vessel registration and documentation, hull identification numbers, taxes, environmental and emissions rules, consumer protection, and product safety and recalls.</li><li><strong>Export and sanctions.</strong> If an item may be exported or shipped outside the United States, including to Venezuela, you alone are responsible for complying with U.S. export control and economic sanctions laws, including the regulations of the Office of Foreign Assets Control (OFAC). You will not sell to, or deal with, any person or country in violation of those laws.</li><li><strong>Licenses.</strong> If you are a dealer or broker, you hold every license your activity requires, including any license required under Florida's Yacht and Ship Brokers' Act, and you disclose your status in the Listing.</li></ol><h4>3A. You are solely responsible for your Listings</h4><ol><li>You are solely and entirely responsible for every Listing you post and for everything in it, including text, prices, photos, specifications, and contact information.</li><li>BuoyBoat is not responsible for, and accepts no liability for, any Listing or content posted by users, including any Listing that is inaccurate, misleading, incomplete, or mistaken; any vessel or product posted without the owner's authorization; any item that is stolen, encumbered, defective, or illegal to sell; and any photo or content that infringes someone else's rights.</li><li>You accept full legal and financial responsibility for any claim, loss, or damage arising from your Listings, and you will indemnify BuoyBoat as described in Section 12.</li><li>A Listing appearing on the Platform does not mean that BuoyBoat has reviewed, approved, or endorsed it.</li></ol><h4>4. Prohibited Listings and conduct</h4><p>You will not:</p><ol><li>post anything fraudulent, deceptive, or illegal, or any item you do not have the right to sell;</li><li>post firearms, ammunition, explosives, drugs, counterfeit goods, recalled or unsafe products, or any item whose sale is prohibited by law;</li><li>ask buyers for deposits, wire transfers, gift cards, or cryptocurrency before they have had a fair chance to inspect the item and verify title;</li><li>collect or use other users' contact information for spam, harassment, or any purpose other than the transaction;</li><li>post content that is defamatory, hateful, discriminatory, obscene, or that infringes someone else's rights;</li><li>interfere with the Platform, copy its data in bulk, or create multiple accounts to get around plan limits or a suspension.</li></ol><h4>5. Transactions are your responsibility</h4><ol><li>Buyers and sellers are solely responsible for their transactions, including negotiation, payment, inspection, surveys, sea trials, title and lien searches, documentation and registration, taxes, insurance, delivery, and shipping.</li><li>We strongly recommend that every vessel sale use a written purchase agreement, a professional marine survey, a title and lien search, and a reputable escrow or closing agent.</li><li>Any dispute about a transaction is between buyer and seller. BuoyBoat has no obligation to resolve it, but may cooperate with law enforcement.</li></ol><h4>6. License to your content</h4><p>You keep ownership of your content. You grant BuoyBoat a non-exclusive, worldwide, royalty-free, transferable license to host, display, reproduce, format, translate, and distribute your Listing and its photos on the Platform and in promoting the Platform, including on social media and in advertising, while the Listing is active and for a reasonable time afterward. You also give us permission to show your name and contact details in your Listing so buyers can reach you.</p><h4>7. Plans, fees, and limits</h4><ol><li>Listing limits and prices depend on the plan you choose, as shown on the Platform. Listing may be free during a launch period, and we will give notice before charging any fee.</li><li>We may change plans, prices, and limits with notice. Fees already paid are non-refundable except where the law requires otherwise.</li><li>Paying for a plan buys advertising space only. It does not guarantee any sale, inquiry, or result.</li></ol><h4>8. Moderation, removal, and termination</h4><ol><li>We may review, edit for format, refuse, hide, or remove any Listing, and suspend or close any account, at any time and for any reason, with or without notice.</li><li>Without limiting the above, we may remove any Listing, or delete any individual photo or content, that we believe is misleading or mistaken, was posted without the owner's authorization, is contrary to law, is contrary to morals and good customs (public decency), or otherwise does not meet this Agreement.</li><li>We may keep a Listing hidden or suspended until you correct the problem and comply with this Agreement. Removal or suspension does not entitle you to any refund or compensation.</li><li>Our right to remove content is not a duty to monitor it. If we do not remove a Listing, that does not mean we approve it.</li><li>You may delete your Listings and stop using the Platform at any time. Sections 2, 3, 3A, 5, 6 (for past use), and 9 through 15 survive termination.</li></ol><h4>9. Disclaimer of warranties</h4><p>THE PLATFORM AND ALL LISTINGS ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE.\" TO THE FULLEST EXTENT PERMITTED BY LAW, BUOYBOAT DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THE ACCURACY OF ANY LISTING, THE CONDITION OR LEGALITY OF ANY ITEM, THE ABILITY OF ANY USER TO COMPLETE A TRANSACTION, OR THAT THE PLATFORM WILL BE UNINTERRUPTED OR ERROR-FREE.</p><h4>10. Limitation of liability</h4><p>TO THE FULLEST EXTENT PERMITTED BY LAW, BUOYBOAT AND ITS OWNERS, OFFICERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR LOST PROFITS, LOST SALES, OR LOST DATA, ARISING OUT OF THIS AGREEMENT, THE PLATFORM, ANY LISTING, OR ANY TRANSACTION BETWEEN USERS. OUR TOTAL LIABILITY FOR ALL CLAIMS WILL NOT EXCEED THE GREATER OF (A) THE FEES YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM AROSE, OR (B) ONE HUNDRED U.S. DOLLARS ($100).</p><h4>11. Release</h4><p>To the fullest extent permitted by law, you release BuoyBoat from all claims, demands, and damages of every kind, known and unknown, arising out of or connected with any dispute between you and another user or any transaction between users.</p><h4>12. Indemnification</h4><p>You will defend, indemnify, and hold harmless BuoyBoat and its owners, officers, employees, and agents from any claim, loss, liability, damage, fine, penalty, cost, or expense, including reasonable attorneys' fees, arising out of (a) your Listings or content, (b) any transaction you enter into, (c) your breach of this Agreement or of any law, including export and sanctions laws, or (d) your violation of anyone else's rights.</p><h4>13. Dispute resolution, arbitration, and class action waiver</h4><ol><li><strong>Informal resolution first.</strong> Before filing any claim against BuoyBoat, you agree to contact us in writing and try in good faith to resolve it for 30 days.</li><li><strong>Binding arbitration.</strong> Any dispute arising out of or relating to this Agreement or the Platform will be resolved by binding individual arbitration administered by the American Arbitration Association under its applicable rules, in Miami-Dade County, Florida, or by video conference. Either party may instead bring an individual claim in small claims court if it qualifies.</li><li><strong>Class action waiver.</strong> Claims may be brought only in an individual capacity, and not as a plaintiff or class member in any class, collective, or representative proceeding. The arbitrator may not consolidate claims of more than one person.</li><li><strong>Opt-out.</strong> You may opt out of this arbitration section by writing to us within 30 days after you first accept this Agreement.</li><li><strong>Time limit.</strong> Any claim must be filed within one year after it arose, or it is permanently barred, to the extent the law allows.</li></ol><h4>14. Governing law and venue</h4><p>This Agreement is governed by the laws of the State of Florida and applicable federal law, including the Federal Arbitration Act, without regard to conflict-of-law rules. For any matter not subject to arbitration, you agree to the exclusive jurisdiction of the state and federal courts located in Miami-Dade County, Florida.</p><h4>15. General terms</h4><ol><li><strong>Changes.</strong> We may update this Agreement. The new version applies to Listings posted or renewed after it is published, and we will ask you to accept it before your next post.</li><li><strong>Electronic acceptance.</strong> You agree that checking the acceptance box is your electronic signature, has the same effect as a handwritten signature, and that we may keep an electronic record of your acceptance, including the date and the version accepted.</li><li><strong>Entire agreement.</strong> This Agreement, together with any Terms of Use and Privacy Policy posted on the Platform, is the entire agreement about Listings.</li><li><strong>Severability.</strong> If any part is found unenforceable, it will be enforced to the maximum extent possible and the rest stays in effect.</li><li><strong>No waiver.</strong> Our failure to enforce a provision is not a waiver.</li><li><strong>Assignment.</strong> You may not transfer this Agreement. We may transfer it in connection with a merger, acquisition, or sale of assets.</li><li><strong>Language.</strong> The English version controls. Any translation is provided for convenience only.</li></ol>";
Object.assign(T.es,{agreeL:"He leído y acepto el",agreeLink:"Acuerdo para vendedores",agreeTitle:"Acuerdo para vendedores (Seller Listing Agreement)",agreeNote:"La versión en inglés es la que rige.",agreeOk:"Acepto"});
Object.assign(T.en,{agreeL:"I have read and agree to the",agreeLink:"Seller Listing Agreement",agreeTitle:"Seller Listing Agreement",agreeNote:"Version 1.1 · Effective November 27, 2026",agreeOk:"I agree"});
function openAgree(){
 const M=$("#modal");M.dataset.kind="agree";M.dataset.id="";
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in"><h3>${t("agreeTitle")}</h3><p style="margin:0;color:var(--muted)">${t("agreeNote")}</p>
  <div class="agreedoc">${AGREE_HTML}</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="agreeOk">${t("agreeOk")}</button><button class="btn ghost" type="button" data-close>${t("close")}</button></div></div>`;
 $("#scrim").hidden=false;M.scrollTop=0;M.querySelector(".close").focus();
}

// ---- Edit own listings ----
Object.assign(T.es,{edit:"Editar",editing:"Editando:",saveChanges:"Guardar cambios",cancelEdit:"Cancelar edición",changesSaved:"Cambios guardados.",curPhotos:"Fotos actuales (toca una para quitarla):",addMore:"Puedes agregar más fotos abajo."});
Object.assign(T.en,{edit:"Edit",editing:"Editing:",saveChanges:"Save changes",cancelEdit:"Cancel edit",changesSaved:"Changes saved.",curPhotos:"Current photos (tap one to remove it):",addMore:"You can add more photos below."});
async function uploadPhotos(kind,itemId,files){
 const session=sessionSnapshot();
 const out=[];let failed=0;const tag=Date.now().toString(36);
 for(let i=0;i<files.length;i++){toast(t("uploadingN")(i+1,files.length));
  try{
   if(LIVE.assets){const bl=await shrink(files[i],1600,.82,false);if(!sessionCurrent(session))return [];const r=await LIVE.assets.upload(bl,{contentType:"image/jpeg"});if(!sessionCurrent(session))return [];if(r&&okPhoto(r.id)){out.push({a:r.id});continue}}
   const du=await shrink(files[i],1280,.75,true),pid=sid(itemId+"_"+tag+i);
   if(!sessionCurrent(session))return [];await LIVE.db.doc("sellers/"+session.uid+"/photos/"+pid).set({img:du});if(!sessionCurrent(session))return [];PHC[session.uid+"|"+pid]=du;out.push({d:pid});
  }catch(e){failed++}
 }
 if(failed)toast(t("photoErr"));return out;
}
const ownList=kind=>LIVE.on?(LIVE.me?LIVE.me[kind]:[]):(kind==="boats"?S.mine:S.mineP);
const findOwn=(kind,rid)=>ownList(kind).find(x=>sid(x.id)===rid);
function editBtn(x,kind){
 if(x.sample)return "";const mine=LIVE.on?x.mine:true;if(!mine)return "";
 return `<button class="btn sm sea" type="button" data-edit="${esc(x.rid||sid(x.id))}" data-k="${kind}">${t("edit")}</button>`;
}
function setVal(sel,v){const el=$(sel);if(el)el.value=v==null?"":v}
function startEdit(kind,rid){
 const x=findOwn(kind,rid);if(!x)return;
 S.edit={kind,rid,photos:[...(x.photos||[])].filter(Boolean),gone:[]};
 S.sell=kind==="boats"?"boat":"prod";$("#scrim").hidden=true;
 if(kind==="boats"){if(location.hash==="#tienda")location.hash="barcos"}else if(location.hash!=="#tienda")location.hash="tienda";
 render();
 if(kind==="boats"){
  $("#sellForm").reset();
  setVal("#sTitleIn",x.title);setVal("#sTypeIn",x.type);setVal("#sCityIn",x.city);setVal("#sPriceIn",x.price);setVal("#sYearIn",x.year);setVal("#sLenIn",x.len);
  setVal("#sEngineIn",x.eng);setVal("#sHrsIn",x.hrs||"");setVal("#sDescIn",x.desc);setVal("#sPhoneIn",x.phone);phSet("sPhoneIn",!!(x.ph&&x.phone));
  const sp=x.specs||{};SPEC_F.forEach(([k])=>setVal("#sp_"+k,sp[k]));setVal("#sp_more",sp.more);
  $$("#spElec input").forEach(i=>i.checked=(sp.elec||[]).includes(i.value));$$("#spEquip input").forEach(i=>i.checked=(sp.equip||[]).includes(i.value));
 }else{
  $("#prodForm").reset();
  setVal("#pTitleIn",typeof x.title==="string"?x.title:"");setVal("#pCatIn",x.cat);setVal("#pCondIn",x.cond);setVal("#pPriceIn",x.price);setVal("#pCityIn",x.city);
  renderPSpec(x.ps||{});setVal("#pDelivIn",dv(x));setVal("#pBrandIn",x.brand);syncBrandSel();setVal("#pPartIn",x.part);setVal("#pQtyIn",x.qty||1);$("#pNegIn").checked=!!x.neg;setVal("#pDescIn",x.desc);setVal("#pPhoneIn",x.phone);phSet("pPhoneIn",!!(x.ph&&x.phone));
 }
 renderEdit();go("vender");
}
function renderEdit(){
 let bar=$("#editBar");
 if(!bar){bar=document.createElement("div");bar.id="editBar";bar.className="editbar";$("#usage").after(bar)}
 const ed=S.edit;$$("[data-sell]").forEach(b=>b.disabled=!!ed);
 if(!ed){bar.hidden=true;bar.innerHTML="";return}
 const x=findOwn(ed.kind,ed.rid);if(!x){S.edit=null;bar.hidden=true;return}
 const own={sid:LIVE.uid||""};
 const pics=ed.photos.map((f,i)=>{const tag=imgTag(f,own);return tag?`<button type="button" class="ephoto" data-rmph="${i}" aria-label="Remove">${tag}<span>×</span></button>`:""}).join("");
 bar.hidden=false;
 bar.innerHTML=`<div class="erow"><strong>${t("editing")}</strong> <span>${esc(typeof x.title==="string"?x.title:"")}</span><button type="button" class="btn sm ghost" id="cancelEdit">${t("cancelEdit")}</button></div>
  ${pics?`<div class="ephotos-l">${t("curPhotos")}</div><div class="ephotos">${pics}</div><div class="ephotos-l">${t("addMore")}</div>`:""}`;
 const btn=ed.kind==="boats"?$("#sellForm button[type=submit]"):$("#prodForm button[type=submit]");if(btn)btn.textContent=t("saveChanges");
}
function cancelEdit(){S.edit=null;$("#sellForm").reset();$("#prodForm").reset();render()}
async function saveEdit(kind,item,fileIn){
 const session=sessionSnapshot(),me=LIVE.me,ed=S.edit;if(!ed)return false;const x=findOwn(kind,ed.rid);if(!x){S.edit=null;return false}
 const files=[...(fileIn&&fileIn.files||[])].filter(f=>/^image\//.test(f.type));
 const room=Math.max(0,MAXPH[kind]-ed.photos.length);
 let added=[];
 if(files.length&&room){added=LIVE.on?await uploadPhotos(kind,x.id,files.slice(0,room)):await localPhotos(fileIn,Math.min(room,3))}
 if(!sessionCurrent(session)||S.edit!==ed||(LIVE.on&&LIVE.me!==me))return false;
 const merged={...x,...item,id:x.id,at:x.at,edited:new Date().toISOString(),photos:[...ed.photos,...added]};
 if(LIVE.on){
  delete merged.sample;delete merged.hull;delete merged.stripe;merged.agreeV=AGREE_V;LIVE.me.agreeV=AGREE_V;LIVE.me.agreedAt=new Date().toISOString();
  const prev=LIVE.me[kind];LIVE.me[kind]=prev.map(i=>sid(i.id)===ed.rid?merged:i);
  if(!await saveMe()){if(sessionCurrent(session)&&LIVE.me===me)me[kind]=prev;return false}if(!sessionCurrent(session))return false;
  ed.gone.forEach(f=>{if(f&&f.d)LIVE.db.doc("sellers/"+LIVE.uid+"/photos/"+sid(f.d)).delete().catch(()=>{})});
 }else{
  const key=kind==="boats"?"mine":"mineP";S[key]=S[key].map(i=>i.id===x.id?merged:i);
  if(!store.trySet(key,S[key])){merged.photos=[];store.set(key,S[key])}
 }
 S.edit=null;toast(t("changesSaved"));return true;
}

// ---- Demo boats: richer scene art, SOLD, closed ----
const SAMPLE_PHOTOS={"s0": "/assets/tbb-demo/s0-3e8002e3d091.jpg", "s1": "/assets/tbb-demo/s1-55f61c8b60fc.jpg", "s10": "/assets/tbb-demo/s10-af9c56c3daa8.jpg", "s11": "/assets/tbb-demo/s11-3decdfc6eda2.jpg", "s12": "/assets/tbb-demo/s12-632dbd7343d1.jpg", "s13": "/assets/tbb-demo/s13-7cc5ed2c8d77.jpg", "s2": "/assets/tbb-demo/s2-084f68b316d0.jpg", "s3": "/assets/tbb-demo/s3-c895443868d6.jpg", "s4": "/assets/tbb-demo/s4-9afb4140beb3.jpg", "s5": "/assets/tbb-demo/s5-fb2662342c40.jpg", "s6": "/assets/tbb-demo/s6-24efda4b8bc3.jpg", "s7": "/assets/tbb-demo/s7-3400e0beccab.jpg", "s8": "/assets/tbb-demo/s8-f7faa278dca6.jpg", "s9": "/assets/tbb-demo/s9-04feaed2adf0.jpg"};
const SCENES=[
 {sky:["#5DADE2","#D6EEF8"],sea:["#1B7FA3","#0B4F6C"],sun:"#FFF4C2",land:"#2E6B5E"},
 {sky:["#F39C6B","#FDE3B6"],sea:["#2C6E8F","#163E57"],sun:"#FFD27F",land:"#6B4F5E"},
 {sky:["#8EC5E8","#F1F8FC"],sea:["#2196A8","#0E5D70"],sun:"#FFFFFF",land:"#3F7D5C"},
 {sky:["#4A5D9A","#F2B8A2"],sea:["#24476B","#122A40"],sun:"#FFC9A0",land:"#2B2E4A"},
 {sky:["#7FD1E0","#EAF8FB"],sea:["#18A0B0","#0A6A7A"],sun:"#FFF9D9",land:"#5B8C51"}
];
function sceneSVG(b){
 const i=(parseInt(String(b.id).replace(/\D/g,""),10)||0),s=SCENES[i%SCENES.length],u="sc"+i;
 const base=boatSVG(b);
 const body=base.split('stroke-width="2" fill="none"/>')[1].split('\n  <path d="M60 170')[0];
 const isles=i%2?`<path d="M0 150 L0 128 Q30 112 62 124 Q90 104 130 122 Q150 130 170 150Z" fill="${s.land}" opacity=".55"/>`:`<path d="M190 150 Q220 118 258 126 Q290 108 340 122 L340 150Z" fill="${s.land}" opacity=".55"/>`;
 return `<svg viewBox="0 0 340 212" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(b.title)}">
 <defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient>
 <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sea[0]}"/><stop offset="1" stop-color="${s.sea[1]}"/></linearGradient>
 <radialGradient id="${u}g"><stop offset="0" stop-color="${s.sun}" stop-opacity=".9"/><stop offset="1" stop-color="${s.sun}" stop-opacity="0"/></radialGradient></defs>
 <rect width="340" height="212" fill="url(#${u}s)"/><circle cx="${i%2?270:70}" cy="48" r="46" fill="url(#${u}g)"/><circle cx="${i%2?270:70}" cy="48" r="15" fill="${s.sun}"/>
 <path d="M30 40 q12 -8 24 0 q10 -6 20 2" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>${isles}
 <rect y="150" width="340" height="62" fill="url(#${u}w)"/>
 <path d="M0 158 Q20 152 40 158 T80 158 T120 158 T160 158 T200 158 T240 158 T280 158 T320 158 T360 158" stroke="#9FE3F2" stroke-opacity=".6" stroke-width="2" fill="none"/>
 <g ${i%2?'transform="translate(340 0) scale(-1 1)"':""}><ellipse cx="175" cy="166" rx="120" ry="6" fill="#000" opacity=".18"/>${body}
 <g transform="translate(0 322) scale(1 -1)" opacity=".18">${body}</g></g>
 <path d="M40 176 Q110 168 175 176 T320 172" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none"/><path d="M80 192 Q150 186 220 192" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/></svg>`;
}
Object.assign(T.es,{sold:"VENDIDO",soldNote:"Anuncio de muestra · vendido",showSold:n=>`Ver ${n} anuncios ya vendidos`});
Object.assign(T.en,{sold:"SOLD",soldNote:"Sample listing · sold",showSold:n=>`See ${n} listings already sold`});


// ---- Supabase: public accounts, listings and photos ----
function blobUrl(id){return SUPA.url&&!SUPA.url.startsWith("__")?SUPA.url+"/storage/v1/object/public/photos/"+id+".jpg":"/_blob/"+id}
Object.assign(T.es,{authTitle:"Entra o crea tu cuenta",authTitleIn:"Iniciar sesión",authTitleUp:"Crear cuenta gratis",authLeadIn:"Entra con el email y la contraseña de tu cuenta.",authLeadAfter:"Inicia sesión o crea tu cuenta gratis para continuar. Te llevamos de vuelta a donde estabas.",authShow:"Mostrar contraseña",authHaveAcct:"¿Ya tienes cuenta? Inicia sesión",authNoAcct:"¿No tienes cuenta? Créala gratis",authHello:"¡Hola de nuevo!",loginBtn:"Iniciar sesión",authLead:"Crea tu cuenta gratis con tu email para publicar barcos y productos.",authEmail:"Email",authPass:"Contraseña (mínimo 6 caracteres)",
 authSignUp:"Crear cuenta",authSignIn:"Iniciar sesión",authForgot:"¿Olvidaste tu contraseña?",authBusy:"Un momento…",authCheck:"Te enviamos un email. Ábrelo para confirmar tu cuenta y luego entra aquí.",
 authBad:"Email o contraseña incorrectos.",authExists:"Ese email ya tiene cuenta. Usa «Iniciar sesión».",authErr:"No se pudo completar. Inténtalo de nuevo.",authWeak:"La contraseña debe tener al menos 6 caracteres.",
 authReset:"Te enviamos un email para cambiar tu contraseña.",authNeedEmail:"Escribe tu email primero.",authNewPass:"Escribe tu nueva contraseña",authPassSaved:"Contraseña cambiada.",
 logout:"Cerrar sesión",loggedAs:"Conectado como",welcome:"¡Cuenta creada! Completa tu registro."});
Object.assign(T.en,{authTitle:"Sign in or create your account",authTitleIn:"Log in",authTitleUp:"Create a free account",authLeadIn:"Log in with your account email and password.",authLeadAfter:"Log in or create a free account to continue. We will take you right back to where you were.",authShow:"Show password",authHaveAcct:"Already have an account? Log in",authNoAcct:"No account? Create one for free",authHello:"Welcome back!",loginBtn:"Log in",authLead:"Create your free account with your email to post boats and products.",authEmail:"Email",authPass:"Password (at least 6 characters)",
 authSignUp:"Create account",authSignIn:"Log in",authForgot:"Forgot your password?",authBusy:"One moment…",authCheck:"We sent you an email. Open it to confirm your account, then sign in here.",
 authBad:"Wrong email or password.",authExists:"That email already has an account. Use “Log in”.",authErr:"Could not complete that. Please try again.",authWeak:"The password must be at least 6 characters.",
 authReset:"We sent you an email to change your password.",authNeedEmail:"Type your email first.",authNewPass:"Type your new password",authPassSaved:"Password changed.",
 logout:"Sign out",loggedAs:"Signed in as",welcome:"Account created! Complete your registration."});
function hex32(){return [...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("")}
async function initSupa(){
 try{
  if(!window.supabase||typeof supabase.createClient!=="function"){LIVE.status="error";renderLive();return}
  // A local/branch preview must never use the production backend. Use a separately configured sandbox.
  if(!["thebuoyboat.com","www.thebuoyboat.com"].includes(location.hostname)){LIVE.status="error";renderLive();return}
  const sb=supabase.createClient(SUPA.url,SUPA.key);
  LIVE.sb=sb;LIVE.on=true;LIVE.status="loading";LIVE.raw={};
  LIVE.db={doc(p){const m=/^sellers\/([0-9a-f-]{36})$/.exec(p);return{
   async set(body){if(!m)throw new Error("path");
    const row={id:m[1],data:body,updated_at:new Date().toISOString()};
    const r=m[1]===LIVE.uid?await sb.from("sellers").upsert(row):await sb.from("sellers").update({data:body,updated_at:row.updated_at}).eq("id",m[1]);
    if(r.error)throw r.error;setTimeout(loadSellers,200)},
   async delete(){},async get(){return{exists:false}}}}};
  LIVE.assets={async upload(blob){const id=hex32();const r=await sb.storage.from("photos").upload(id+".jpg",blob,{contentType:"image/jpeg",upsert:false});if(r.error)throw r.error;return{id}}};
  const {data}=await sb.auth.getSession();setSession(data&&data.session);
  sb.auth.onAuthStateChange((ev,s)=>{const before=LIVE.uid;setSession(s);
   if(ev==="PASSWORD_RECOVERY")setTimeout(openNewPass,0);
   if(before!==LIVE.uid)loadSellers();else render()});
  render();
  // Share links: thebuoyboat.com/?login=1 opens "Iniciar sesión", ?registro=1 opens "Crear cuenta" (skipped when already signed in).
  try{const u=new URL(location.href),lg=u.searchParams.has("login"),rg=u.searchParams.has("registro");
   if(lg||rg){u.searchParams.delete("login");u.searchParams.delete("registro");history.replaceState(null,"",u.pathname+u.search+u.hash);if(!LIVE.uid)openAuth(rg?"up":"in")}}catch(e){}
  const timer=setTimeout(()=>{if(LIVE.status==="loading"){LIVE.status="slow";renderLive()}},10000);
  await loadSellers();clearTimeout(timer);resumeOnLoad();
  sb.channel("catalog-live").on("postgres_changes",{event:"*",schema:"public",table:"seller_catalog"},()=>{clearTimeout(initSupa.t);initSupa.t=setTimeout(loadSellers,500)}).subscribe();
 }catch(e){LIVE.status="error";renderLive()}
}
function resetPrivateSession(){
 // The public catalog remains visible but no stale row may retain an ownership flag.
 for(const k of ["boats","prods","rents","biz","ads"])if(Array.isArray(LIVE[k]))LIVE[k]=LIVE[k].map(x=>({...x,mine:false}));
 LIVE.me=null;LIVE.priv=null;LIVE.pub=null;LIVE.raw={};LIVE.adminUid=null;LIVE.owner=false;LIVE.ref=null;
 LIVE.q=Promise.resolve();LIVE.status="loading";S.plan={id:"free"};
 if(MSG.ch&&LIVE.sb){try{LIVE.sb.removeChannel(MSG.ch)}catch(e){}}
 clearTimeout(MSG.t);MSG.ch=null;MSG.uid=null;MSG.convs=[];MSG.pending=null;MSG.shareArm=false;MSG.chatSeq=(MSG.chatSeq||0)+1;MSG.loadingSeq=(MSG.loadingSeq||0)+1;
 NF.uid=null;NF.sub=null;NF.email=true;NF.key=null;NF.busy=false;
 const nb=$("#nfBar");if(nb)nb.hidden=true;
}
function purgePreviousAccountUI(){
 clearAfter();NFopen.cid=null;S.edit=null;LIVE.wantSeller=false;LIVE.email="";
 closeMenu();const menu=$("#acctMenu");if(menu)menu.innerHTML="";
 const modal=$("#modal"),scrim=$("#scrim");if(scrim)scrim.hidden=true;if(modal){modal.innerHTML="";modal.dataset.kind="";modal.dataset.id=""}
 document.body.classList.remove("sell-open");
 for(const id of ["sellForm","prodForm","rentForm","bizForm","adForm"]){const form=$("#"+id);if(form)form.reset()}
 for(const id of ["sPhotoN","pPhotoN","rPhotoN","nPhotoN","editBar"]){const n=$("#"+id);if(n)n.textContent=""}
 const toastEl=$("#toast");if(toastEl){toastEl.hidden=true;toastEl.textContent=""}
}
function setSession(s){
 const u=s&&s.user,next=u?u.id:null,prev=LIVE.uid;
 if(prev!==next){LIVE.sessionEpoch=(LIVE.sessionEpoch||0)+1;resetPrivateSession();if(prev)purgePreviousAccountUI()}
 LIVE.uid=next;LIVE.email=u?(u.email||""):"";
 LIVE.owner=!!u&&(SUPA.adminIds.includes(u.id)||LIVE.adminUid===u.id);
 const session=sessionSnapshot();
 if(u&&LIVE.sb&&LIVE.adminUid!==u.id){setTimeout(()=>{if(!sessionCurrent(session))return;session.sb.rpc("is_admin").then(r=>{if(sessionCurrent(session)&&r&&r.data===true){LIVE.adminUid=session.uid;LIVE.owner=true;render()}}).catch(()=>{})},50)}
 LIVE.ref=u?LIVE.db.doc("sellers/"+u.id):null;if(!u){LIVE.me=null;LIVE.priv=null}
 if(prev!==next&&prev)render();
}
async function loadSellers(){
 const sb=LIVE.sb;if(!sb)return;
 const uid=LIVE.uid,epoch=LIVE.sessionEpoch,seq=(loadSellers.seq||0)+1;loadSellers.seq=seq;
 // Public catalog contains an allowlisted projection only. Fetch the caller's private row separately.
 let r,own;try{[r,own]=await Promise.all([sb.from("seller_catalog").select("id,data").limit(5000),
  uid?sb.from("sellers").select("id,data").eq("id",uid).maybeSingle():Promise.resolve({data:null,error:null}),loadPriv()])}catch(e){if(LIVE.uid===uid&&LIVE.sessionEpoch===epoch&&loadSellers.seq===seq){LIVE.status="error";renderLive()}return}
 if(LIVE.uid!==uid||LIVE.sessionEpoch!==epoch||loadSellers.seq!==seq)return;
 if(r.error||own.error){LIVE.status="error";renderLive();return}
 LIVE.status="ok";const B=[],P=[],A=[],R=[],N=[];let me=null;LIVE.raw={};
 (r.data||[]).forEach(row=>{const x=row.data&&typeof row.data==="object"?row.data:{},u=String(row.id),mine=u===uid,name=sstr(x.name,40);
  LIVE.raw[u]=x;
  (Array.isArray(x.boats)?x.boats:[]).slice(0,200).forEach(i=>i&&B.push(cleanBoat(i,u,name,mine)));
  (Array.isArray(x.products)?x.products:[]).slice(0,500).forEach(i=>i&&P.push(cleanProd(i,u,name,mine)));
  (Array.isArray(x.ads)?x.ads:[]).slice(0,20).forEach(i=>i&&A.push(cleanAd(i,u)));(Array.isArray(x.rentals)?x.rentals:[]).slice(0,100).forEach(i=>i&&R.push(cleanRent(i,u,name,mine)));(Array.isArray(x.biz)?x.biz:[]).slice(0,20).forEach(i=>i&&N.push(cleanBiz(i,u,name,mine)));
 });
 if(own.data&&own.data.id===uid){const x=own.data.data||{};
  me={agreeV:sstr(x.agreeV,10),agreedAt:sstr(x.agreedAt,30),name:sstr(x.name,60),phone:sstr(x.phone,30),city:sstr(x.city,60),plan:x.plan&&typeof x.plan==="object"?x.plan:{id:"free"},
    boats:Array.isArray(x.boats)?x.boats.map(i=>({...i})):[],products:Array.isArray(x.products)?x.products.map(i=>({...i})):[],ads:Array.isArray(x.ads)?x.ads.map(i=>({...i})):[],rentals:Array.isArray(x.rentals)?x.rentals.map(i=>({...i})):[],biz:Array.isArray(x.biz)?x.biz.map(i=>({...i})):[]};
 }
 LIVE.boats=B.sort(byNew);LIVE.prods=P.sort(byNew);LIVE.ads=A;LIVE.rents=R.sort(byNew);LIVE.biz=N.sort(byNew);LIVE.sellers=(r.data||[]).length;LIVE.me=me;
 if(me&&["free","pop","extra"].includes(me.plan.id)){S.plan=me.plan.id==="extra"?{id:"extra",b:snum(me.plan.b),p:snum(me.plan.p)}:{id:me.plan.id}}
 render();
}
function openAuth(start){
 const M=$("#modal");M.dataset.kind="auth";M.dataset.id="";
 let mode=start==="up"?"up":"in";
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in auth">
  <h3 id="auH"></h3><p id="auLead" style="margin:0;color:var(--muted)"></p>
  <div class="au-tabs" role="tablist"><button type="button" role="tab" data-au="in">${t("authSignIn")}</button><button type="button" role="tab" data-au="up">${t("authSignUp")}</button></div>
  <form class="grid2" id="authForm">
   <label class="full"><span>${t("authEmail")}</span><input id="auEmail" type="email" required maxlength="120" autocomplete="email" inputmode="email"></label>
   <label class="full"><span>${t("authPass")}</span><input id="auPass" type="password" required minlength="6" maxlength="72" autocomplete="current-password"></label>
   <label class="full au-show"><input type="checkbox" id="auShow"> ${t("authShow")}</label>
   <div class="full"><button class="btn au-go" type="submit" id="auGo"></button></div>
   <div class="full au-links"><button class="linkbtn" type="button" id="auForgot">${t("authForgot")}</button><button class="linkbtn" type="button" id="auSwap"></button></div>
   <p class="full" id="auMsg" style="margin:0;color:var(--muted)" aria-live="polite"></p>
  </form></div>`;
 const msg=s=>{$("#auMsg").textContent=s};
 const paint=()=>{const up=mode==="up";
  $("#auH").textContent=up?t("authTitleUp"):t("authTitleIn");
  $("#auLead").textContent=LIVE.after?t("authLeadAfter"):up?t("authLead"):t("authLeadIn");
  $("#auGo").textContent=up?t("authSignUp"):t("authSignIn");
  $("#auSwap").textContent=up?t("authHaveAcct"):t("authNoAcct");
  $("#auForgot").hidden=up;$("#auPass").autocomplete=up?"new-password":"current-password";
  M.querySelectorAll("[data-au]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.au===mode)));msg("")};
 M.querySelectorAll("[data-au]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.au;paint()}));
 $("#auSwap").addEventListener("click",()=>{mode=mode==="up"?"in":"up";paint()});
 $("#auShow").addEventListener("change",e=>{$("#auPass").type=e.target.checked?"text":"password"});
 paint();
 $("#authForm").addEventListener("submit",async e=>{e.preventDefault();
  const email=$("#auEmail").value.trim(),password=$("#auPass").value;
  if(password.length<6){msg(t("authWeak"));return}
  msg(t("authBusy"));const sb=LIVE.sb;$("#auGo").disabled=true;
  try{
   if(mode==="up"){
    const r=await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});
    if(r.error){msg(/registered|exists/i.test(r.error.message)?t("authExists"):/password/i.test(r.error.message)?t("authWeak"):t("authErr"));return}
    if(r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&!r.data.user.identities.length){msg(t("authExists"));return}
    if(!r.data.session){keepAfter();msg(t("authCheck"));return}
    setSession(r.data.session);await loadPriv();toast(t("welcome"));openAcctMain();
   }else{
    const r=await sb.auth.signInWithPassword({email,password});
    if(r.error){msg(/confirm/i.test(r.error.message)?t("authCheck"):t("authBad"));return}
    setSession(r.data.session);await loadSellers();toast(t("authHello"));if(!profileOK()){openAcctMain();return}$("#scrim").hidden=true;render();runAfter();
   }
  }catch(err){msg(t("authErr"))}finally{const g=$("#auGo");if(g)g.disabled=false}
 });
 $("#auForgot").addEventListener("click",async()=>{const email=$("#auEmail").value.trim();if(!email){msg(t("authNeedEmail"));$("#auEmail").focus();return}
  msg(t("authBusy"));const r=await LIVE.sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});msg(r.error?t("authErr"):t("authReset"))});
 $("#scrim").hidden=false;$("#auEmail").focus();
}
// Header account button: "Log in" when signed out, avatar + name when signed in.
function paintAcct(){const b=$("#acctBtn");if(!b)return;
 if(!loggedIn()){b.className="btn sm acct-btn acct-in";b.innerHTML=`<span class="acct-ic" aria-hidden="true">👤</span><span>${esc(t("loginBtn"))}</span>`;b.setAttribute("aria-label",t("loginBtn"));return}
 const nm=sstr((LIVE.priv&&LIVE.priv.full_name)||(LIVE.me&&LIVE.me.name)||LIVE.email||"",40),first=nm.split(/[\s@]/)[0]||t("mbb");
 b.className="btn sm acct-btn acct-on";b.removeAttribute("aria-label");
 b.innerHTML=`<span class="acct-av" aria-hidden="true">${esc((first[0]||"B").toUpperCase())}</span><span class="acct-nm">${esc(sstr(first,16))}</span><span aria-hidden="true">▾</span>`;
 b.title=t("mbb")}
// Remember what the person was doing so we can take them back after they log in.
function setAfter(x){LIVE.after={...x,ts:Date.now()}}
function clearAfter(){LIVE.after=null;try{localStorage.removeItem("bb-after")}catch(e){}}
function keepAfter(){if(!LIVE.after)return;try{localStorage.setItem("bb-after",JSON.stringify(LIVE.after))}catch(e){}}
function runAfter(){let x=LIVE.after;if(!x){try{x=JSON.parse(localStorage.getItem("bb-after")||"null")}catch(e){x=null}}
 clearAfter();if(!x||typeof x!=="object"||!(Date.now()-(+x.ts||0)<3600000)||!loggedIn())return;
 const id=String(x.id||""),k=String(x.k||"");
 setTimeout(()=>{try{
  if(x.a==="chat"&&findItem(k,id))return startChat(k,id);
  if(x.a==="inbox")return openInbox();
  if(x.a==="sell"&&(x.s==="boat"||x.s==="prod")){S.sell=x.s;if(x.s==="prod"&&location.hash!=="#tienda"){location.hash="tienda";render()}else if(x.s==="boat"&&location.hash==="#tienda"){location.hash="barcos";render()}renderSell();return go("vender")}
  if(x.a==="item"){const f={b:openBoat,p:openProd,r:openRent,n:openBiz}[k];if(f&&findItem(k,id))f(id)}
 }catch(e){}},50)}
function resumeOnLoad(){let x=null;try{x=JSON.parse(localStorage.getItem("bb-after")||"null")}catch(e){}
 if(!x)return;if(!LIVE.uid)return;LIVE.after=x;try{localStorage.removeItem("bb-after")}catch(e){}
 if(profileOK())runAfter();else openAcctMain()}
function openNewPass(){
 const M=$("#modal");M.dataset.kind="pass";M.dataset.id="";
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="in"><h3>${t("authNewPass")}</h3>
  <form class="grid2" id="npForm"><label class="full"><span>${t("authPass")}</span><input id="npPass" type="password" required minlength="6" maxlength="72" autocomplete="new-password"></label>
  <div class="full"><button class="btn" type="submit">${t("acctSave")}</button></div><p class="full" id="npMsg" style="margin:0;color:var(--muted)"></p></form></div>`;
 $("#npForm").addEventListener("submit",async e=>{e.preventDefault();const r=await LIVE.sb.auth.updateUser({password:$("#npPass").value});
  if(r.error){$("#npMsg").textContent=t("authErr");return}toast(t("authPassSaved"));$("#scrim").hidden=true});
 $("#scrim").hidden=false;$("#npPass").focus();
}
function addLogout(){
 if(!LIVE.sb||!LIVE.uid)return;const box=$("#modal .in");if(!box||box.querySelector("#logoutBtn"))return;
 const d=document.createElement("div");d.style.cssText="display:flex;gap:8px;align-items:center;flex-wrap:wrap;border-top:1px solid #e5e7eb;padding-top:12px";
 const s=document.createElement("span");s.style.color="var(--muted)";s.textContent=t("loggedAs")+" "+LIVE.email;
 const b=document.createElement("button");b.className="btn ghost sm";b.type="button";b.id="logoutBtn";b.textContent=t("logout");
 b.addEventListener("click",signOutCurrent);
 d.append(s,b);box.append(d);
}

// ---- Rentals: boat rentals and trips ----
const DESTS=MARKET==="mia"?[["Haulover Sandbar","miami"],["Nixon Sandbar (Key Biscayne)","miami"],["Stiltsville","miami"],["Biscayne National Park","miami"],["Boca Chita Key","miami"],["Fort Lauderdale Intracoastal","broward"],["Lake Boca","palm"],["Peanut Island","palm"],["Jupiter Sandbar","palm"],["Islamorada Sandbar","keys"],["John Pennekamp Reef (Key Largo)","keys"],["Key West Sunset","keys"],["Dry Tortugas","keys"]]:[["Islas Caracas","oriente"],["Isla de Plata","oriente"],["Playa Colorada","oriente"],["Isla Borracha","oriente"],["Playa Blanca (Mochima)","oriente"],["Isla de Coche","insular"],["Cubagua","insular"],["Los Frailes","insular"],["La Tortuga","insular"],["Francisquí (Los Roques)","insular"],["Cayo de Agua (Los Roques)","insular"],["Buchuacal","centro"],["Chuspa","centro"],["Cepe / Choroní","centro"],["Cayo Sombrero","occidente"],["Cayo Sal","occidente"],["Cayo Muerto","occidente"],["Cayo Borracho","occidente"],["Isla Larga","occidente"]];
const INCLS=["capitan","combustible","chalecos","cava","bebidas","comida","snorkel","toldo","musica","pesca"];
const RDURS=["sunset","half","full","multi"],RMODES=["pp","grp"];
Object.assign(T.es,{navRent:"Alquiler de botes y paseos",rentTitle:'Alquiler de <em>lanchas y paseos</em> en Venezuela',
 rentSub:"Paseos a las playas e islas de Venezuela: elige la embarcación, cuántos van, a qué playa, qué incluye y el precio. Reserva directo con el capitán por WhatsApp.",
 rentPh:"Busca por playa, lancha o ciudad",rentPostBtn:"+ Publica tu paseo",rDest:"Destino / playa",rCapMin:"Pasajeros (mínimo)",rDur:"Duración",rPriceMode:"Tipo de precio",
 rResTitle:"Paseos y alquileres",rFormTitle:"Publica tu paseo o alquiler",rTitleL:"Embarcación (modelo o nombre)",rTypeL:"Tipo de embarcación",rCapL:"Capacidad (pasajeros)",
 rFromL:"Sale desde",rDestL:"Destino / playa",rDurL:"Duración del paseo",rHoursL:"Horario (opcional)",rPriceL:"Precio (USD)",rModeL:"El precio es",rInclL:"¿Qué incluye?",
 rDescPh:"Ej.: salida desde el muelle de la marina, paradas para bañarse, recomendaciones…",rPhotoL:"Fotos (hasta 6)",rSubmit:"Publicar paseo",rDone:"Paseo publicado",
 rFrom:"Sale de",rModes:{pp:"por persona",grp:"por grupo (lancha completa)"},rModesS:{pp:"por persona",grp:"el grupo"},
 rDurs:{sunset:"Atardecer (2–3 h)",half:"Medio día (4–5 h)",full:"Día completo (8 h)",multi:"Varios días"},
 rIncls:{capitan:"Capitán",combustible:"Combustible",chalecos:"Chalecos salvavidas",cava:"Cava con hielo",bebidas:"Bebidas",comida:"Comida",snorkel:"Equipo de snorkel",toldo:"Toldo / sombra",musica:"Música",pesca:"Equipo de pesca"},
 anyDest:"Todos los destinos",anyDur:"Cualquiera",anyMode:"Cualquiera",rEmpty:"No hay paseos con esos filtros todavía. ¡Publica el tuyo!",
 rCapS:n=>`Hasta ${n} pasajeros`,rMax:"Puedes tener hasta 10 paseos publicados.",rHours:"Horario",rIncl:"Incluye",rPriceRow:"Precio"});
Object.assign(T.en,{navRent:"Boat Rentals & Trips",rentTitle:'Boat <em>rentals and trips</em> in Venezuela',
 rentSub:"Trips to Venezuela's beaches and islands: pick the boat, how many people, which beach, what's included and the price. Book straight with the captain on WhatsApp.",
 rentPh:"Search by beach, boat or city",rentPostBtn:"+ Post your trip",rDest:"Destination / beach",rCapMin:"Passengers (minimum)",rDur:"Duration",rPriceMode:"Price type",
 rResTitle:"Trips and rentals",rFormTitle:"Post your trip or rental",rTitleL:"Boat (model or name)",rTypeL:"Boat type",rCapL:"Capacity (passengers)",
 rFromL:"Departs from",rDestL:"Destination / beach",rDurL:"Trip length",rHoursL:"Schedule (optional)",rPriceL:"Price (USD)",rModeL:"Price is",rInclL:"What's included?",
 rDescPh:"E.g. departs from the marina dock, swim stops, tips…",rPhotoL:"Photos (up to 6)",rSubmit:"Post trip",rDone:"Trip posted",
 rFrom:"Departs",rModes:{pp:"per person",grp:"per group (whole boat)"},rModesS:{pp:"per person",grp:"per group"},
 rDurs:{sunset:"Sunset (2–3 h)",half:"Half day (4–5 h)",full:"Full day (8 h)",multi:"Several days"},
 rIncls:{capitan:"Captain",combustible:"Fuel",chalecos:"Life jackets",cava:"Cooler with ice",bebidas:"Drinks",comida:"Food",snorkel:"Snorkel gear",toldo:"Shade / bimini",musica:"Music",pesca:"Fishing gear"},
 anyDest:"All destinations",anyDur:"Any",anyMode:"Any",rEmpty:"No trips match these filters yet. Post yours!",
 rCapS:n=>`Up to ${n} passengers`,rMax:"You can have up to 10 trips posted.",rHours:"Schedule",rIncl:"Includes",rPriceRow:"Price"});
// Demo trips removed (fake phone numbers looked like test data). Real trips come from Supabase.
const RSAMPLE=[];
function cleanRent(x,u,name,mine){const types=Object.keys(T.en.types);return{id:"u"+sid(u).slice(0,10)+"_"+sid(x.id),rid:sid(x.id),sid:u,mine,seller:sstr(name,40),
 title:sstr(x.title,80)||"—",type:types.includes(x.type)?x.type:"lancha",cap:Math.min(300,Math.max(1,Math.floor(snum(x.cap))||1)),from:sstr(x.from,40),city:sstr(x.from,40),
 dest:sstr(x.dest,80),dur:RDURS.includes(x.dur)?x.dur:"full",hours:sstr(x.hours,40),price:snum(x.price),mode:RMODES.includes(x.mode)?x.mode:"pp",
 incl:(Array.isArray(x.incl)?x.incl:[]).filter(k=>INCLS.includes(k)),desc:sstr(x.desc,800),phone:x.ph?sstr(x.phone,30):"",photos:cleanPhotos(x.photos),hull:"#FFFFFF",stripe:"#0F7C8C",sample:false,t:sstr(x.at,30)}}
const rents=()=>[...(LIVE.on?(LIVE.rents||[]):S.rents.map(x=>({...x,mine:true}))),...RSAMPLE].filter(inMarket);
function rentCard(r){const c=city(r.from);
 return `<article class="card"><div class="pic" data-ropen="${esc(r.id)}" title="${esc(r.title)}">${picOf(r)||boatSVG(r)}<span class="badge ${c.r}">${badgeTxt(c)}</span><span class="cap-b">👥 ${r.cap}</span></div>
 <button class="body" data-ropen="${esc(r.id)}"><h3>${esc(r.title)}</h3>
  <span class="buy-row"><span class="price">${fmt(r.price)}</span><small>${t("rModesS")[r.mode]}</small></span>
  <span class="specs">🏝️ ${esc(r.dest)} · ⏱ ${t("rDurs")[r.dur]}</span><span class="loc">📍 ${t("rFrom")} ${c.n}</span><span class="example">${ownerTag(r)}</span></button></article>`}
function renderRent(){
 if(!$("#rgrid"))return;
 $("#rZones").innerHTML=REGS().map(([k,i])=>[k,t(i)]).map(([k,v])=>`<button type="button" class="chip" data-rzone="${k}" aria-pressed="${S.rzone===k}">${v}</button>`).join("");
 const dests=DESTS.filter(d=>S.rzone==="all"||d[1]===S.rzone).map(d=>d[0]);
 fillSelect($("#rDestF"),[["",t("anyDest")],...dests.map(d=>[d,d])]);
 fillSelect($("#rDurF"),[["",t("anyDur")],...RDURS.map(k=>[k,t("rDurs")[k]])]);
 fillSelect($("#rModeF"),[["",t("anyMode")],...RMODES.map(k=>[k,t("rModes")[k]])]);
 fillSelect($("#rTypeIn"),Object.entries(t("types")));fillSelect($("#rFromIn"),ACITY.map(c=>[c.id,c.n]));
 fillSelect($("#rDurIn"),RDURS.map(k=>[k,t("rDurs")[k]]));fillSelect($("#rModeIn"),RMODES.map(k=>[k,t("rModes")[k]]));
 if(!$("#rTypeIn").dataset.set){$("#rTypeIn").value="lancha";$("#rDurIn").value="full";$("#rTypeIn").dataset.set="1"}
 $("#rDestList").innerHTML=DESTS.map(d=>`<option value="${esc(d[0])}">`).join("");
 const box=$("#rIncl");if(box.dataset.lang!==S.lang){const on=new Set([...box.querySelectorAll("input:checked")].map(i=>i.value));
  box.innerHTML=INCLS.map(k=>`<label><input type="checkbox" value="${k}" ${on.has(k)?"checked":""}>${t("rIncls")[k]}</label>`).join("");box.dataset.lang=S.lang}
 const q=$("#rq").value.trim().toLowerCase(),dest=$("#rDestF").value,dur=$("#rDurF").value,mode=$("#rModeF").value,cap=+$("#rCapF").value||0,max=+$("#rMaxF").value||Infinity;
 let list=rents().filter(r=>{const c=city(r.from);
  if(S.rzone!=="all"&&c.z!==S.rzone&&(DESTS.find(d=>d[0]===r.dest)||[])[1]!==S.rzone)return false;
  if(dest&&r.dest!==dest)return false;if(dur&&r.dur!==dur)return false;if(mode&&r.mode!==mode)return false;if(r.cap<cap||r.price>max)return false;
  if(q&&!(r.title+" "+r.dest+" "+c.n+" "+(r.desc||"")).toLowerCase().includes(q))return false;return true});
 list=[...list.filter(x=>!x.sample),...list.filter(x=>x.sample)];
 $("#rCount").textContent=t("results")(list.length);
 $("#rgrid").innerHTML=list.length?list.map(rentCard).join(""):`<div class="empty">${t("rEmpty")}</div>`;
 if(typeof hydratePics==="function")hydratePics($("#rgrid"));
 // posting lock (sellers only)
 const need=LIVE.on&&(LIVE.sb?!sellerOK():!LIVE.me),lock=$("#rentLock");lock.hidden=!need;
 if(need){$("#rentLockTxt").textContent=LIVE.uid?t("needReg"):t("needAcct");$("#rentLockBtn").textContent=LIVE.uid?t("regFinish"):t("signUp")}
 $$("#rentForm input,#rentForm select,#rentForm textarea,#rentForm button").forEach(el=>el.disabled=need);
 {const ph=(LIVE.me&&LIVE.me.phone)||(LIVE.priv&&LIVE.priv.phone)||"";if(ph&&!$("#rPhoneIn").value)$("#rPhoneIn").value=ph}
}
function openRent(id){
 const r=rents().find(x=>x.id===id);if(!r)return;const c=city(r.from),M=$("#modal");M.dataset.kind="r";M.dataset.id=id;
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="pic">${galOf(r)||boatSVG(r)}</div><div class="in">
  <div class="row"><h3>${esc(r.title)}</h3><span class="price" style="font-size:24px">${fmt(r.price)} <small style="font-size:14px;font-weight:600">${t("rModesS")[r.mode]}</small></span></div>
  <div class="spec-table"><div><span>${t("typ")}</span><strong>${t("types")[r.type]||"—"}</strong></div><div><span>${t("rCapL")}</span><strong>${t("rCapS")(r.cap)}</strong></div>
   <div><span>${t("rFromL")}</span><strong>${c.n}</strong></div><div><span>${t("rDestL")}</span><strong>${esc(r.dest)}</strong></div>
   <div><span>${t("rDur")}</span><strong>${t("rDurs")[r.dur]}</strong></div>${r.hours?`<div><span>${t("rHours")}</span><strong>${esc(r.hours)}</strong></div>`:""}
   <div><span>${t("rPriceRow")}</span><strong>${fmt(r.price)} ${t("rModes")[r.mode]}</strong></div></div>
  ${r.incl&&r.incl.length?`<div><strong style="font-size:13px">${t("rIncl")}</strong><div class="incl" style="margin-top:6px">${r.incl.map(k=>`<span>✓ ${t("rIncls")[k]}</span>`).join("")}</div></div>`:""}
  ${r.desc?`<p style="margin:0">${esc(r.desc)}</p>`:""}${contactBlock(r.phone,false,r.title,r,"r")}${r.sample?`<span class="example">${t("example")}</span>`:""}
  <div style="display:flex;gap:8px;flex-wrap:wrap">${delBtn(r,"rentals")}</div></div>`;
 if(typeof hydratePics==="function")hydratePics(M);
 $("#scrim").hidden=false;M.querySelector(".close").focus();
}
$("#rentSearch").addEventListener("submit",e=>{e.preventDefault();renderRent();$("#viewRent .main").scrollIntoView({behavior:smooth()})});
["#rDestF","#rDurF","#rModeF"].forEach(q=>$(q).addEventListener("change",renderRent));
["#rCapF","#rMaxF","#rq"].forEach(q=>$(q).addEventListener("input",renderRent));
$("#rentForm").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;
 const v=q=>$(q).value.trim();
 const item={title:v("#rTitleIn"),type:$("#rTypeIn").value,cap:+$("#rCapIn").value||1,from:$("#rFromIn").value,city:$("#rFromIn").value,dest:v("#rDestIn"),dur:$("#rDurIn").value,
  hours:v("#rHoursIn"),price:+$("#rPriceIn").value||0,mode:$("#rModeIn").value,incl:[...$$("#rIncl input:checked")].map(i=>i.value),desc:v("#rDescIn"),phone:phVal("rPhoneIn"),ph:phVal("rPhoneIn")?1:0};
 if(LIVE.on){
  if(LIVE.sb&&sellerOK())ensureMe();
  if(LIVE.me&&!LIVE.owner&&(LIVE.me.rentals||[]).length>=10){toast(t("rMax"));return}
  if(LIVE.me&&!LIVE.me.rentals)LIVE.me.rentals=[];
  if(!await liveAdd("rentals",item,$("#rPhotoIn")))return;
 }else{item.id="r"+Date.now().toString(36);item.at=new Date().toISOString();item.photos=await localPhotos($("#rPhotoIn"),3);S.rents.unshift(item);store.set("rents",S.rents)}
 e.target.reset();$("#rIncl").dataset.lang="";render();toast(t(LIVE.on?"rDone":"localSaved"));$("#viewRent .main").scrollIntoView({behavior:smooth()});
});

// ---- Publica Tu Negocio: flyers for restaurants, hotels, marinas and other businesses ----
// Stored in each account's sellers.data.biz (no SQL needed). Contact works like boats: private messages, phone only if the owner opts in.
const NCATS=["rest","hotel","marina","serv","tour","shop","other"];
const NICON={rest:"🍽️",hotel:"🏨",marina:"⚓",serv:"🔧",tour:"🏝️",shop:"🛍️",other:"📣"};
const NGRAD={rest:["#E8590C","#FFB347"],hotel:["#0B2540","#3CC2D1"],marina:["#0F7C8C","#7FD6DF"],serv:["#334155","#94A3B8"],tour:["#0E9F6E","#8BE0B5"],shop:["#7C3AED","#C4B5FD"],other:["#B45309","#FCD34D"]};
Object.assign(T.es,{navBiz:"Publica Tu Negocio",bizTitle:"Publica <em>Tu Negocio</em>",
 bizSub:"Restaurantes, hoteles, posadas, marinas, tiendas y servicios: publica tu negocio como un flyer y recibe mensajes privados de los clientes. Durante el lanzamiento es gratis.",
 bizPh:"Busca por nombre, tipo o ciudad",bizPostBtn:"+ Publica tu negocio",bizResTitle:"Negocios",nAll:"Todos",
 nCats:{rest:"Restaurantes y bares",hotel:"Hoteles y posadas",marina:"Marinas y muelles",serv:"Servicios náuticos",tour:"Turismo y tours",shop:"Tiendas",other:"Otros negocios"},
 bizFormTitle:"Publica tu negocio",bizFormLead:"Sube tu flyer o fotos, escribe tu oferta y listo. Los clientes te escriben por mensaje privado; tu teléfono solo se muestra si tú quieres.",
 nNameL:"Nombre del negocio",nCatL:"Tipo de negocio",nTagL:"Frase principal del flyer",nTagPh:"Ej.: Happy hour 2x1 todos los viernes de 5 a 7 pm",
 nAddrL:"Dirección o zona (opcional)",nAddrPh:"Ej.: Av. Principal, frente a la marina",nHoursL:"Horario (opcional)",nWebL:"Página web o Instagram (opcional)",
 nDescPh:"Cuenta qué ofreces: menú, habitaciones, servicios, promociones…",nShowPhL:"Mostrar mi teléfono en este anuncio (opcional)",
 nShowPhNote:"🔒 Si no lo marcas, tu teléfono queda privado y los clientes te escriben por mensaje privado en The BuoyBoat.",nPhoneL:"Teléfono / WhatsApp que verán los clientes",
 nPhotoL:"Flyer y fotos (hasta 6)",nPhotoHint:"La primera foto es la portada de tu flyer.",nSubmit:"Publicar mi negocio",nDone:"Negocio publicado",
 nEmpty:"Todavía no hay negocios con esos filtros. ¡Publica el tuyo!",nMax:"Puedes tener hasta 5 negocios publicados.",
 nAddr:"Dirección",nHours:"Horario",nWeb:"Web / Instagram",contactBiz:"Contactar al negocio",msgBiz:"Enviar mensaje al negocio",
 msgBizNoPh:"El negocio prefirió no mostrar su teléfono. Escríbele por mensaje privado.",msgBizOwn:"Este es tu negocio. Los mensajes de los clientes llegan a My BuoyBoat → Mensajes.",
 adCtaB:"Publica tu negocio"});
Object.assign(T.en,{navBiz:"Post Your Business",bizTitle:"Post <em>Your Business</em>",
 bizSub:"Restaurants, hotels, inns, marinas, shops and services: post your business as a flyer and get private messages from customers. Free during launch.",
 bizPh:"Search by name, type or city",bizPostBtn:"+ Post your business",bizResTitle:"Businesses",nAll:"All",
 nCats:{rest:"Restaurants & bars",hotel:"Hotels & inns",marina:"Marinas & docks",serv:"Marine services",tour:"Tours & tourism",shop:"Shops",other:"Other businesses"},
 bizFormTitle:"Post your business",bizFormLead:"Upload your flyer or photos, write your offer and you're done. Customers reach you by private message; your phone is only shown if you want it to be.",
 nNameL:"Business name",nCatL:"Type of business",nTagL:"Flyer headline",nTagPh:"E.g. 2-for-1 happy hour every Friday 5–7 pm",
 nAddrL:"Address or area (optional)",nAddrPh:"E.g. Main Ave., across from the marina",nHoursL:"Hours (optional)",nWebL:"Website or Instagram (optional)",
 nDescPh:"Tell people what you offer: menu, rooms, services, deals…",nShowPhL:"Show my phone on this listing (optional)",
 nShowPhNote:"🔒 If you leave this unchecked, your phone stays private and customers write to you by private message on The BuoyBoat.",nPhoneL:"Phone / WhatsApp customers will see",
 nPhotoL:"Flyer and photos (up to 6)",nPhotoHint:"The first photo is the cover of your flyer.",nSubmit:"Post my business",nDone:"Business posted",
 nEmpty:"No businesses match these filters yet. Post yours!",nMax:"You can have up to 5 businesses posted.",
 nAddr:"Address",nHours:"Hours",nWeb:"Web / Instagram",contactBiz:"Contact the business",msgBiz:"Message the business",
 msgBizNoPh:"This business chose not to show a phone number. Send them a private message.",msgBizOwn:"This is your business. Customer messages arrive in My BuoyBoat → Messages.",
 adCtaB:"Post your business"});
// Demo businesses removed (they looked like test data to reviewers). Real businesses come from Supabase.
const NSAMPLE=[];
function cleanBiz(x,u,name,mine){return{id:"u"+sid(u).slice(0,10)+"_"+sid(x.id),rid:sid(x.id),sid:u,mine,seller:sstr(x.title,60)||sstr(name,40),
 title:sstr(x.title,60)||"—",cat:NCATS.includes(x.cat)?x.cat:"other",city:sstr(x.city,40),addr:sstr(x.addr,120),tag:sstr(x.tag,100),hours:sstr(x.hours,60),
 web:sstr(x.web,80),desc:sstr(x.desc,800),phone:x.ph?sstr(x.phone,30):"",photos:cleanPhotos(x.photos),sample:false,t:sstr(x.at,30)}}
const bizs=()=>[...(LIVE.on?(LIVE.biz||[]):S.bizL.map(x=>({...x,mine:true}))),...NSAMPLE].filter(inMarket);
const bizTag=n=>n.sample&&S.lang==="en"?n.tagEn:(n.tag||"");
function bizArt(n){const g=NGRAD[n.cat]||NGRAD.other,gid="ng"+sid(n.id),nm=String(n.title||"").slice(0,24),tg=bizTag(n).slice(0,38);
 return `<svg viewBox="0 0 400 500" role="img" aria-label="${esc(n.title)}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs>
  <rect width="400" height="500" fill="url(#${gid})"/><rect x="18" y="18" width="364" height="464" rx="18" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="10 8"/>
  <text x="200" y="230" text-anchor="middle" font-size="120">${NICON[n.cat]||"📣"}</text>
  <text x="200" y="320" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="system-ui,-apple-system,sans-serif">${esc(nm)}</text>
  <text x="200" y="362" text-anchor="middle" font-size="17" font-weight="600" fill="#fff" fill-opacity=".92" font-family="system-ui,-apple-system,sans-serif">${esc(tg)}</text></svg>`}
function webLink(w){w=String(w||"").trim();if(!w)return "";let h="";const ig=/^@([A-Za-z0-9._]{1,30})$/.exec(w);
 if(ig)h="https://instagram.com/"+ig[1];else if(/^https?:\/\/[^\s"<>]+$/i.test(w))h=w;else if(/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/[^\s"<>]*)?$/i.test(w))h="https://"+w;
 return h?`<a href="${esc(h)}" target="_blank" rel="noopener nofollow ugc">${esc(w)}</a>`:esc(w)}
function bizCard(n){const c=city(n.city),tg=bizTag(n);
 return `<article class="card flyer"><div class="pic" data-nopen="${esc(n.id)}" title="${esc(n.title)}">${picOf(n)||bizArt(n)}<span class="badge nb">${NICON[n.cat]||""} ${t("nCats")[n.cat]||""}</span></div>
 <button class="body" data-nopen="${esc(n.id)}"><h3>${esc(n.title)}</h3>${tg?`<span class="ntag">${esc(tg)}</span>`:""}
  <span class="loc">📍 ${c.n}</span><span class="example">${n.sample?t("example"):n.mine?t("yours"):""}</span></button></article>`}
function renderBiz(){
 if(!$("#ngrid"))return;
 $("#nCats").innerHTML=[["all",t("nAll")],...NCATS.map(k=>[k,NICON[k]+" "+t("nCats")[k]])].map(([k,v])=>`<button type="button" class="chip" data-ncat="${k}" aria-pressed="${S.ncat===k}">${v}</button>`).join("");
 fillSelect($("#nCityF"),[["",t("anyCity")],...ACITY.map(c=>[c.id,c.n])]);
 fillSelect($("#nCatIn"),NCATS.map(k=>[k,t("nCats")[k]]));fillSelect($("#nCityIn"),ACITY.map(c=>[c.id,c.n]));
 const q=$("#nq").value.trim().toLowerCase(),cf=$("#nCityF").value;
 let list=bizs().filter(n=>(S.ncat==="all"||n.cat===S.ncat)&&(!cf||n.city===cf)&&
  (!q||(n.title+" "+bizTag(n)+" "+t("nCats")[n.cat]+" "+city(n.city).n+" "+(n.addr||"")+" "+(n.desc||"")).toLowerCase().includes(q)));
 list=[...list.filter(x=>!x.sample),...list.filter(x=>x.sample)];
 $("#nCount").textContent=t("results")(list.length);
 $("#ngrid").innerHTML=list.length?list.map(bizCard).join(""):`<div class="empty">${t("nEmpty")}</div>`;
 if(typeof hydratePics==="function")hydratePics($("#ngrid"));
 const need=LIVE.on&&(LIVE.sb?!sellerOK():!LIVE.me),lock=$("#bizLock");lock.hidden=!need;
 if(need){$("#bizLockTxt").textContent=LIVE.uid?t("needReg"):t("needAcct");$("#bizLockBtn").textContent=LIVE.uid?t("regFinish"):t("signUp")}
 $$("#bizForm input,#bizForm select,#bizForm textarea,#bizForm button").forEach(el=>el.disabled=need);
 {const ph=(LIVE.me&&LIVE.me.phone)||(LIVE.priv&&LIVE.priv.phone)||"";if(ph&&!$("#nPhoneIn").value)$("#nPhoneIn").value=ph}
}
function openBiz(id){
 const n=bizs().find(x=>x.id===id);if(!n)return;const c=city(n.city),M=$("#modal"),tg=bizTag(n);M.dataset.kind="n";M.dataset.id=id;
 const cb=contactBlock(n.phone,false,n.title,n,"n").replace(t("contactTitle"),t("contactBiz")).replace(t("msgSeller"),t("msgBiz")).replace(t("msgNoPhone"),t("msgBizNoPh")).replace(t("msgOwn"),t("msgBizOwn"));
 M.innerHTML=`<button class="close" data-close aria-label="${t("close")}">×</button><div class="pic">${galOf(n)||bizArt(n)}</div><div class="in">
  <div class="row"><h3>${esc(n.title)}</h3><span class="nchip">${NICON[n.cat]||""} ${t("nCats")[n.cat]||""}</span></div>
  ${tg?`<p class="ntag big">${esc(tg)}</p>`:""}
  <div class="spec-table"><div><span>${t("sCity")}</span><strong>${c.n}</strong></div>${n.addr?`<div><span>${t("nAddr")}</span><strong>${esc(n.addr)}</strong></div>`:""}
   ${n.hours?`<div><span>${t("nHours")}</span><strong>${esc(n.hours)}</strong></div>`:""}${n.web?`<div><span>${t("nWeb")}</span><strong>${webLink(n.web)}</strong></div>`:""}</div>
  ${n.desc?`<p style="margin:0;white-space:pre-line">${esc(n.desc)}</p>`:""}${cb}${n.sample?`<span class="example">${t("example")}</span>`:""}
  <div style="display:flex;gap:8px;flex-wrap:wrap">${delBtn(n,"biz")}</div></div>`;
 if(typeof hydratePics==="function")hydratePics(M);
 $("#scrim").hidden=false;M.querySelector(".close").focus();
}
{const _rb=render;render=function(){const r=_rb.apply(this,arguments);renderBiz();return r}}
document.addEventListener("click",e=>{const el=e.target.closest("[data-nopen],[data-ncat],#bizPostBtn,#nReset,#bizLockBtn");if(!el)return;const d=el.dataset;
 if(d.nopen){openBiz(d.nopen);return}
 if(d.ncat){S.ncat=d.ncat;renderBiz();return}
 if(el.id==="bizPostBtn"){$("#bizPost").scrollIntoView({behavior:smooth()});return}
 if(el.id==="nReset"){S.ncat="all";$("#nq").value="";$("#nCityF").value="";renderBiz();return}
 if(el.id==="bizLockBtn"){openAcct(true);return}
});
$("#bizSearch").addEventListener("submit",e=>{e.preventDefault();renderBiz();$("#viewBiz .main").scrollIntoView({behavior:smooth()})});
$("#nq").addEventListener("input",renderBiz);$("#nCityF").addEventListener("change",renderBiz);
$("#bizForm").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;
 const v=q=>$(q).value.trim();
 const item={title:v("#nNameIn"),cat:$("#nCatIn").value,city:$("#nCityIn").value,tag:v("#nTagIn"),addr:v("#nAddrIn"),hours:v("#nHoursIn"),web:v("#nWebIn"),desc:v("#nDescIn"),
  phone:phVal("nPhoneIn"),ph:phVal("nPhoneIn")?1:0};
 if(LIVE.on){
  if(LIVE.sb&&sellerOK())ensureMe();
  if(LIVE.me&&!LIVE.owner&&(LIVE.me.biz||[]).length>=5){toast(t("nMax"));return}
  if(LIVE.me&&!LIVE.me.biz)LIVE.me.biz=[];
  if(!await liveAdd("biz",item,$("#nPhotoIn")))return;
 }else{item.id="n"+Date.now().toString(36);item.at=new Date().toISOString();item.photos=await localPhotos($("#nPhotoIn"),3);S.bizL.unshift(item);if(!store.trySet("bizL",S.bizL)){item.photos=[];store.set("bizL",S.bizL)}}
 e.target.reset();S.ncat="all";render();toast(t(LIVE.on?"nDone":"localSaved"));$("#viewBiz .main").scrollIntoView({behavior:smooth()});
});

// ---- Private messages between buyers and sellers + phone privacy ----
Object.assign(T.es,{mMsgs:"Mensajes",msgSeller:"Enviar mensaje al vendedor",msgOwn:"Este es tu anuncio. Los mensajes de los compradores llegan a My BuoyBoat → Mensajes.",
 msgNoPhone:"El vendedor prefirió no mostrar su teléfono. Escríbele por mensaje privado.",privNote:"Tu información está protegida: los teléfonos solo se muestran si su dueño decide compartirlos.",
 trustTxt:"🔒 <b>Tu información está protegida.</b> Los compradores te escriben por mensaje privado. Tu teléfono solo se muestra si tú quieres.",
 inboxTitle:"Mensajes",inboxLead:"Tus conversaciones son privadas: solo tú y la otra persona las ven.",inboxEmpty:"Todavía no tienes mensajes. Abre un anuncio y toca «Enviar mensaje al vendedor».",
 chatPh:"Escribe tu mensaje…",chatSend:"Enviar",chatBack:"← Mensajes",chatShare:"📞 Compartir mi teléfono",chatShareSure:"Toca otra vez para compartir tu teléfono",
 chatSharedMe:"Compartiste tu teléfono",chatSharedThem:"Te compartió su teléfono",chatOffer:"Oferta",chatStart:"Escríbele al vendedor. Tu teléfono y tu email no se comparten.",
 chatHint:"🔒 Tu teléfono no se comparte a menos que toques «Compartir mi teléfono».",chatErr:"No se pudo enviar. Inténtalo de nuevo.",chatSlow:"Vas muy rápido. Espera un momento.",
 chatNeedPh:"Agrega tu teléfono en «Mi información personal» primero.",buyerLbl:"Comprador",sellerLbl:"Vendedor",youLbl:"Tú",
 showPhL:"Mostrar mi teléfono en este anuncio (opcional)",showPhNote:"🔒 Si no lo marcas, tu teléfono queda privado y los compradores te escriben por mensaje privado en The BuoyBoat.",
 sPhone:"Teléfono / WhatsApp que verán los compradores",offerSent:v=>`Oferta de $${v} enviada al vendedor.`,offerLocal:v=>`Oferta de $${v} lista.`,
 regPrivate:"Tus datos son privados: solo tú y el administrador los ven. Tu teléfono nunca se muestra, a menos que tú lo pongas en un anuncio o lo compartas en un mensaje.",
 regToContact:"Regístrate gratis (solo nombre y teléfono) para escribirle al vendedor por mensaje privado.",
 heroSub:"El mercado náutico de Venezuela: botes, lanchas, yates, repuestos y servicios, de Oriente a Occidente. Publica gratis y escríbele al vendedor por mensaje privado: tu información está protegida."});
Object.assign(T.en,{mMsgs:"Messages",msgSeller:"Message the seller",msgOwn:"This is your listing. Messages from buyers arrive in My BuoyBoat → Messages.",
 msgNoPhone:"The seller chose not to show a phone number. Send them a private message.",privNote:"Your information is protected: phone numbers are only shown if their owner chooses to share them.",
 trustTxt:"🔒 <b>Your information is protected.</b> Buyers reach you by private message. Your phone is only shown if you want it to be.",
 inboxTitle:"Messages",inboxLead:"Your conversations are private: only you and the other person can see them.",inboxEmpty:"No messages yet. Open a listing and tap “Message the seller”.",
 chatPh:"Type your message…",chatSend:"Send",chatBack:"← Messages",chatShare:"📞 Share my phone",chatShareSure:"Tap again to share your phone",
 chatSharedMe:"You shared your phone",chatSharedThem:"Shared their phone with you",chatOffer:"Offer",chatStart:"Write to the seller. Your phone and email are not shared.",
 chatHint:"🔒 Your phone is not shared unless you tap “Share my phone”.",chatErr:"Could not send. Please try again.",chatSlow:"You're going too fast. Wait a moment.",
 chatNeedPh:"Add your phone in “My personal information” first.",buyerLbl:"Buyer",sellerLbl:"Seller",youLbl:"You",
 showPhL:"Show my phone on this listing (optional)",showPhNote:"🔒 If you leave this unchecked, your phone stays private and buyers write to you by private message on The BuoyBoat.",
 sPhone:"Phone / WhatsApp buyers will see",offerSent:v=>`$${v} offer sent to the seller.`,offerLocal:v=>`$${v} offer ready.`,
 regPrivate:"Your details are private: only you and the site admin can see them. Your phone is never shown unless you put it on a listing or share it in a message.",
 regToContact:"Sign up for free (just name and phone) to send the seller a private message.",
 heroSub:"Venezuela's marine marketplace: boats, center consoles, yachts, parts and services, east to west. Post for free and message sellers privately: your information is protected."});

// Phone on a listing is opt-in: the checkbox decides whether the number is saved with the listing.
function phBox(id){return document.querySelector(`.showPh[data-for="${id}"]`)}
function phSet(id,on){const c=phBox(id),inp=$("#"+id);if(!c||!inp)return;c.checked=!!on;const w=inp.closest(".phwrap");if(w)w.hidden=!on;inp.required=!!on}
function phVal(id){const c=phBox(id),inp=$("#"+id);return c&&c.checked&&inp?inp.value.trim():""}
$$(".showPh").forEach(c=>{c.addEventListener("change",()=>{phSet(c.dataset.for,c.checked);if(c.checked)$("#"+c.dataset.for).focus()});
 const f=c.closest("form");if(f)f.addEventListener("reset",()=>setTimeout(()=>phSet(c.dataset.for,false),0))});

function contactBlock(phone,offer,title,item,kind){
 const samp=!item||item.sample,mine=item&&item.mine,note=`<p class="privnote">🔒 ${t("privNote")}</p>`;
 if(LIVE.sb&&!profileOK()&&!samp)return `<div class="contact"><strong>${t("contactTitle")}</strong><p style="margin:0">${t("regToContact")}</p><div><button class="btn sm" type="button" data-acct>${LIVE.uid?t("regFinish"):t("signUp")}</button></div>${note}</div>`;
 const ph=phone?`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="price" style="user-select:all">${esc(phone)}</span>${waLink(phone,title)?`<a class="btn sm wa" href="${esc(waLink(phone,title))}" target="_blank" rel="noopener">💬 WhatsApp</a>`:""}<button class="btn sea sm" data-copy="${esc(phone)}">${t("copy")}</button></div>`:"";
 const canMsg=!samp&&!mine&&item&&item.sid&&LIVE.sb;
 return `<div class="contact"><strong>${t("contactTitle")}</strong>
  ${mine?`<p style="margin:0;color:var(--muted)">${t("msgOwn")}</p>`:""}
  ${canMsg?`<div><button class="btn" type="button" data-msg="${esc(kind+"|"+item.id)}">✉️ ${t("msgSeller")}</button></div>`:""}
  ${ph||(canMsg?`<p style="margin:0;color:var(--muted);font-size:14px">${t("msgNoPhone")}</p>`:"")}
  ${offer&&!mine?`<div class="offer"><input id="offerIn" type="number" min="1" placeholder="${t("offerPh")}" aria-label="${t("offerPh")}"><button class="btn sm" data-offer>${t("offerBtn")}</button></div>`:""}${note}</div>`;
}

const MSG={uid:null,convs:[],ch:null,pending:null,shareArm:false};
const myName=()=>sstr((LIVE.me&&LIVE.me.name)||(LIVE.pub&&LIVE.pub.name)||String((LIVE.priv&&LIVE.priv.full_name)||"").split(/\s+/)[0]||"",60);
function convUnread(c){const iamB=c.buyer_id===MSG.uid,rd=iamB?c.buyer_read_at:c.seller_read_at;return !!(c.last_sender&&c.last_sender!==MSG.uid&&new Date(c.last_at)>new Date(rd))}
const unreadN=()=>MSG.convs.filter(convUnread).length;
async function loadConvs(){
 const session=sessionSnapshot(),{sb,uid}=session;
 if(!sb||!uid||MSG.uid!==uid)return false;
 const seq=(MSG.loadingSeq||0)+1;MSG.loadingSeq=seq;
 const r=await sb.from("conversations").select("*").order("last_at",{ascending:false}).limit(200);
 if(!sessionCurrent(session)||MSG.uid!==uid||MSG.loadingSeq!==seq)return false;
 if(!r.error)MSG.convs=(r.data||[]).filter(c=>c.buyer_id===uid||c.seller_id===uid);msgBadge();
 const M=$("#modal");if(!$("#scrim").hidden&&M.dataset.kind==="msgs")openInbox();
 return !r.error;
}
function msgBadge(){const b=$("#acctBtn");if(!b||!loggedIn())return;const n=unreadN();
 paintAcct();if(n){const s=document.createElement("span");s.className="mbadge";s.textContent=n;s.setAttribute("aria-label",n+" "+t("mMsgs"));b.appendChild(s)}}
function msgSync(){
 const session=sessionSnapshot(),{sb,uid}=session;if(uid===MSG.uid)return;
 if(MSG.ch&&sb){try{sb.removeChannel(MSG.ch)}catch(e){}}
 clearTimeout(MSG.t);MSG.ch=null;MSG.uid=uid;MSG.convs=[];MSG.pending=null;MSG.shareArm=false;
 if(!uid||!sb){msgBadge();return}
 loadConvs();
 MSG.ch=sb.channel("msgs-"+uid)
  .on("postgres_changes",{event:"INSERT",schema:"public",table:"messages"},p=>{
   if(!sessionCurrent(session)||MSG.uid!==uid)return;const m=p.new||{},M=$("#modal");
   if(!MSG.convs.some(c=>c.id===m.conversation_id)){clearTimeout(MSG.t);MSG.t=setTimeout(()=>{if(sessionCurrent(session))loadConvs()},400);return}
   if(!$("#scrim").hidden&&M.dataset.kind==="chat"&&M.dataset.id===m.conversation_id){addBubble(m);if(m.sender_id!==uid)sb.rpc("mark_read",{cid:m.conversation_id}).then(()=>{if(sessionCurrent(session))loadConvs()})}
   else{clearTimeout(MSG.t);MSG.t=setTimeout(()=>{if(sessionCurrent(session))loadConvs()},400);if(m.sender_id!==uid)toast("✉️ "+t("mMsgs"))}})
  .on("postgres_changes",{event:"*",schema:"public",table:"conversations"},()=>{if(!sessionCurrent(session))return;clearTimeout(MSG.t);MSG.t=setTimeout(()=>{if(sessionCurrent(session))loadConvs()},400)})
  .subscribe();
}
{const _rl=renderLive;renderLive=function(){_rl();msgBadge()}}
{const _ls=loadSellers;loadSellers=async function(){await _ls();msgSync()}}

const otherName=c=>(c.buyer_id===MSG.uid?(c.seller_name||t("sellerLbl")):(c.buyer_name||t("buyerLbl")));
const whenTxt=s=>{try{const d=new Date(s),now=new Date();return d.toDateString()===now.toDateString()?d.toLocaleTimeString(S.lang,{hour:"numeric",minute:"2-digit"}):d.toLocaleDateString(S.lang,{day:"numeric",month:"short"})}catch(e){return""}};
function openInbox(){
 if(!LIVE.sb){toast(t("liveOff"));return}
 if(!LIVE.uid||!profileOK()){setAfter({a:"inbox"});return openAcct()}
 const rows=MSG.convs.map(c=>`<li><button type="button" class="conv${convUnread(c)?" unread":""}" data-conv="${esc(c.id)}">
   <span class="cv-top"><b>${esc(otherName(c))}</b><small>${esc(whenTxt(c.last_at))}</small></span>
   <span class="cv-item">${c.buyer_id===MSG.uid?"🛒":"🏷️"} ${esc(c.item_title||"—")}</span>
   <span class="cv-last">${esc(c.last_sender===MSG.uid?t("youLbl")+": ":"")}${esc(c.last_body||"")}</span></button></li>`).join("");
 showModal("msgs",`<h3>${t("inboxTitle")}</h3><p style="margin:0;color:var(--muted)">🔒 ${t("inboxLead")}</p>
  ${rows?`<ul class="convs">${rows}</ul>`:`<p style="margin:0">${t("inboxEmpty")}</p>`}`)}

function bubbleHTML(m){const me=m.sender_id===MSG.uid,k=m.kind;let body=esc(m.body);
 if(k==="phone"){const w=waLink(m.body,"");body=`<b>📞 ${t(me?"chatSharedMe":"chatSharedThem")}</b><br><span style="user-select:all">${esc(m.body)}</span>${!me?`<span class="bub-act">${w?`<a class="btn sm wa" href="${esc(w)}" target="_blank" rel="noopener">💬 WhatsApp</a>`:""}<button class="btn sea sm" type="button" data-copy="${esc(m.body)}">${t("copy")}</button></span>`:""}`}
 else if(k==="offer")body=`<b>💰 ${t("chatOffer")}:</b> ${esc(m.body)}`;
 return `<div class="bub ${me?"me":"them"}${k!=="text"?" special":""}" data-mid="${esc(m.id)}">${body}<small>${esc(whenTxt(m.created_at))}</small></div>`}
function addBubble(m){const L=$("#chatList");if(!L||L.querySelector(`[data-mid="${String(m.id).replace(/\D/g,"")}"]`))return;
 const e=L.querySelector(".chat-empty");if(e)e.remove();L.insertAdjacentHTML("beforeend",bubbleHTML(m));L.scrollTop=L.scrollHeight}
function chatShell(title,who,cid){
 MSG.chatSeq=(MSG.chatSeq||0)+1;
 showModal("chat",`<button type="button" class="btn ghost sm" id="chatBack" style="justify-self:start">${t("chatBack")}</button>
  <div><h3 style="margin:0">${esc(who)}</h3><p style="margin:2px 0 0;color:var(--muted);font-size:14px">${esc(title)}</p></div>
  <div class="chat-list" id="chatList" aria-live="polite"><p class="chat-empty">${t("chatStart")}</p></div>
  <form id="chatForm" class="chat-form"><textarea id="chatIn" rows="2" maxlength="2000" required placeholder="${t("chatPh")}" aria-label="${t("chatPh")}"></textarea><button class="btn" type="submit">${t("chatSend")}</button></form>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button type="button" class="btn sea sm" id="chatSharePh">${t("chatShare")}</button><small style="color:var(--muted)">${t("chatHint")}</small></div>`);
 $("#modal").dataset.id=cid||"";MSG.shareArm=false;setTimeout(()=>{const i=$("#chatIn");if(i)i.focus()},0)}
function currentChat(session,seq,cid){
 const m=$("#modal");return sessionCurrent(session)&&MSG.uid===session.uid&&MSG.chatSeq===seq&&!$("#scrim").hidden&&m.dataset.kind==="chat"&&(cid===undefined||m.dataset.id===cid);
}
async function openChat(cid){
 const session=sessionSnapshot(),c=MSG.convs.find(x=>x.id===cid&&(x.buyer_id===session.uid||x.seller_id===session.uid));
 if(!session.sb||!session.uid||MSG.uid!==session.uid||!c)return openInbox();
 MSG.pending=null;chatShell(c.item_title,otherName(c),cid);const seq=MSG.chatSeq;
 const r=await session.sb.from("messages").select("*").eq("conversation_id",cid).order("id",{ascending:true}).limit(500);
 if(!currentChat(session,seq,cid))return;
 if(!r.error)(r.data||[]).filter(m=>m.conversation_id===cid).forEach(addBubble);
 if(!r.error&&convUnread(c))session.sb.rpc("mark_read",{cid}).then(()=>{if(sessionCurrent(session))loadConvs()});
}
function findItem(kind,id){const L=kind==="p"?prods():kind==="r"?rents():kind==="n"?bizs():boats();return L.find(x=>x.id===id)}
async function startChat(kind,id){
 if(!LIVE.sb)return;if(!LIVE.uid||!profileOK()){setAfter({a:"chat",k:kind,id});return openAcct()}
 if(MSG.uid!==LIVE.uid){msgSync();if(MSG.uid!==LIVE.uid)return}
 const it=findItem(kind,id);if(!it||it.sample||it.mine||!it.sid)return;
 const key=kind+":"+it.rid,c=MSG.convs.find(x=>x.buyer_id===MSG.uid&&x.seller_id===it.sid&&x.item_key===key);
 if(c)return openChat(c.id);
 MSG.pending={key,seller:it.sid,title:sstr(kind==="p"?ptitle(it):it.title,120),sname:sstr(it.seller,60)};
 chatShell(MSG.pending.title,MSG.pending.sname||t("sellerLbl"),"")}
async function ensureConv(session=sessionSnapshot(),seq=MSG.chatSeq){
 if(!session.sb||!session.uid||!currentChat(session,seq))return null;
 const M=$("#modal");if(M.dataset.id)return MSG.convs.some(c=>c.id===M.dataset.id&&(c.buyer_id===session.uid||c.seller_id===session.uid))?M.dataset.id:null;
 const p=MSG.pending;if(!p)return null;
 let r=await session.sb.from("conversations").insert({item_key:p.key,item_title:p.title,buyer_id:session.uid,seller_id:p.seller,buyer_name:myName(),seller_name:p.sname}).select().single();
 if(!currentChat(session,seq,"")||MSG.pending!==p)return null;
 if(r.error)r=await session.sb.from("conversations").select("*").eq("buyer_id",session.uid).eq("seller_id",p.seller).eq("item_key",p.key).maybeSingle();
 if(!currentChat(session,seq,"")||MSG.pending!==p||r.error||!r.data||r.data.buyer_id!==session.uid||r.data.seller_id!==p.seller||r.data.item_key!==p.key)return null;
 MSG.convs=[r.data,...MSG.convs.filter(x=>x.id!==r.data.id)];M.dataset.id=r.data.id;MSG.pending=null;return r.data.id;
}
async function sendMsg(body,kind){
 body=String(body||"").trim().slice(0,2000);if(!body)return false;
 const session=sessionSnapshot(),seq=MSG.chatSeq;
 const cid=await ensureConv(session,seq);if(!currentChat(session,seq))return false;if(!cid){toast(t("chatErr"));return false}
 const r=await session.sb.from("messages").insert({conversation_id:cid,sender_id:session.uid,kind:kind||"text",body}).select().single();
 if(!sessionCurrent(session))return false;
 if(r.error){toast(/rate_limited/.test(r.error.message||"")?t("chatSlow"):t("chatErr"));return false}
 if(currentChat(session,seq,cid))addBubble(r.data);loadConvs();nfAnnounce(r.data);return true;
}
async function sendOffer(v){const M=$("#modal");if(M.dataset.kind!=="p")return;
 if(!LIVE.uid||!profileOK()){setAfter({a:"item",k:"p",id:M.dataset.id});return openAcct()}
 const id=M.dataset.id;await startChat("p",id);if(await sendMsg("$"+v.toLocaleString("en-US")+" USD","offer"))toast(t("offerSent")(v.toLocaleString("en-US")))}
document.addEventListener("click",async e=>{const el=e.target.closest("[data-msg],[data-conv],#chatBack,#chatSharePh");if(!el)return;
 if(el.dataset.msg){const [k,...rest]=el.dataset.msg.split("|");startChat(k,rest.join("|"));return}
 if(el.dataset.conv){openChat(el.dataset.conv);return}
 if(el.id==="chatBack"){openInbox();return}
 if(el.id==="chatSharePh"){const ph=sstr(LIVE.priv&&LIVE.priv.phone,30);if(!ph){toast(t("chatNeedPh"));return}
  if(!MSG.shareArm){MSG.shareArm=true;el.textContent=t("chatShareSure");el.classList.add("arm");return}
  MSG.shareArm=false;el.textContent=t("chatShare");el.classList.remove("arm");await sendMsg(ph,"phone")}});
document.addEventListener("submit",async e=>{if(e.target.id!=="chatForm")return;e.preventDefault();
 const i=$("#chatIn"),b=e.target.querySelector("button");b.disabled=true;if(await sendMsg(i.value,"text"))i.value="";b.disabled=false;i.focus()});
document.addEventListener("keydown",e=>{if(e.target&&e.target.id==="chatIn"&&e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();e.target.form.requestSubmit()}});

// ---- Notifications: phone/computer notifications (web push) + email notice for new messages ----
Object.assign(T.es,{mNotif:"Notificaciones",nfTitle:"Notificaciones",nfLead:"Te avisamos cuando alguien te escriba un mensaje privado, aunque tengas la app cerrada.",
 nfOn:"🔔 Activar notificaciones",nfOff:"Desactivar en este teléfono",nfTest:"Enviar una prueba",nfActive:"✅ Activadas en este teléfono.",
 nfIosT:"En iPhone primero instala la app",nfIos:"Apple solo permite notificaciones cuando The BuoyBoat está instalada en tu pantalla de inicio. Toca «📲 Instalar app», ábrela desde el ícono y vuelve aquí.",
 nfInstall:"📲 Cómo instalar la app",nfNo:"Este navegador no permite notificaciones. Usa Chrome en Android, o Safari en iPhone con la app instalada.",
 nfDenied:"Bloqueaste las notificaciones para este sitio. Para activarlas: abre los ajustes del navegador (o del teléfono) → Notificaciones → The BuoyBoat → Permitir. Luego vuelve aquí.",
 nfEmail:"Si no veo la notificación, avisarme también por email",nfEmailNote:"Solo un email por conversación cada 30 minutos.",
 nfReady:"¡Listo! Te avisaremos cuando te escriban.",nfErr:"No se pudo activar. Inténtalo de nuevo en un momento.",nfTestSent:"Prueba enviada. Debe llegar en unos segundos.",
 nfTestNone:"No llegó la prueba. Desactiva y activa otra vez.",nfOffDone:"Notificaciones desactivadas en este teléfono.",
 nfBarT:"¿Quieres saber cuando te escriban?",nfBarS:"Activa las notificaciones de mensajes.",nfBarGo:"Activar",nfLater:"Ahora no"});
Object.assign(T.en,{mNotif:"Notifications",nfTitle:"Notifications",nfLead:"We let you know when someone sends you a private message, even when the app is closed.",
 nfOn:"🔔 Turn on notifications",nfOff:"Turn off on this phone",nfTest:"Send a test",nfActive:"✅ On for this phone.",
 nfIosT:"On iPhone, install the app first",nfIos:"Apple only allows notifications when The BuoyBoat is installed on your home screen. Tap “📲 Install app”, open it from the icon and come back here.",
 nfInstall:"📲 How to install the app",nfNo:"This browser doesn't allow notifications. Use Chrome on Android, or Safari on iPhone with the app installed.",
 nfDenied:"You blocked notifications for this site. To turn them on: open your browser (or phone) settings → Notifications → The BuoyBoat → Allow. Then come back here.",
 nfEmail:"If I don't see the notification, also tell me by email",nfEmailNote:"At most one email per conversation every 30 minutes.",
 nfReady:"Done! We'll let you know when someone writes to you.",nfErr:"Could not turn them on. Please try again in a moment.",nfTestSent:"Test sent. It should arrive in a few seconds.",
 nfTestNone:"The test didn't arrive. Turn them off and on again.",nfOffDone:"Notifications turned off on this phone.",
 nfBarT:"Want to know when someone writes to you?",nfBarS:"Turn on message notifications.",nfBarGo:"Turn on",nfLater:"Not now"});
const NF={sub:null,email:true,uid:null,busy:false,key:null};
const nfIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const nfStandalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const nfSupported=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window&&(location.protocol==="https:"||location.hostname==="localhost");
const nfPerm=()=>("Notification" in window)?Notification.permission:"denied";
function nfKey(k){return Uint8Array.from(atob(k.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((k.length+3)%4)),c=>c.charCodeAt(0))}
const nfB64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
async function nfCall(body){const r=await LIVE.sb.functions.invoke("notify",{body});if(r.error)throw r.error;return r.data||{}}
async function nfReg(){if(!nfSupported())return null;try{return await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(()=>r(null),8000))])}catch(e){return null}}
async function nfSave(sub){const j=sub.toJSON(),k=j.keys||{};
 const r=await LIVE.sb.rpc("save_push",{p_endpoint:j.endpoint,p_p256dh:k.p256dh,p_auth:k.auth,p_lang:S.lang});if(r.error)throw r.error}
async function nfEnable(){if(NF.busy||!LIVE.sb||!LIVE.uid)return false;const session=sessionSnapshot();NF.busy=true;
 try{const perm=await Notification.requestPermission();if(!sessionCurrent(session))return false;if(perm!=="granted"){openNotif();return false}
  const reg=await nfReg();if(!sessionCurrent(session))return false;if(!reg)throw new Error("sw");
  let sub=await reg.pushManager.getSubscription();if(!sessionCurrent(session))return false;
  if(!sub){const key=NF.key||(await nfCall({action:"key"})).key;if(!sessionCurrent(session))return false;if(!key)throw new Error("key");
   sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:nfKey(key)})}
  if(!sessionCurrent(session))return false;await nfSave(sub);if(!sessionCurrent(session))return false;NF.sub=sub;toast("🔔 "+t("nfReady"));return true}
 catch(e){if(sessionCurrent(session)){console.warn("notifications",e);toast(t("nfErr"))}return false}
 finally{if(sessionCurrent(session)){NF.busy=false;$("#nfBar").hidden=true;if($("#modal").dataset.kind==="notif"&&!$("#scrim").hidden)openNotif()}}}
async function nfDisable(){const s=NF.sub;NF.sub=null;if(!s)return;
 try{await LIVE.sb.rpc("remove_push",{p_endpoint:s.endpoint})}catch(e){}try{await s.unsubscribe()}catch(e){}}
// Called on sign-in: make sure this device is saved for the person who is signed in now.
async function nfSync(){const session=sessionSnapshot(),uid=session.sb?session.uid:null;if(uid===NF.uid)return;NF.uid=uid;NF.sub=null;NF.email=true;if(!uid)return;
 LIVE.sb.from("notify_prefs").select("email_on").maybeSingle().then(r=>{if(sessionCurrent(session)&&NF.uid===uid&&r&&r.data)NF.email=r.data.email_on!==false}).catch(()=>{});
 LIVE.sb.rpc("save_notify_prefs",{p_email_on:null,p_lang:S.lang}).then(()=>{},()=>{});
 if(!nfSupported())return;
 if(nfPerm()==="granted"){const reg=await nfReg();const sub=reg&&await reg.pushManager.getSubscription().catch(()=>null);
  if(sub&&sessionCurrent(session)&&NF.uid===uid){try{await nfSave(sub);if(sessionCurrent(session)&&NF.uid===uid)NF.sub=sub}catch(e){/* Device must be re-enabled by its current account. */}}}
 else if(nfPerm()==="default")nfCall({action:"key"}).then(d=>{if(sessionCurrent(session)&&NF.uid===uid&&d.key)NF.key=d.key},()=>{});
 if(nfPerm()==="default"&&!(nfIOS&&!nfStandalone())){let x=0;try{x=+localStorage.getItem("bb-notif-x")||0}catch(e){}
  if(Date.now()-x>7*864e5)setTimeout(()=>{if(sessionCurrent(session)&&NF.uid===uid&&nfPerm()==="default"&&!NF.sub&&$("#pwaBar").hidden){nfPaintBar();$("#nfBar").hidden=false}},5000)}}
function openNotif(){if(!LIVE.sb){toast(t("liveOff"));return}if(!LIVE.uid||!profileOK())return openAcct();
 let body;
 if(nfIOS&&!nfStandalone())body=`<p style="margin:0"><b>${t("nfIosT")}</b></p><p style="margin:0">${t("nfIos")}</p><div><button class="btn" type="button" id="nfInstall">${t("nfInstall")}</button></div>`;
 else if(!nfSupported())body=`<p style="margin:0">${t("nfNo")}</p>`;
 else if(nfPerm()==="denied")body=`<p style="margin:0">${t("nfDenied")}</p>`;
 else if(NF.sub&&nfPerm()==="granted")body=`<p style="margin:0"><b>${t("nfActive")}</b></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sea" type="button" id="nfTest">${t("nfTest")}</button><button class="btn ghost" type="button" id="nfOffBtn">${t("nfOff")}</button></div>`;
 else body=`<div><button class="btn" type="button" id="nfOnBtn">${t("nfOn")}</button></div>`;
 showModal("notif",`<h3>🔔 ${t("nfTitle")}</h3><p style="margin:0;color:var(--muted)">${t("nfLead")}</p>${body}
  <label style="display:flex;gap:10px;align-items:flex-start;margin-top:6px"><input type="checkbox" id="nfEmail" ${NF.email?"checked":""} style="margin-top:4px"><span>${t("nfEmail")}<br><small style="color:var(--muted)">${t("nfEmailNote")}</small></span></label>`)}
function nfPaintBar(){$("#nfBarT").textContent=t("nfBarT");$("#nfBarS").textContent=t("nfBarS");$("#nfBarGo").textContent=t("nfBarGo");$("#nfBarX").setAttribute("aria-label",t("nfLater"))}
document.addEventListener("click",async e=>{const el=e.target.closest("#nfOnBtn,#nfOffBtn,#nfTest,#nfInstall,#nfBarGo,#nfBarX");if(!el)return;
 if(el.id==="nfOnBtn"||el.id==="nfBarGo"){el.disabled=true;await nfEnable();el.disabled=false;return}
 if(el.id==="nfBarX"){$("#nfBar").hidden=true;try{localStorage.setItem("bb-notif-x",String(Date.now()))}catch(e){}return}
 if(el.id==="nfOffBtn"){await nfDisable();toast(t("nfOffDone"));openNotif();return}
 if(el.id==="nfInstall"){$("#scrim").hidden=true;const b=$("#installBtn");if(b)b.click();return}
 if(el.id==="nfTest"){el.disabled=true;try{if(NF.sub)await nfSave(NF.sub);const r=await nfCall({action:"test"});toast(r.sent?t("nfTestSent"):t("nfTestNone"))}catch(err){toast(t("nfErr"))}el.disabled=false}});
document.addEventListener("change",e=>{if(e.target.id!=="nfEmail")return;NF.email=e.target.checked;
 LIVE.sb.rpc("save_notify_prefs",{p_email_on:NF.email,p_lang:S.lang}).then(()=>{},()=>{})});
// After a message is saved, ask the server to notify the other person (does nothing until the "notify" function exists).
function nfAnnounce(m){if(m&&m.id&&LIVE.sb)LIVE.sb.functions.invoke("notify",{body:{action:"message",id:m.id}}).catch(()=>{})}
// Tapping a notification opens that conversation.
const NFopen={cid:null};
try{const q=new URLSearchParams(location.search).get("chat");if(q&&/^[0-9a-f-]{36}$/i.test(q)){NFopen.cid=q;history.replaceState(null,"",location.pathname+location.hash)}}catch(e){}
function nfOpenPending(){const cid=NFopen.cid;if(!cid||!MSG.uid)return;if(MSG.convs.some(c=>c.id===cid)){NFopen.cid=null;openChat(cid)}}
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",e=>{const d=e.data||{};if(d.type==="open-chat"&&/^[0-9a-f-]{36}$/i.test(d.cid||"")){NFopen.cid=d.cid;nfOpenPending()}});
{const _lc=loadConvs;loadConvs=async function(){const session=sessionSnapshot();if(!await _lc()||!sessionCurrent(session))return false;nfOpenPending();try{if(navigator.setAppBadge){const n=unreadN();n?navigator.setAppBadge(n):navigator.clearAppBadge()}}catch(e){}}}
{const _ms=msgSync;msgSync=function(){_ms();nfSync()}}
new MutationObserver(()=>{if($("#nfBar")&&!$("#nfBar").hidden)nfPaintBar()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

// ---- Launch: everything free (FREE_LAUNCH). Overrides the plan texts; the paid plans stay in the code, ready to turn back on.
if(FREE_LAUNCH){
 Object.assign(T.es,{navPlans:"🎉 Publica gratis",mPlans:"Mi plan: Publicar gratis 🎉",freePlanName:"Gratis · Lanzamiento",seePlans:"Ver la oferta",
  launchTag:"🎉 Lanzamiento",launchTxt:"¡GRATIS! Publica barcos, productos, alquileres y tu negocio sin pagar nada, por tiempo limitado.",
  plansTitle:"Oferta de lanzamiento",plansLead:"",plansNote:"",
  lockBoat:"Llegaste al máximo de 50 barcos por cuenta. Escríbenos si necesitas publicar más.",lockProd:"Llegaste al máximo de 200 productos por cuenta. Escríbenos si necesitas publicar más.",
  shopSub:"Compra y vende repuestos, motores, electrónica, accesorios, seguridad, filtros, pinturas y productos de limpieza, nuevos, usados o surplus. Muchos vendedores hacen envíos.",
  fpRibbon:"Oferta de lanzamiento",fpH:"Publicar en The BuoyBoat es <em>gratis</em>, sin comisiones",
  fpSub:"Estamos estrenando y queremos que seas de los primeros. La plataforma es gratis para todo lo que publiques: barcos, productos, alquileres y tu negocio. No cobramos comisión por tus ventas. Los precios de cada anuncio los pone el vendedor.",
  fpT:[["⛵","Barcos en venta","Lanchas, yates, veleros y botes de pesca, con hasta 10 fotos.","boat"],["🛒","Tienda Marina","Repuestos, motores, electrónica y accesorios, nuevos o usados.","prod"],["🚤","Alquiler y paseos","Ofrece paseos, charters y alquiler de botes por hora o por día.","rentas"],["🏪","Tu negocio","Restaurantes, marinas, mecánicos, tiendas y servicios náuticos.","negocios"]],
  fpZero:"$0 / mes",fpGo:"Publicar gratis →",fpCta:"Publica tu barco gratis",fpCta2:"Publica tu negocio",
  fpChecks:["Sin tarjeta de crédito","Sin pagos ni comisiones","Mensajes privados con compradores","En español e inglés"],
  fpFine:"Oferta de lanzamiento por tiempo limitado. Si algún día cambian las condiciones, te avisaremos con anticipación y lo que ya publicaste no se borrará."});
 Object.assign(T.en,{navPlans:"🎉 List free",mPlans:"My plan: List free 🎉",freePlanName:"Free · Launch",seePlans:"See the offer",
  launchTag:"🎉 Launch",launchTxt:"FREE! List boats, products, rentals and your business at no cost, for a limited time.",
  plansTitle:"Launch offer",plansLead:"",plansNote:"",
  lockBoat:"You reached the maximum of 50 boats per account. Contact us if you need to list more.",lockProd:"You reached the maximum of 200 products per account. Contact us if you need to list more.",
  shopSub:"Buy and sell parts, engines, electronics, accessories, safety gear, filters, paint and cleaning products, new, used or surplus. Many sellers ship.",
  fpRibbon:"Launch offer",fpH:"Listing on The BuoyBoat is <em>free</em>, with no commissions",
  fpSub:"We just launched and we want you to be one of the first. The platform is free for everything you list or post: boats, products, rentals and your business. We take no commission on your sales. Each listing's price is set by the seller.",
  fpT:[["⛵","Boats for sale","Powerboats, yachts, sailboats and fishing boats, with up to 10 photos.","boat"],["🛒","Marine Store","Parts, engines, electronics and accessories, new or used.","prod"],["🚤","Rentals & trips","Offer trips, charters and boat rentals by the hour or by the day.","rentas"],["🏪","Your business","Restaurants, marinas, mechanics, shops and marine services.","negocios"]],
  fpZero:"$0 / mo",fpGo:"List for free →",fpCta:"List your boat free",fpCta2:"Post your business",
  fpChecks:["No credit card","No fees or commissions","Private messages with buyers","In English and Spanish"],
  fpFine:"Launch offer for a limited time. If terms ever change, we will tell you in advance and nothing you already posted will be deleted."});
 $("#planes").classList.add("free-launch");
 document.addEventListener("click",e=>{const b=e.target.closest("[data-fp]");if(!b)return;const k=b.dataset.fp;
  if(k==="boat"&&$("#sellBoatBtn"))$("#sellBoatBtn").click();else if(k==="prod"&&$("#sellProdBtn"))$("#sellProdBtn").click();else go(k==="boat"||k==="prod"?"vender":k)});
}
// ---- PayPal "Buy" button (see PAYPAL near the top). The PayPal script loads only when a payable product is opened.
Object.assign(T.es,{ppBadge:"Compra segura con PayPal",ppBuy:"Compra ahora con PayPal o tarjeta",ppNote:"Pago seguro procesado por PayPal. Te enviaremos la confirmación y el número de rastreo por correo.",ppThanks:"¡Gracias por tu compra! Te escribiremos por correo con los detalles del envío.",ppErr:"No se pudo completar el pago. Inténtalo de nuevo o escríbenos.",ppLoadErr:"No se pudo cargar PayPal. Revisa tu conexión."});
Object.assign(T.en,{ppBadge:"Secure checkout with PayPal",ppBuy:"Buy now with PayPal or card",ppNote:"Secure payment processed by PayPal. We will email your confirmation and tracking number.",ppThanks:"Thank you for your purchase! We will email you the shipping details.",ppErr:"The payment could not be completed. Please try again or contact us.",ppLoadErr:"PayPal could not load. Check your connection."});
let ppJS=null;
function ppLoad(){if(window.paypal)return Promise.resolve(window.paypal);if(ppJS)return ppJS;
 ppJS=new Promise((ok,no)=>{const sc=document.createElement("script");sc.src="https://www.paypal.com/sdk/js?client-id="+encodeURIComponent(PAYPAL.clientId)+"&currency=USD&intent=capture";
  sc.onload=()=>window.paypal?ok(window.paypal):no();sc.onerror=()=>{ppJS=null;no()};document.head.appendChild(sc)});return ppJS}
function ppRender(p){const box=$("#ppBtns");if(!box)return;
 ppLoad().then(pp=>{if(!document.body.contains(box))return;
  pp.Buttons({style:{layout:"vertical",shape:"rect",label:"buynow"},
   createOrder:(d,a)=>a.order.create({intent:"CAPTURE",purchase_units:[{description:sstr(ptitle(p),120),custom_id:sstr(p.id,120),amount:{currency_code:"USD",value:Number(p.price).toFixed(2)}}]}),
   onApprove:(d,a)=>a.order.capture().then(()=>{$("#scrim").hidden=true;toast(t("ppThanks"))}).catch(()=>toast(t("ppErr"))),
   onError:()=>toast(t("ppErr"))}).render(box).catch(()=>{})
 }).catch(()=>{box.textContent=t("ppLoadErr")})}
// ---- Store only (SHOP_ONLY): texts for the launch strip and the browser tab while boats are hidden.
if(SHOP_ONLY){
 const MMP='<span class="mmB">MORE MARINE</span> <span class="mmO">PRODUCTS ›</span>';
 Object.assign(T.es,{sellClose:"✕ Cerrar",navShop:MMP});Object.assign(T.en,{sellClose:"✕ Close",navShop:MMP});
 Object.assign(T.es,{annTxt:"Repuestos marinos y equipo para tu bote, con envío a todo USA",dsHeroH:"Todo lo que tu bote necesita",dsHeroBtn:"Ver productos marinos",dsMailH:"Únete a nuestra lista de correo",dsMailP:"Ofertas exclusivas y acceso anticipado a productos nuevos.",dsMailBtn:"Suscribirme"});
 Object.assign(T.en,{annTxt:"Marine parts &amp; boat gear — shipped across the USA",dsHeroH:"Everything Your Boat Needs",dsHeroBtn:"Shop Marine Gear",dsMailH:"Join our email list",dsMailP:"Get exclusive deals and early access to new products.",dsMailBtn:"Subscribe"});
 Object.assign(T.es,{launchTxt:"¡GRATIS! Publica tus repuestos, motores, electrónica y accesorios marinos sin pagar nada, por tiempo limitado.",shopTitleDoc:"The BuoyBoat · Tienda Marina: repuestos, motores y accesorios"});
 Object.assign(T.en,{launchTxt:"FREE! List your marine parts, engines, electronics and accessories at no cost, for a limited time.",shopTitleDoc:"The BuoyBoat · Marine Store: parts, engines and accessories"});
}
// TBB-05: no simulated listing may be mistaken for a successful live publication.
Object.assign(T.en,{publishUnavailable:"Publishing is unavailable until the live catalog is connected.",localSaved:"Saved only in this local preview. Not published online."});
Object.assign(T.es,{publishUnavailable:"No se puede publicar hasta conectar el catálogo en vivo.",localSaved:"Guardado solo en esta vista local. No se publicó en internet."});
// TBB-04: Florida store copy and accessible catalog controls.
Object.assign(T.en,{
 shopSearchLabel:"Search products",shopCategories:"Product categories",shopFilters:"Product filters",
 shopShowFilters:"Filters",shopHideFilters:"Hide filters",shopViewDetails:"View details",
 shopMeta:"Find marine parts, engines, electronics, boat accessories and surplus. Browse in English or Spanish and check delivery options.",
 shopLoading:"Connecting to the live catalog…",shopSlow:"The live catalog is taking longer than expected. Displayed listings may not be current.",
 shopOffline:"Live catalog unavailable. Displayed listings may be local or out of date.",
 shopAvailable:n=>n+" available listing"+(n===1?"":"s"),shopUnverified:n=>n+" displayed listing"+(n===1?"":"s"),
 shopExampleCount:n=>n+" sold example"+(n===1?"":"s")
});
Object.assign(T.es,{
 shopSearchLabel:"Buscar productos",shopCategories:"Categorías de productos",shopFilters:"Filtros de productos",
 shopShowFilters:"Filtros",shopHideFilters:"Ocultar filtros",shopViewDetails:"Ver detalles",
 shopMeta:"Encuentra repuestos, motores, electrónica, accesorios y excedentes náuticos. Navega en español o inglés y consulta las opciones de entrega.",
 shopLoading:"Conectando con el catálogo en vivo…",shopSlow:"El catálogo tarda en cargar. Los anuncios mostrados podrían no estar actualizados.",
 shopOffline:"Catálogo en vivo no disponible. Los anuncios mostrados podrían ser locales o no estar actualizados.",
 shopAvailable:n=>n+" anuncio"+(n===1?" disponible":"s disponibles"),shopUnverified:n=>n+" anuncio"+(n===1?" mostrado":"s mostrados"),
 shopExampleCount:n=>n+" ejemplo"+(n===1?" vendido":"s vendidos")
});
if(SHOP_ONLY&&MARKET==="mia"){
 Object.assign(TUS.en,{annTxt:"Marine parts &amp; gear · South Florida marketplace",dsHeroH:"Everything your boat needs",dsHeroBtn:"Browse marine gear",
 shopTitle:"Marine parts &amp; accessories in South Florida",shopTitleDoc:"The BuoyBoat · Marine parts & accessories in South Florida",
 shopSub:"Find new, used and surplus marine gear. Check each listing for pickup, delivery or shipping.",
 shopPh:"Search by part number, brand or product",shopMeta:"Find marine parts, engines, electronics, boat accessories and surplus in South Florida. Browse in English or Spanish and check each listing for delivery options."});
 Object.assign(TUS.es,{annTxt:"Repuestos y equipo marino · Sur de Florida",dsHeroH:"Todo lo que tu bote necesita",dsHeroBtn:"Ver productos marinos",
 shopTitle:"Repuestos y accesorios marinos en el Sur de Florida",shopTitleDoc:"The BuoyBoat · Repuestos y accesorios marinos en el Sur de Florida",
 shopSub:"Encuentra equipo marino nuevo, usado y excedentes. Consulta cada anuncio para ver opciones de recogida, entrega o envío.",
 shopPh:"Busca por número de pieza, marca o producto",shopMeta:"Encuentra repuestos, motores, electrónica, accesorios y excedentes náuticos en el Sur de Florida. Navega en español o inglés y consulta las opciones de entrega."});
}
function renderFreePromo(){
 $("#plans").style.display="block";
 $("#plans").innerHTML=`<div class="fp"><span class="ribbon">${t("fpRibbon")}</span><h3>${t("fpH")}</h3><p class="sub">${t("fpSub")}</p>
  <div class="tiles">${t("fpT").map(([ic,h,d,k])=>`<button type="button" class="tile" data-fp="${k}"><span class="ic" aria-hidden="true">${ic}</span><b>${h}</b><span>${d}</span><span class="zero">${t("fpZero")}</span><span class="go">${t("fpGo")}</span></button>`).join("")}</div>
  <div class="row"><button type="button" class="btn" data-fp="boat">${t("fpCta")}</button><button type="button" class="btn ghost" data-fp="negocios">${t("fpCta2")}</button></div>
  <ul class="checks" style="margin-top:18px">${t("fpChecks").map(c=>`<li>${c}</li>`).join("")}</ul>
  <p class="fine">${t("fpFine")}</p></div>`;
}
render();
initLive();

// Windy wave map: free official embed, loaded only when the section scrolls near the screen.
(()=>{const box=$("#wvBox");if(!box)return;
 const W=MARKET==="mia"?{lat:25.55,lon:-80.1,z:7}:{lat:11.37,lon:-69.02,z:7};
 const q=`lat=${W.lat}&lon=${W.lon}&zoom=${W.z}`;
 $("#wvLink").href=`https://www.windy.com/-Waves-waves?waves,${W.lat},${W.lon},${W.z}`;
 const load=()=>{if(box.dataset.on)return;box.dataset.on=1;const f=document.createElement("iframe");
  f.src=`https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=default&metricTemp=default&metricWind=kt&${q}&overlay=waves&product=ecmwf&level=surface&detail=&message=true&marker=&calendar=now&pressure=&menu=&forecast=12&detailLat=${W.lat}&detailLon=${W.lon}`;
  f.title="Windy wave forecast";f.loading="lazy";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";box.appendChild(f)};
 if("IntersectionObserver" in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();load()}},{rootMargin:"300px"});io.observe(box)}else load()})();
