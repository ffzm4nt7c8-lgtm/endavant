const WORKER = "https://endavant-relay.bdywtry5wm.workers.dev";

const S = {
"Barcelona-Sants":[2.140,41.379],"Passeig de Gràcia":[2.165,41.392],"Plaça de Catalunya":[2.170,41.387],"Arc de Triomf":[2.181,41.391],"El Clot-Aragó":[2.187,41.408],"Sant Andreu Comtal":[2.190,41.436],"Plaça d'Espanya":[2.149,41.375],
"Bellvitge":[2.110,41.355],"El Prat de Llobregat":[2.092,41.327],"Aeroport T2":[2.072,41.304],"Castelldefels":[1.977,41.278],"Sitges":[1.808,41.237],"Vilanova i la Geltrú":[1.725,41.220],"Sant Vicenç de Calders":[1.530,41.187],
"Granollers Centre":[2.289,41.598],"Badalona":[2.247,41.447],"Mataró":[2.444,41.538],"Calella":[2.657,41.613],"Blanes":[2.790,41.677],"Maçanet-Massanes":[2.730,41.770],"Sant Celoni":[2.494,41.689],
"Girona":[2.817,41.979],"Figueres":[2.950,42.268],"Portbou":[3.158,42.426],
"Granollers-Canovelles":[2.276,41.613],"La Garriga":[2.284,41.681],"Vic":[2.250,41.928],"Ripoll":[2.190,42.200],"Ribes de Freser":[2.169,42.305],"Puigcerdà":[1.928,42.432],
"Vilafranca del Penedès":[1.698,41.346],"Martorell":[1.930,41.476],"Molins de Rei":[2.016,41.413],"Montcada i Reixac":[2.187,41.484],"Sabadell Centre":[2.110,41.546],"Terrassa":[2.013,41.561],"Manresa":[1.828,41.722],
"Valls":[1.250,41.287],"Montblanc":[1.162,41.374],"Lleida Pirineus":[0.626,41.621],"Tarragona":[1.252,41.111],"Reus":[1.107,41.150],"Cambrils":[1.060,41.070],"L'Hospitalet de l'Infant":[0.924,40.993],"L'Aldea-Amposta":[0.610,40.748],"Tortosa":[0.521,40.811],
"Móra la Nova":[0.653,41.104],"Riba-roja d'Ebre":[0.486,41.250],"Cervera":[1.271,41.667],"Tàrrega":[1.140,41.648],
"Sant Cugat":[2.081,41.473],"Terrassa Nacions Unides":[2.030,41.572],"Sabadell Parc del Nord":[2.106,41.561],"Martorell Enllaç":[1.935,41.480],"Monistrol de Montserrat":[1.842,41.612],"Montserrat":[1.837,41.593],"Manresa Baixador":[1.826,41.728],"Igualada":[1.617,41.580],
"Balaguer":[0.811,41.789],"Tremp":[0.896,42.167],"La Pobla de Segur":[0.968,42.247],"Núria":[2.153,42.397]
};
const MS = {};        // metro stations: "m<grup>" -> {name, ll, codes:Set}
const alias = {};     // metro key merged into a rail station name
const metroCodes = {};// rail station name -> Set of metro codes (when merged)
const BUS = {};       // bus lines by code -> {id,n,c,light,code}
const BUS_BY_NAME = {};
const BSTOP = {};     // bus stops by code -> {name, ll}
const MBS = {};       // Manresa urban bus stops: "mb<id>" -> {name, ll}
const OP={rod:"Rodalies de Catalunya",fgc:"FGC",tmb:"Metro de Barcelona (TMB)",bus:"Bus (TMB)",mbus:"Bus urbà de Manresa"};
const L_=[
{id:"R1",op:"rod",c:"#8ec5e6",n:"Molins de Rei – Maçanet-Massanes",s:["Molins de Rei","Barcelona-Sants","Plaça de Catalunya","Arc de Triomf","Badalona","Mataró","Calella","Blanes","Maçanet-Massanes"]},
{id:"R2",op:"rod",c:"#9fcf8f",n:"Sant Vicenç de Calders – Granollers",s:["Sant Vicenç de Calders","Vilanova i la Geltrú","Sitges","Castelldefels","Bellvitge","Barcelona-Sants","Passeig de Gràcia","El Clot-Aragó","Granollers Centre"]},
{id:"R2N",op:"rod",c:"#8fd0c4",n:"Aeroport – Barcelona",alias:["R2N","R2 Nord","R2Nord"],s:["Aeroport T2","El Prat de Llobregat","Bellvitge","Barcelona-Sants"]},
{id:"R3",op:"rod",c:"#e8a08f",n:"Barcelona – Vic – Puigcerdà",s:["Plaça de Catalunya","Arc de Triomf","Sant Andreu Comtal","Montcada i Reixac","Granollers-Canovelles","La Garriga","Vic","Ripoll","Ribes de Freser","Puigcerdà"]},
{id:"R4",op:"rod",c:"#f0d27a",n:"Sant Vicenç de Calders – Manresa",s:["Sant Vicenç de Calders","Vilafranca del Penedès","Martorell","Molins de Rei","Barcelona-Sants","Plaça de Catalunya","Sant Andreu Comtal","Montcada i Reixac","Sabadell Centre","Terrassa","Manresa"]},
{id:"R11",op:"rod",c:"#a3aee0",n:"Barcelona – Girona – Portbou",s:["Barcelona-Sants","Passeig de Gràcia","El Clot-Aragó","Granollers Centre","Sant Celoni","Maçanet-Massanes","Girona","Figueres","Portbou"]},
{id:"R12",op:"rod",c:"#d6bc94",n:"Manresa – Cervera – Lleida",alias:["R12"],nameRe:"R12([^0-9]|$)|Manresa.*Lleida|Lleida.*Manresa",s:["Manresa","Cervera","Tàrrega","Lleida Pirineus"]},
{id:"R13",op:"rod",c:"#eba5c8",n:"Barcelona – Valls – Lleida",s:["Sant Vicenç de Calders","Valls","Montblanc","Lleida Pirineus"]},
{id:"R14",op:"rod",c:"#c3a6dc",n:"Barcelona – Tarragona – Reus – Lleida",s:["Sant Vicenç de Calders","Tarragona","Reus","Montblanc","Lleida Pirineus"]},
{id:"R15",op:"rod",c:"#b39478",n:"Barcelona – Reus – Riba-roja",s:["Reus","Móra la Nova","Riba-roja d'Ebre"]},
{id:"R16",op:"rod",c:"#c98a9e",n:"Barcelona – Tarragona – Tortosa",s:["Sant Vicenç de Calders","Tarragona","Cambrils","L'Hospitalet de l'Infant","L'Aldea-Amposta","Tortosa"]},
{id:"S1",op:"fgc",c:"#f2b88a",n:"Barcelona – Terrassa",s:["Plaça de Catalunya","Sant Cugat","Terrassa Nacions Unides"]},
{id:"S2",op:"fgc",c:"#cbdb8a",n:"Barcelona – Sabadell",s:["Plaça de Catalunya","Sant Cugat","Sabadell Parc del Nord"]},
{id:"R5",op:"fgc",c:"#94a9c4",n:"Barcelona – Manresa",s:["Plaça d'Espanya","Martorell Enllaç","Monistrol de Montserrat","Manresa Baixador"]},
{id:"R6",op:"fgc",c:"#b8afa4",n:"Barcelona – Igualada",s:["Martorell Enllaç","Igualada"]},
{id:"RL2",op:"fgc",c:"#86b8a3",n:"Lleida – La Pobla de Segur",s:["Lleida Pirineus","Balaguer","Tremp","La Pobla de Segur"]},
{id:"MON",op:"fgc",c:"#a8a39b",n:"Cremallera de Montserrat",alias:["MON"],nameRe:"Cremallera de Montserrat",s:["Monistrol de Montserrat","Montserrat"]},
{id:"NUR",op:"fgc",c:"#a8a39b",n:"Cremallera de Núria",alias:["NUR"],nameRe:"Cremallera de N(ú|u)ria",s:["Ribes de Freser","Núria"]},
];
const lineById={}, linesAt={}, stationMarkers={};
const MAJOR=new Set(["Barcelona-Sants","Plaça de Catalunya","Girona","Lleida Pirineus","Tarragona","Reus","Manresa","Vic","Figueres","Tortosa","Granollers Centre","Puigcerdà","Sant Vicenç de Calders","Mataró"]);
const isMobile=()=>innerWidth<=700;
const res=k=>alias[k]||k;
const nm=k=>MS[k]?MS[k].name:MBS[k]?MBS[k].name:k;
const llOf=k=>MS[k]?MS[k].ll:MBS[k]?MBS[k].ll:[S[k][1],S[k][0]];
const codesOf=k=>MS[k]?MS[k].codes:metroCodes[k];
const escH=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R_=Math.PI/180;
const dist=(a,b)=>{a=Array.isArray(a)?a:[a.lat,a.lng];b=Array.isArray(b)?b:[b.lat,b.lng];
  const dLa=(b[0]-a[0])*R_,dLo=(b[1]-a[1])*R_,h=Math.sin(dLa/2)**2+Math.cos(a[0]*R_)*Math.cos(b[0]*R_)*Math.sin(dLo/2)**2;
  return 12742000*Math.asin(Math.sqrt(h));};

// ---------- LOADING ----------
let pending=0;
const busy=d=>{pending=Math.max(0,pending+d);document.body.classList.toggle("loading",pending>0);};

// ---------- FULL SCREEN ----------
const checkFS=()=>document.documentElement.classList.toggle("fs",
  !!document.fullscreenElement||(Math.abs(outerHeight-screen.height)<2&&Math.abs(outerWidth-screen.width)<2));
addEventListener("resize",checkFS);document.addEventListener("fullscreenchange",checkFS);checkFS();

// ---------- THEME ----------
const darkMQ=matchMedia("(prefers-color-scheme: dark)");
let isSat=true;
const casingColor=()=>isSat?"#111":(darkMQ.matches?"#1b1d1f":"#fff");
// stops take their line's colour; interchanges stay neutral (white, ink ring)
const stopStyle=k=>{
  const ids=(k&&linesAt[k])||[], dk=darkMQ.matches;
  if(ids.length===1&&lineById[ids[0]])return {color:casingColor(),fillColor:lineById[ids[0]].c};
  return dk?{color:"#0e1011",fillColor:"#f0f1ef"}:{color:"#16191b",fillColor:"#fff"};
};
// trains: glass-white body with a ring in the line colour
const trainStyle=line=>({color:lineColor(line),weight:2.5,fillColor:"#fff",fillOpacity:.88,radius:6});
const ll2=p=>[p[1],p[0]];

// ---------- tiny geometry helpers (keep the old call sites working) ----------
class Bnds{
  constructor(arr=[]){this.s=90;this.w=180;this.n=-90;this.e=-180;arr.forEach(p=>this.extend(p));}
  extend(p){if(p instanceof Bnds){if(p.isValid()){this.extend([p.s,p.w]);this.extend([p.n,p.e]);}return this;}
    const [la,lo]=Array.isArray(p)?p:[p.lat,p.lng];this.s=Math.min(this.s,la);this.n=Math.max(this.n,la);this.w=Math.min(this.w,lo);this.e=Math.max(this.e,lo);return this;}
  isValid(){return this.s<=this.n;}
  pad(r){const dy=(this.n-this.s)*r,dx=(this.e-this.w)*r;const b=new Bnds();b.s=this.s-dy;b.n=this.n+dy;b.w=this.w-dx;b.e=this.e+dx;return b;}
  ml(){return [[this.w,this.s],[this.e,this.n]];}
}
const L={
  latLng:(la,lo)=>({lat:la,lng:lo,toBounds:m=>{const dy=m/2/111320,dx=dy/Math.cos(la*R_);return new Bnds([[la-dy,lo-dx],[la+dy,lo+dx]]);}}),
  latLngBounds:a=>new Bnds(a),
  layerGroup:()=>({addTo(){return this;},clearLayers(){clearTemp();}}),
};

// ---------- MAP (MapLibre GL, vector) ----------
const CAT_BOUNDS=[[0.15,40.5],[3.35,42.9]];
const map=new maplibregl.Map({container:"map",style:"https://tiles.openfreemap.org/styles/positron",
  bounds:CAT_BOUNDS,fitBoundsOptions:{padding:30},minZoom:6.5,maxZoom:18.5,
  maxBounds:[[-0.6,39.8],[4.2,43.5]],attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,fadeDuration:150});
map.touchZoomRotate.disableRotation();
let READY=false;
const ESRI_SAT="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

// quiet palette, tuned to the glass UI
const PAL={
  light:{bg:"#e4e4e2",land:"#e9e9e6",green:"#dfe3db",water:"#cdd5d8",road:"#f6f6f4",road2:"#d9d9d5",bld:"#dcdcd8",bnd:"#b9bec0",txt:"#6f777a",halo:"#e9e9e6"},
  dark:{bg:"#1b1d1f",land:"#1f2224",green:"#1f2523",water:"#13181b",road:"#2c3033",road2:"#25292b",bld:"#24282a",bnd:"#3d4346",txt:"#8a9295",halo:"#1b1d1f"},
  sat:{txt:"#f0f1ef",halo:"rgba(0,0,0,.65)"}
};
function setP(id,k,v){try{map.setPaintProperty(id,k,v);}catch(e){}}
function styleBase(){
  if(!READY)return;
  const dk=darkMQ.matches,P=PAL[dk?"dark":"light"],T=isSat?PAL.sat:P;
  map.getStyle().layers.forEach(l=>{
    const id=l.id;if(id.startsWith("e-"))return;
    if(l.type==="background")setP(id,"background-color",P.bg);
    else if(l.type==="fill"){
      setP(id,"fill-color",/water|ocean|lake|river/.test(id)?P.water:/park|wood|forest|grass|green|landcover|landuse/.test(id)?P.green:/building/.test(id)?P.bld:P.land);
      setP(id,"fill-outline-color","rgba(0,0,0,0)");}
    else if(l.type==="line"){
      if(/water|river|stream|canal/.test(id))setP(id,"line-color",P.water);
      else if(/boundary|admin/.test(id))setP(id,"line-color",P.bnd);
      else if(/rail/.test(id))setP(id,"line-opacity",0); // our lines are the rail
      else setP(id,"line-color",/minor|service|track|path/.test(id)?P.road2:P.road);
    }
    else if(l.type==="symbol"){setP(id,"text-color",T.txt);setP(id,"text-halo-color",T.halo);setP(id,"text-halo-width",1.2);setP(id,"icon-opacity",isSat?0:.6);}
  });
  setP("e-sat","raster-opacity",isSat?1:0);
  const cas=casingColor();["e-l-case","e-mb-case","e-mbh-case","e-tmp-case"].forEach(id=>setP(id,"line-color",cas));
  setP("e-walk","line-color",isSat||dk?"#f0f1ef":"#16191b");
}
function refreshBase(){styleBase();restyleStops();}
darkMQ.addEventListener("change",refreshBase);
function setBase(s){isSat=s;positionThumb();refreshBase();}

// ---------- sources & layers ----------
const W=w=>["interpolate",["linear"],["zoom"],7,["*",w,.55],11,w,16,["*",w,1.7]];
const DIMX=(on,off)=>["case",["boolean",["feature-state","dim"],false],off,on];
function firstSymbol(){const l=map.getStyle().layers.find(x=>x.type==="symbol");return l&&l.id;}
function addLayers(){
  const src=(id,o={})=>map.addSource(id,{type:"geojson",data:{type:"FeatureCollection",features:[]},...o});
  map.addSource("sat",{type:"raster",tiles:[ESRI_SAT],tileSize:256,maxzoom:19});
  map.addLayer({id:"e-sat",type:"raster",source:"sat",paint:{"raster-opacity":isSat?1:0,"raster-opacity-transition":{duration:400},"raster-fade-duration":150}},firstSymbol());
  src("lines",{promoteId:"id"});src("stops",{promoteId:"k"});src("trains",{promoteId:"id"});src("tmpl");src("tmps");
  const lineL=(id,filter,cw,minzoom)=>{
    map.addLayer({id:id+"-case",type:"line",source:"lines",filter,minzoom:minzoom||0,layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":casingColor(),"line-width":W(["get",cw]),"line-opacity":DIMX(.9,.11)}});
    map.addLayer({id,type:"line",source:"lines",filter,minzoom:minzoom||0,layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":["get","c"],"line-width":W(["get","w"]),"line-opacity":DIMX(1,.22)}});
  };
  lineL("e-l",["!=",["get","op"],"mbus"],"cw");
  lineL("e-mb",["==",["get","op"],"mbus"],"cw",MB_LINE_Z);
  lineL("e-mbh",["in",["get","id"],["literal",[]]],"cw");
  map.addLayer({id:"e-tmp-case",type:"line",source:"tmpl",layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":casingColor(),"line-width":W(7)}});
  map.addLayer({id:"e-tmp",type:"line",source:"tmpl",filter:["!=",["get","k"],"walk"],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":["get","c"],"line-width":W(4)}});
  map.addLayer({id:"e-walk",type:"line",source:"tmpl",filter:["==",["get","k"],"walk"],layout:{"line-cap":"round"},paint:{"line-color":isSat?"#fff":"#16191b","line-width":3,"line-dasharray":[0.1,2]}});
  const stopL=(id,filter,minzoom)=>map.addLayer({id,type:"circle",source:"stops",filter,minzoom,paint:{
    "circle-radius":["interpolate",["linear"],["zoom"],9,["*",["get","r"],.8],14,["get","r"],17,["*",["get","r"],1.5]],
    "circle-color":["get","fill"],"circle-stroke-color":["get","ring"],
    "circle-stroke-width":["case",["boolean",["feature-state","sel"],false],3,["get","sw"]],
    "circle-opacity":DIMX(1,.22),"circle-stroke-opacity":DIMX(1,.22)}});
  stopL("e-s-rail",["==",["get","kind"],"rail"],STOP_Z);
  stopL("e-s-metro",["==",["get","kind"],"metro"],METRO_Z);
  stopL("e-s-mb",["==",["get","kind"],"mb"],MB_Z);
  stopL("e-s-hl",["in",["get","k"],["literal",[]]],0);
  map.addLayer({id:"e-tmp-s",type:"circle",source:"tmps",paint:{"circle-radius":["coalesce",["get","r"],3.5],"circle-color":["get","c"],"circle-stroke-color":casingColor(),"circle-stroke-width":["coalesce",["get","sw"],1.5]}});
  map.addLayer({id:"e-trains",type:"circle",source:"trains",paint:{"circle-radius":["interpolate",["linear"],["zoom"],8,4,14,6.5],"circle-color":"#fff",
    "circle-stroke-color":["get","c"],"circle-stroke-width":2.5,"circle-opacity":["case",["get","dim"],.2,.9],"circle-stroke-opacity":["case",["get","dim"],.25,1]}});
}
const setData=(id,features)=>{const s=map.getSource(id);if(s)s.setData({type:"FeatureCollection",features});};
let rafL=0,rafS=0;
const queueLines=()=>{if(!rafL)rafL=requestAnimationFrame(()=>{rafL=0;if(READY)setData("lines",lineFeatures());if(hlIds)applyHL();});};
const queueStops=()=>{if(!rafS)rafS=requestAnimationFrame(()=>{rafS=0;if(READY)setData("stops",stopFeatures());if(hlIds)applyHL();});};
let marks=[];
function clearTemp(){marks.forEach(m=>m.remove());marks=[];if(READY){setData("tmpl",[]);setData("tmps",[]);}}
// small animated pins for route start, changes and destination
function pin(ll,cls,c,delay){
  const el=document.createElement("div"),dot=document.createElement("div");el.appendChild(dot);
  dot.className="pin "+cls;dot.style.setProperty("--c",c||"#16191b");dot.style.animationDelay=(delay||0)+"ms";
  const m=new maplibregl.Marker({element:el}).setLngLat(ll2(ll)).addTo(map);marks.push(m);return m;
}

// ---------- tooltip ----------
const tip=new maplibregl.Popup({closeButton:false,closeOnClick:false,className:"tipPop",offset:12,maxWidth:"320px"});
const INTERACTIVE=["e-trains","e-s-hl","e-s-mb","e-s-metro","e-s-rail","e-l","e-mb","e-mbh"];
function hover(layer,text,enter,leave){
  map.on("mousemove",layer,e=>{const f=e.features[0];map.getCanvas().style.cursor="pointer";tip.setLngLat(e.lngLat).setHTML(escH(text(f.properties))).addTo(map);enter&&enter(f.properties);});
  map.on("mouseleave",layer,()=>{map.getCanvas().style.cursor="";tip.remove();leave&&leave();});
}
function wireEvents(){
  ["e-l","e-mb","e-mbh"].forEach(id=>hover(id,p=>p.id+" · "+p.n,p=>!openState&&hlIds?.[0]!==p.id&&highlight([p.id]),()=>!openState&&highlight(null)));
  ["e-s-rail","e-s-metro","e-s-mb","e-s-hl"].forEach(id=>hover(id,p=>p.name));
  hover("e-tmp-s",p=>p.name);
  hover("e-trains",p=>p.tip);
  map.on("click",e=>{
    const f=map.queryRenderedFeatures(e.point,{layers:[...INTERACTIVE,"e-tmp-s"]})[0];
    if(!f){if(openState)closeSide();return;}
    const p=f.properties,id=f.layer.id;
    if(id==="e-trains"){if(lineById[p.line])show({t:"ln",id:p.line});}
    else if(id==="e-tmp-s")nav({t:"bs",id:p.code});
    else if(id.startsWith("e-s-"))show({t:"st",id:p.k});
    else show({t:"ln",id:p.id});
  });
}
// ---------- LAYER BUTTON (beside the island: shows current, hover reveals the other) ----------
const layerBtn=document.getElementById("layer");
function positionThumb(){
  layerBtn.classList.toggle("sat",isSat);
  layerBtn.setAttribute("aria-label",isSat?"Capa: Satèl·lit. Canvia a Mapa":"Capa: Mapa. Canvia a Satèl·lit");
}
layerBtn.addEventListener("click",()=>{
  setBase(!isSat);
  layerBtn.classList.remove("flip");void layerBtn.offsetWidth;layerBtn.classList.add("flip");
});
positionThumb();

// ---------- ABOUT ----------
infoBtn.onclick=e=>{e.stopPropagation();about.classList.toggle("show");};
document.addEventListener("click",e=>{if(!about.contains(e.target)&&!infoBtn.contains(e.target))about.classList.remove("show");});
const hideAbout=()=>about.classList.remove("show");

// ---------- STATS (one visit per session; votes) ----------
try{if(!sessionStorage.getItem("endavant-v")){sessionStorage.setItem("endavant-v","1");fetch(WORKER+"/stats/hit",{keepalive:true}).catch(()=>{});}}catch(e){}
const vote=v=>fetch(WORKER+"/stats/vote?v="+v,{keepalive:true}).catch(()=>{});
// ---------- LINES & STATIONS ----------
const trains={};
const SNAP={}; // stop key -> [lat,lon] snapped onto its line
const normWays=g=>!g||!g.length?null:(typeof g[0][0]==="number"?[g]:g);
function bboxOf(ways){const b=new Bnds();(ways||[]).forEach(w=>w.forEach(p=>b.extend(p)));return b;}
function addLine(l){
  lineById[l.id]=l;if(l.op!=="tmb")l.light=1;
  l.s.forEach(s=>(linesAt[s]??=[]).includes(l.id)||linesAt[s].push(l.id));
  l.geo=normWays(l.geo);
  l.w=l.op==="rod"?5:l.op==="mbus"?3:4;l.cw=l.w+3;
  l.layer={getBounds:()=>bboxOf(l.geo||[l.s.filter(s=>S[s]).map(s=>[S[s][1],S[s][0]])])};
  queueLines();queueStops();
}
function lineFeatures(){
  return Object.values(lineById).map(l=>{
    const ways=l.geo||[l.s.filter(s=>S[s]).map(s=>[S[s][1],S[s][0]])];
    return {type:"Feature",properties:{id:l.id,n:l.n,c:l.c,op:l.op,w:l.w,cw:l.cw},geometry:{type:"MultiLineString",coordinates:ways.filter(w=>w.length>1).map(w=>w.map(ll2))}};
  });
}
const kindOf=k=>MS[k]?"metro":MBS[k]?"mb":"rail";
function stopFeatures(){
  return Object.keys(stationMarkers).filter(k=>!alias[k]).map(k=>{
    const st=stopStyle(k),maj=MAJOR.has(k),kind=kindOf(k),ll=SNAP[k]||llOf(k);
    return {type:"Feature",properties:{k,name:nm(k),kind,fill:st.fillColor,ring:st.color,r:kind==="rail"?(maj?6:4.5):kind==="metro"?4:3.5,sw:kind==="rail"?(maj?2.2:1.6):1.5},geometry:{type:"Point",coordinates:ll2(ll)}};
  });
}
function addStation(name){if(!stationMarkers[name]){stationMarkers[name]=true;queueStops();}}
function addMetroStation(k){if(!stationMarkers[k]&&!alias[k]){stationMarkers[k]=true;queueStops();}}
function restyleStops(){queueStops();}
L_.forEach(l=>{try{addLine(l)}catch(e){console.warn("Línia",l.id,e)}});
Object.keys(S).forEach(addStation);

// zoom thresholds: zoomed out only lines show
const STOP_Z=10, METRO_Z=12, MB_Z=13, MB_LINE_Z=11;
let hlSet=null,hlIds=null,openState=null,homeView=null;
function syncMetro(){}      // zoom visibility is handled by layer minzoom
function declutter(){}      // MapLibre draws on the GPU; no manual decluttering needed

// ---------- TMB METRO ----------
async function loadMetro(){
  busy(1);
  try{
    const r=await fetch(WORKER+"/tmb/transit/linies/metro");
    if(!r.ok)throw new Error(r.status);
    const gj=await r.json();
    gj.features.forEach(f=>{
      const p=f.properties, id=p.NOM_LINIA||("L"+p.CODI_LINIA);
      if(!f.geometry||lineById[id])return;
      const coords=f.geometry.type==="MultiLineString"?f.geometry.coordinates.map(a=>a.map(c=>[c[1],c[0]])):f.geometry.coordinates.map(c=>[c[1],c[0]]);
      addLine({id,op:"tmb",light:p.COLOR_TEXT_LINIA==="000000",c:"#"+(p.COLOR_LINIA||"888888"),n:p.DESC_LINIA||id,s:[],geo:coords,code:p.CODI_LINIA,order:p.ORDRE_LINIA||99});
    });
    await loadMetroStations();
  }catch(e){console.warn("Metro no carregat:",e);}
  buildIndex();busy(-1);
}
async function loadMetroStations(){
  try{
    const r=await fetch(WORKER+"/tmb/transit/linies/metro/estacions");
    if(!r.ok)throw new Error(r.status);
    const gj=await r.json(),byLine={};
    gj.features.forEach(f=>{
      const p=f.properties;
      if(!f.geometry||p.ID_TIPUS_ESTAT!==1)return;
      const k="m"+p.CODI_GRUP_ESTACIO,[lon,lat]=f.geometry.coordinates;
      const st=MS[k]??={name:p.NOM_ESTACIO,ll:[lat,lon],codes:new Set()};
      st.codes.add(p.CODI_ESTACIO);
      (byLine[p.NOM_LINIA]??=[]).push({k,o:p.ORDRE_ESTACIO});
    });
    // merge metro stations that sit on top of a rail station (one stop, one panel)
    Object.entries(MS).forEach(([k,st])=>{
      let best=null,bd=350;
      Object.entries(S).forEach(([n,[lo,la]])=>{const d=dist(st.ll,[la,lo]);if(d<bd){bd=d;best=n;}});
      if(best){alias[k]=best;(metroCodes[best]??=new Set());st.codes.forEach(c=>metroCodes[best].add(c));}
    });
    Object.entries(byLine).forEach(([id,arr])=>{
      const l=lineById[id];if(!l)return;
      l.s=[...new Set(arr.sort((a,b)=>a.o-b.o).map(x=>res(x.k)))];
      l.s.forEach(k=>(linesAt[k]??=[]).includes(id)||linesAt[k].push(id));
    });
    Object.keys(MS).forEach(addMetroStation);restyleStops();
    syncMetro();declutter();try{GRAPH=null}catch(e){}
  }catch(e){console.warn("Estacions de metro no carregades:",e);}
}

// ---------- TMB BUS (index only; drawn on demand) ----------
async function loadBus(){
  try{
    const [lr,sr]=await Promise.all([
      fetch(WORKER+"/tmb/transit/linies/bus?propertyName=CODI_LINIA,NOM_LINIA,DESC_LINIA,COLOR_LINIA,COLOR_TEXT_LINIA,ORDRE_LINIA"),
      fetch(WORKER+"/tmb/transit/parades")
    ]);
    if(lr.ok)(await lr.json()).features.forEach(f=>{const p=f.properties;
      const b={id:String(p.NOM_LINIA),n:p.DESC_LINIA||"",c:"#"+(p.COLOR_LINIA||"888888"),light:p.COLOR_TEXT_LINIA==="000000",code:p.CODI_LINIA,order:p.ORDRE_LINIA};
      BUS[b.code]=b;BUS_BY_NAME[b.id]=b;});
    if(sr.ok)(await sr.json()).features.forEach(f=>{const p=f.properties;if(!f.geometry)return;
      const [lon,lat]=f.geometry.coordinates;BSTOP[p.CODI_PARADA]={name:p.NOM_PARADA,ll:[lat,lon]};});
  }catch(e){console.warn("Bus no carregat:",e);}
  buildIndex();
}

// ---------- RODALIES LIVE TRAINS ----------
const lineColor=id=>(lineById[id]&&lineById[id].c)||"#8c9aa0";
let rafT=0;
function drawTrains(){if(rafT)return;rafT=requestAnimationFrame(()=>{rafT=0;if(!READY)return;
  setData("trains",Object.values(trains).map(o=>({type:"Feature",properties:{id:o.d.id,line:o.d.line,c:lineColor(o.d.line),dim:!!(hlIds&&!hlIds.includes(o.d.line)),tip:o.tip},geometry:{type:"Point",coordinates:ll2(o.ll)}})));});}
function tween(o,to){
  const from=o.ll.slice(),t0=performance.now(),D=1500;
  if(dist(from,to)>20000){o.ll=to;drawTrains();return;}
  const step=n=>{const k=Math.min(1,(n-t0)/D),e=1-Math.pow(1-k,3);
    o.ll=[from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e];drawTrains();if(k<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
async function loadTrains(){
  try{
    const r=await fetch(WORKER+"/renfe/live");if(!r.ok)throw new Error(r.status);
    const j=await r.json(),seen=new Set();
    (j.trains||[]).forEach(t=>{
      seen.add(t.id);const to=[t.lat,t.lon];
      let o=trains[t.id];
      if(!o)o=trains[t.id]={ll:to};else tween(o,to);
      o.d=t;
      const late=t.next&&t.next.delay!=null&&t.next.delay>=60?` · +${Math.round(t.next.delay/60)} min`:"";
      o.tip=`${t.line} · ${t.st==="STOPPED_AT"?"aturat":"en marxa"}${late}`;
    });
    Object.keys(trains).forEach(id=>{if(!seen.has(id))delete trains[id];});
    drawTrains();
    if(openState==="ln"&&cur)updateLineLive(cur.id);
  }catch(e){console.warn("Trens en directe:",e);}
}
function styleTrains(){drawTrains();}

// ---------- REAL TRACKS via the relay ----------
const inCat=p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1])&&p[0]>40.3&&p[0]<43.2&&p[1]>-0.3&&p[1]<3.6;
const esc=s=>s.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&");
const BBOX="(40.5,0.15,42.9,3.35)";
const ROUTES='route~"^(train|light_rail|railway|rack_railway|funicular|tram)$"';
async function fetchTrack(l){
  const refs=(l.alias||[l.id]).map(esc).join("|");
  let body=`rel[type=route][${ROUTES}][ref~"^(${refs})$",i]${BBOX};`;
  if(l.nameRe)body+=`rel[type=route][${ROUTES}][name~"${l.nameRe}",i]${BBOX};`;
  const query=`[out:json][timeout:60];(${body});out geom;`;
  for(let attempt=0;attempt<4;attempt++){
    try{
      const r=await fetch(WORKER+"/osm?data="+encodeURIComponent(query));
      if(!r.ok){await new Promise(t=>setTimeout(t,2500*(attempt+1)));continue;}
      const j=await r.json();const ways={};
      (j.elements||[]).forEach(rel=>(rel.members||[]).forEach(m=>{
        if(m.type!=="way"||!Array.isArray(m.geometry)||/platform|stop/.test(m.role||""))return;
        const w=m.geometry.filter(p=>p&&p.lat!=null).map(p=>[+p.lat.toFixed(5),+p.lon.toFixed(5)]);
        if(w.length>1&&w.every(inCat))ways[m.ref]=w;
      }));
      const out=Object.values(ways);return out.length?out:null;
    }catch(e){console.warn("Traçat",l.id,e);}
  }
  return null;
}
// join OSM ways end-to-end so curves are continuous (fewer joints, cleaner smoothing)
function chainWays(ways){
  const left=ways.map(w=>w.slice()),out=[];
  const near=(a,b)=>Math.abs(a[0]-b[0])<2e-5&&Math.abs(a[1]-b[1])<2e-5;
  while(left.length){
    let c=left.shift(),grew=true;
    while(grew){grew=false;
      for(let i=0;i<left.length;i++){const w=left[i];
        if(near(c[c.length-1],w[0]))c=c.concat(w.slice(1));
        else if(near(c[c.length-1],w[w.length-1]))c=c.concat(w.slice(0,-1).reverse());
        else if(near(c[0],w[w.length-1]))c=w.concat(c.slice(1));
        else if(near(c[0],w[0]))c=w.slice(1).reverse().concat(c);
        else continue;
        left.splice(i,1);grew=true;break;}
    }
    out.push(c);
  }
  return out;
}
// Chaikin corner-cutting: stays inside the original polygon, ends fixed, so it never leaves the track
function smooth(w,it=2){
  for(let n=0;n<it;n++){
    if(w.length<3)return w;
    const o=[w[0]];
    for(let i=0;i<w.length-1;i++){const a=w[i],b=w[i+1];
      o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}
    o.push(w[w.length-1]);w=o;
  }
  return w;
}
// put each stop on its drawn line (nearest point on the track, if within 400 m)
function nearestOnLines(ll,geos){
  const k=Math.cos(ll[0]*R_),P=p=>[p[1]*k,p[0]],p=P(ll);let best=null,bd=Infinity;
  geos.forEach(g=>g.forEach(w=>{for(let i=0;i<w.length-1;i++){
    const a=P(w[i]),b=P(w[i+1]),dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;
    let t=L2?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L2:0;t=Math.max(0,Math.min(1,t));
    const q=[a[0]+t*dx,a[1]+t*dy],d=(q[0]-p[0])**2+(q[1]-p[1])**2;
    if(d<bd){bd=d;best=q;}}}));
  if(!best)return null;const r=[best[1],best[0]/k];
  return dist(ll,r)<=400?r:null;
}
function snapStops(){
  Object.keys(S).forEach(k=>{
    const geos=(linesAt[k]||[]).map(i=>lineById[i]&&lineById[i].geo).filter(Boolean);
    if(!geos.length)return;
    const r=nearestOnLines([S[k][1],S[k][0]],geos);if(r)SNAP[k]=r;
  });
  queueStops();
}
function applyTrack(id,ways){
  const l=lineById[id];if(!l||!ways||!ways.length)return;
  l.geo=chainWays(ways).map(w=>smooth(w));queueLines();
}
async function loadTracks(){
  const todo=[];
  L_.forEach(l=>{
    try{const c=JSON.parse(localStorage.getItem("endavant-track-"+l.id)||localStorage.getItem("endevant-track-"+l.id));
      if(c&&c.w&&Date.now()-c.t<7*864e5){applyTrack(l.id,c.w);return;}}catch(e){}
    todo.push(l);
  });
  if(!todo.length){snapStops();declutter();return;}
  busy(1);
  const worker=async()=>{while(todo.length){const l=todo.shift();const w=await fetchTrack(l);
    if(w){applyTrack(l.id,w);try{localStorage.setItem("endavant-track-"+l.id,JSON.stringify({t:Date.now(),w}))}catch(e){}}
    else console.warn("Traçat",l.id,"no trobat a OpenStreetMap — es manté recte");}};
  await worker();snapStops();declutter();
  busy(-1);
}

// ---------- MANRESA URBAN BUS (OpenStreetMap routes + stops) ----------
const MB_BBOX="(41.695,1.785,41.765,1.880)";
const MB_COLORS=["#e58f8f","#8fb8e5","#9fd18f","#e5c58f","#b79fe0","#8fd8cf","#e5a3c8","#c8c08f","#a3b0c0"];
async function loadManresaBus(){
  let data=null;
  try{const c=JSON.parse(localStorage.getItem("endavant-mbus2")||"null");if(c&&Date.now()-c.t<7*864e5)data=c.d;}catch(e){}
  if(!data){
    // one request: routes with geometry + their stop nodes with names (no second query → no 400)
    const q=`[out:json][timeout:60];rel[type=route][route=bus]${MB_BBOX}->.all;(rel.all[network~"Manresa",i];rel.all[operator~"Manresa",i];rel.all[name~"^(Bus urb|L[0-9]|Línia [0-9])",i];)->.r;.r out geom;node(r.r);out tags;`;
    for(let a=0;a<4&&!data;a++){
      try{const r=await fetch(WORKER+"/osm?data="+encodeURIComponent(q));
        if(!r.ok){await new Promise(t=>setTimeout(t,2500*(a+1)));continue;}
        const j=await r.json(),lines={},names={};
        (j.elements||[]).forEach(el=>{if(el.type==="node")names[el.id]=(el.tags&&el.tags.name)||"";});
        (j.elements||[]).forEach(rel=>{
          if(rel.type!=="relation")return;
          const t=rel.tags||{},ref=(t.ref||"").trim();if(!ref)return;
          const Ln=lines[ref]??={ref,name:t.name||"",colour:t.colour,ways:{},stops:[]};
          (rel.members||[]).forEach(m=>{
            if(m.type==="way"&&Array.isArray(m.geometry)&&!/platform/.test(m.role||""))
              Ln.ways[m.ref]=m.geometry.filter(p=>p&&p.lat!=null).map(p=>[+p.lat.toFixed(5),+p.lon.toFixed(5)]);
            else if(m.type==="node"&&/stop|platform/.test(m.role||"")&&m.lat!=null)
              Ln.stops.push({id:m.ref,ll:[+m.lat.toFixed(5),+m.lon.toFixed(5)]});
          });
        });
        Object.values(lines).forEach(l=>l.stops.forEach(s=>s.name=names[s.id]||"Parada"));
        data=Object.values(lines).map(l=>({...l,ways:Object.values(l.ways)}));
        try{localStorage.setItem("endavant-mbus2",JSON.stringify({t:Date.now(),d:data}))}catch(e){}
      }catch(e){console.warn("Bus Manresa",e);}
    }
  }
  if(!data||!data.length){console.warn("Bus urbà de Manresa no trobat a OpenStreetMap");return;}
  data.sort((a,b)=>a.ref.localeCompare(b.ref,"ca",{numeric:true})).forEach((d,i)=>{
    const id="M"+d.ref.replace(/^L/i,"");if(lineById[id])return;
    const seq=[];d.stops.forEach(s=>{const k="mb"+norm(s.name).replace(/ /g,"_");
      if(!MBS[k])MBS[k]={name:s.name,ll:s.ll};if(seq[seq.length-1]!==k)seq.push(k);});
    const c=d.colour&&/^#?[0-9a-f]{6}$/i.test(d.colour)?(d.colour[0]==="#"?d.colour:"#"+d.colour):MB_COLORS[i%MB_COLORS.length];
    addLine({id,op:"mbus",c,n:d.name||("Línia "+d.ref),s:seq,geo:chainWays(d.ways).map(w=>smooth(w)),order:i});
  });
  Object.keys(MBS).forEach(k=>{stationMarkers[k]=true;});
  queueStops();buildIndex();GRAPH=null;
}

// ---------- ROUTE PLANNER ----------
const SPEED={rod:70,fgc:55,tmb:32,mbus:16,walk:4.5}; // km/h, rough averages incl. stops
const DWELL={rod:1,fgc:.7,tmb:.5,mbus:.4};            // min per stop
const TRANSFER_MIN=5,WALK_MAX=500;
function stopLL(k){return k.startsWith("mb")?MBS[k]&&MBS[k].ll:MS[k]?MS[k].ll:S[k]?[S[k][1],S[k][0]]:null;}
function buildGraph(){
  const G={},edge=(a,b,min,mode,line)=>((G[a]??=[]).push({to:b,min,mode,line}));
  Object.values(lineById).forEach(l=>{
    const s=l.s.map(res).filter(k=>stopLL(k));
    for(let i=0;i<s.length-1;i++){
      const km=dist(stopLL(s[i]),stopLL(s[i+1]))/1000*1.15, min=km/SPEED[l.op]*60+DWELL[l.op];
      edge(s[i],s[i+1],min,"ride",l.id);edge(s[i+1],s[i],min,"ride",l.id);
    }
  });
  const ks=Object.keys(G);
  for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){
    const d=dist(stopLL(ks[i]),stopLL(ks[j]));
    if(d<=WALK_MAX){const min=d*1.3/1000/SPEED.walk*60;edge(ks[i],ks[j],min,"walk");edge(ks[j],ks[i],min,"walk");}
  }
  return G;
}
let GRAPH=null;
function nearestStops(ll,n=4,maxM=1500){
  return Object.keys(GRAPH).map(k=>({k,d:dist(ll,stopLL(k))})).filter(x=>x.d<=maxM).sort((a,b)=>a.d-b.d).slice(0,n);
}
function planRoute(fromLL,toLL){
  GRAPH??=buildGraph();
  let starts=nearestStops(fromLL);if(!starts.length)starts=nearestStops(fromLL,4,4000);
  const ends=new Map(nearestStops(toLL).map(x=>[x.k,x.d]));
  if(!starts.length||!ends.size)return null;
  const H=[],push=x=>{H.push(x);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p].c<=H[i].c)break;[H[p],H[i]]=[H[i],H[p]];i=p;}},
    pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){const a=2*i+1,b=a+1;let m=i;if(a<H.length&&H[a].c<H[m].c)m=a;if(b<H.length&&H[b].c<H[m].c)m=b;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m;}}return t;};
  const best={},prev={};
  starts.forEach(s=>{const c=s.d*1.3/1000/SPEED.walk*60,key=s.k+"|";best[key]=c;push({c,k:s.k,line:null,key});});
  let goal=null;
  while(H.length){
    const u=pop();if(u.c>best[u.key])continue;
    if(ends.has(u.k)){const tot=u.c+ends.get(u.k)*1.3/1000/SPEED.walk*60;if(!goal||tot<goal.c)goal={c:tot,key:u.key};}
    if(goal&&u.c>goal.c)break;
    (GRAPH[u.k]||[]).forEach(e=>{
      const line=e.mode==="ride"?e.line:null;
      const pen=e.mode==="ride"&&u.line!==e.line?TRANSFER_MIN:0;
      const c=u.c+e.min+pen,key=e.to+"|"+(line||"");
      if(c<(best[key]??Infinity)){best[key]=c;prev[key]={key:u.key,e};push({c,k:e.to,line,key});}
    });
  }
  if(!goal)return null;
  const steps=[];for(let k=goal.key;prev[k];k=prev[k].key)steps.unshift({from:prev[k].key.split("|")[0],...prev[k].e});
  const legs=[];
  steps.forEach(s=>{const last=legs[legs.length-1],id=s.mode==="ride"?s.line:"walk";
    if(last&&last.id===id){last.to=s.to;last.min+=s.min;last.stops.push(s.to);}
    else legs.push({mode:s.mode,id,line:s.line?lineById[s.line]:null,from:s.from,to:s.to,min:s.min,stops:[s.from,s.to]});});
  return {min:Math.round(goal.c),transfers:legs.filter(l=>l.mode==="ride").length-1,legs:legs.map(l=>({...l,min:Math.round(l.min),fromName:nm(l.from),toName:nm(l.to)}))};
}
async function legDeparture(leg,afterMs=Date.now()){
  if(leg.mode!=="ride")return null;
  const op=leg.line.op,ops=op==="rod"||op==="fgc"?["rod","fgc"]:[op];
  const rows=await ttDeps(stopLL(leg.from),ops,op==="mbus"?80:450,4);
  const m=rows.filter(r=>r.ms>=afterMs&&String(r.line).toUpperCase().startsWith(leg.line.id.replace(/^M/,"L").toUpperCase().slice(0,2))).sort((a,b)=>a.ms-b.ms);
  return m[0]||null;
}
window.Endavant={
  route:(from,to)=>planRoute(from,to),
  departure:legDeparture,
  stops:()=>Object.keys(GRAPH??=buildGraph()).map(k=>({id:k,name:nm(k),ll:stopLL(k)})),
  resetGraph:()=>{GRAPH=null;}
};

// ---------- BOOT (after the map style is ready) ----------
map.on("load",()=>{
  READY=true;addLayers();wireEvents();styleBase();
  setData("lines",lineFeatures());setData("stops",stopFeatures());
  document.body.classList.remove("loading");pending=0;
  loadMetro();loadTracks();loadBus();loadTrains();setInterval(loadTrains,20000);
  setTimeout(loadManresaBus,1500);
});
map.on("error",e=>console.warn("Mapa:",e&&e.error&&e.error.message));

// ---------- HIGHLIGHT (fades, never hides) ----------
const DIM=.22;
let selKey=null;
function applyHL(){try{applyHL_();}catch(e){}}
function applyHL_(){
  if(!READY)return;
  Object.keys(lineById).forEach(id=>map.setFeatureState({source:"lines",id},{dim:!!(hlIds&&!hlIds.includes(id))}));
  Object.keys(stationMarkers).forEach(k=>{if(!alias[k])map.setFeatureState({source:"stops",id:k},{dim:!!(hlSet&&!hlSet.has(k)),sel:k===selKey});});
  const ids=hlIds||[],ks=hlSet?[...hlSet]:[];
  map.setFilter("e-mbh",["all",["==",["get","op"],"mbus"],["in",["get","id"],["literal",ids]]]);
  map.setFilter("e-mbh-case",["all",["==",["get","op"],"mbus"],["in",["get","id"],["literal",ids]]]);
  map.setFilter("e-s-hl",["in",["get","k"],["literal",ks]]);
}
function highlight(ids,sel){
  hlIds=ids;selKey=sel||null;
  hlSet=ids?new Set(ids.flatMap(i=>lineById[i]?lineById[i].s.map(res):[])):null;
  applyHL();drawTrains();
}

// ---------- CAMERA ----------
function pads(){
  const mob=isMobile();
  return openState&&!mob?{top:68,left:Math.min(416,innerWidth)+42,right:42,bottom:68}
    :openState&&mob?{top:68,left:26,right:26,bottom:innerHeight*.38+42}:{top:68,left:42,right:42,bottom:68};
}
const fly=(b,maxZoom)=>{if(b&&b.isValid&&b.isValid())map.fitBounds(b.ml(),{padding:pads(),maxZoom,duration:800});};
// ---------- SEARCH + LEGEND ----------
const q=document.getElementById("q"),pop=document.getElementById("pop"),popWrap=document.getElementById("popWrap");
const syncText=()=>document.body.classList.toggle("hasText",!!q.value);
const chipEl=(id,c,light,data)=>`<button class="chip ${light?"light":""}" ${data} style="background:${c}">${escH(id)}</button>`;
const chip=id=>{const l=lineById[id];if(l)return chipEl(id,l.c,l.light,`data-line="${id}"`);const b=BUS_BY_NAME[id];return chipEl(id,b?b.c:"#8c9aa0",b&&b.light,b?`data-bus="${b.code}"`:"");};
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
let index=[];
function buildIndex(){
  const add=(r,w)=>{r.nn=norm(r.name+" "+(r.alt||""));r.w=w;return r;};
  index=[
    ...Object.keys(S).map(s=>add({t:"st",id:s,name:s,sub:[...new Set((linesAt[s]||[]).map(i=>OP[lineById[i].op]))].join(" · ")},3)),
    ...Object.keys(MS).filter(k=>!alias[k]).map(k=>add({t:"st",id:k,name:MS[k].name,sub:OP.tmb},2.5)),
    ...Object.keys(MBS).map(k=>add({t:"st",id:k,name:MBS[k].name,alt:"Manresa",sub:OP.mbus},1.5)),
    ...Object.values(lineById).map(l=>add({t:"ln",id:l.id,name:l.id,alt:l.n,sub:l.n+" · "+OP[l.op]},3)),
    ...Object.values(BUS).map(b=>add({t:"bl",id:b.code,name:b.id,alt:b.n,sub:b.n+" · Bus"},1.5)),
    ...Object.entries(BSTOP).map(([c,s])=>add({t:"bs",id:c,name:s.name,alt:c,sub:"Parada de bus · "+c},0)),
  ];
}
buildIndex();
// edit distance with an early exit once it passes max
function lev(a,b,max){
  if(Math.abs(a.length-b.length)>max)return max+1;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];let lo=i;
    for(let j=1;j<=b.length;j++){
      cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      if(a[i-1]===b[j-2]&&a[i-2]===b[j-1]&&i>1&&j>1)cur[j]=Math.min(cur[j],prev[j-2]+1); // swapped letters
      if(cur[j]<lo)lo=cur[j];
    }
    if(lo>max)return max+1;prev=cur;
  }
  return prev[b.length];
}
const tolerance=t=>t.length>=7?2:t.length>=4?1:0;
const NEAR_RE=/^(a ?prop|aprop|prop|proper|properes|mes a prop|a prop meu|a prop de mi|cerca|cerca de mi|near|nearby|on soc)$/;
function find(v){
  const nv=norm(v),toks=nv.split(" ").filter(Boolean);if(!toks.length)return[];
  const out=[];
  for(const r of index){
    const words=r.nn.split(" ");let s=0,ok=true;
    for(const t of toks){
      if(words.includes(t))s+=3;
      else if(words.some(w=>w.startsWith(t)))s+=2;
      else if(r.nn.includes(t))s+=.5;
      else{
        const tol=tolerance(t);
        if(tol&&words.some(w=>lev(t,w,tol)<=tol||(w.length>t.length&&lev(t,w.slice(0,t.length),tol)<=tol)))s+=1;
        else{ok=false;break;}
      }
    }
    if(!ok)continue;
    const nName=norm(r.name);
    if(nName===toks.join(" "))s+=6;else if(nName.startsWith(toks.join(" ")))s+=2;
    out.push({r,s:s+r.w});
  }
  const list=out.sort((a,b)=>b.s-a.s||a.r.name.length-b.r.name.length).map(x=>x.r);
  if(NEAR_RE.test(nv)||nv.startsWith("a prop"))list.unshift(NEAR_ITEM);
  return list;
}
const NEAR_ITEM={t:"near",id:"",name:"Parades a prop meu",sub:"Fa servir la teva ubicació"};
function legendHTML(){
  const grp=op=>Object.values(lineById).filter(l=>l.op===op&&!["MON","NUR"].includes(l.id)).sort((a,b)=>(a.order||0)-(b.order||0));
  const names={rod:"Rodalies",fgc:"FGC",tmb:"Metro",mbus:"Bus urbà · Manresa"};
  return `<div class="item" data-near="1" style="margin-top:var(--s-2)"><div><div class="nm">${NEAR_ITEM.name}</div><div class="sub">${NEAR_ITEM.sub}</div></div></div><div class="legend">${["rod","fgc","tmb","mbus"].filter(op=>grp(op).length).map(op=>`<h4>${names[op]}</h4><div class="row">${grp(op).map(l=>chip(l.id)).join("")}</div>`).join("")}</div>`;
}
function rowChips(r){
  if(r.t==="ln")return chip(r.id);
  if(r.t==="bl"){const b=BUS[r.id];return chipEl(b.id,b.c,b.light,"");}
  if(r.t==="st")return (linesAt[r.id]||[]).slice(0,5).map(chip).join("");
  return "";
}
let results=[],act=0,quiet=false;
function itemsHTML(list,limit,withAct=true){
  return list.slice(0,limit).map((r,i)=>`<div class="item ${withAct&&i===act?"act":""}" data-i="${i}"><div><div class="nm">${escH(r.name)}</div><div class="sub">${escH(r.sub)}</div></div><div class="chips">${rowChips(r)}</div></div>`).join("")||`<div class="item"><div class="sub">Cap resultat.</div></div>`;
}
function hidePop(){popWrap.classList.remove("show");}
function renderPop(){
  if(openState||quiet){hidePop();return;}
  pop.innerHTML=q.value.trim()?itemsHTML(results,6):legendHTML();
  popWrap.classList.add("show");
}
q.addEventListener("focus",()=>{hideAbout();renderPop();});
q.addEventListener("click",()=>{quiet=false;renderPop();});
q.addEventListener("input",()=>{syncText();quiet=false;results=find(q.value);act=0;if(openState==="res"){renderResults();return}renderPop();});
q.addEventListener("keydown",e=>{
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();act=Math.max(0,Math.min(Math.min(results.length,6)-1,act+(e.key==="ArrowDown"?1:-1)));renderPop();}
  else if(e.key==="Enter"){e.preventDefault();if(!q.value.trim())return;
    if(!popWrap.classList.contains("show")||openState){results=find(q.value);act=0;}
    const top=results[act]||results[0];hidePop();
    if(top&&(top.t==="near"||results.length===1||act>0||norm(top.name)===norm(q.value)))pick(top);else renderResults();}
  else if(e.key==="Escape"){if(openState)closeSide();else{clearQuery();q.blur();}}
});
popWrap.addEventListener("mousedown",e=>{
  e.preventDefault();
  const c=e.target.closest(".legend [data-line]");
  if(c){hidePop();q.blur();show({t:"ln",id:c.dataset.line});return;}
  if(e.target.closest("[data-near]")){hidePop();q.blur();show({t:"near",id:""});return;}
  const it=e.target.closest(".item[data-i]");if(it)pick(results[+it.dataset.i]);
});
q.addEventListener("blur",()=>setTimeout(hidePop,120));
function pick(r,inPanel){if(!r)return;hidePop();(inPanel?nav:show)({t:r.t,id:r.id});}
function clearQuery(){q.value="";results=[];syncText();renderPop();if(openState)closeSide();}

// ---------- DEVICE LOCATION ----------
let me=null,meLL=null,meWatch=null;
function onPos(p){
  meLL=[p.coords.latitude,p.coords.longitude];
  if(!me){const el=document.createElement("div");el.className="me";me=new maplibregl.Marker({element:el}).setLngLat(ll2(meLL)).addTo(map);}
  else me.setLngLat(ll2(meLL));
  meWaiters.splice(0).forEach(f=>f.ok(meLL));
}
let meWaiters=[];
function onPosErr(err){meWaiters.splice(0).forEach(f=>f.no(err));}
function startLocation(){
  if(meWatch!==null||!navigator.geolocation)return;
  meWatch=navigator.geolocation.watchPosition(onPos,onPosErr,{enableHighAccuracy:true,maximumAge:15000,timeout:20000});
}
function getLocation(){
  if(meLL)return Promise.resolve(meLL);
  if(!navigator.geolocation)return Promise.reject(new Error("no geo"));
  return new Promise((ok,no)=>{meWaiters.push({ok,no});startLocation();});
}
if(navigator.permissions&&navigator.permissions.query)
  navigator.permissions.query({name:"geolocation"}).then(s=>{if(s.state==="granted")startLocation();}).catch(()=>{});

// ---------- LIVE ----------
let liveTimer=null;
function stopLive(){clearInterval(liveTimer);liveTimer=null;}
function startLive(fn){stopLive();fn();liveTimer=setInterval(fn,20000);}
const fmtMin=ms=>{const m=Math.max(0,Math.round((ms-Date.now())/60000));return m===0?"<b>ara</b>":`<b>${m}</b> min`;};
function renderDeps(box,rows,emptyMsg){
  const groups={};
  rows.filter(x=>x.ms>Date.now()-30000).sort((a,b)=>a.ms-b.ms).forEach(x=>{
    const g=groups[x.line+"|"+x.dest]??={line:x.line,dest:x.dest,t:[]};if(g.t.length<3)g.t.push(x);
  });
  const list=Object.values(groups).sort((a,b)=>a.t[0].ms-b.t[0].ms).slice(0,12);
  const fmt=x=>x.sched?`<span class="sch">${fmtClock(x.ms)}</span>`:fmtMin(x.ms);
  box.innerHTML=list.length?list.map(g=>`<div class="dep">${chip(String(g.line))}<div class="d">${escH(g.dest)}</div><div class="m">${g.t.map(fmt).join("")}</div></div>`).join("")
    :`<div class="depNote">${emptyMsg||"Ara mateix no hi ha sortides en directe."}</div>`;
}
const fmtClock=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");};

// ---------- SCHEDULED TIMETABLES (/tt, built nightly from GTFS) ----------
let ttIndex=null,ttCal=null;
const ttFiles={};
async function ttLoad(){
  if(ttIndex)return true;
  try{
    const [a,b]=await Promise.all([fetch("/tt/index.json"),fetch("/tt/cal.json")]);
    if(!a.ok||!b.ok)return false;
    ttIndex=await a.json();ttCal=await b.json();return true;
  }catch(e){return false;}
}
function ttNear(ll,ops,maxM){
  const out=[];
  ops.forEach(op=>(ttIndex[op]||[]).forEach(([f,la,lo])=>{if(dist(ll,[la,lo])<=maxM)out.push([op,f]);}));
  return out;
}
const ymdLocal=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
async function ttDeps(ll,ops,maxM=350,horizonH=3){
  if(!(await ttLoad()))return [];
  const hits=ttNear(ll,ops,maxM);if(!hits.length)return [];
  const now=Date.now(),rows=[];
  await Promise.all(hits.map(async([op,f])=>{
    const k=op+"/"+f;
    if(!ttFiles[k]){try{const r=await fetch("/tt/"+k+".json");ttFiles[k]=r.ok?await r.json():[];}catch(e){ttFiles[k]=[];}}
    // yesterday's service runs past midnight (times > 24:00)
    [-1,0].forEach(off=>{
      const day=new Date();day.setDate(day.getDate()+off);day.setHours(0,0,0,0);
      const key=ymdLocal(day),cal=ttCal[op]||[];
      ttFiles[k].forEach(([sec,line,dest,svc])=>{
        if(!(cal[svc]||[]).includes(key))return;
        const ms=day.getTime()+sec*1000;
        if(ms>=now-30000&&ms<=now+horizonH*3600e3)rows.push({line,dest,ms,sched:true});
      });
    });
  }));
  return rows;
}
// live wins: drop scheduled rows for any line+destination that already has live times
const mergeDeps=(live,sched)=>{const has=new Set(live.map(x=>x.line+"|"+x.dest));return live.concat(sched.filter(x=>!has.has(x.line+"|"+x.dest)));};
const toMs=t=>{t=+t;if(!isFinite(t))return null;if(t>1e12)return t;if(t>1e9)return t*1000;return Date.now()+t*1000;};
async function metroLive(codes,token,ll){
  const box=document.getElementById("deps");if(!box)return;
  try{
    const r=await fetch(WORKER+"/tmb/itransit/metro/estacions?estacions="+[...codes].join(","));
    if(!r.ok)throw new Error(r.status);
    const j=await r.json(),rows=[];
    const walk=(o,c)=>{
      if(Array.isArray(o)){o.forEach(x=>walk(x,c));return;}
      if(!o||typeof o!=="object")return;
      const ctx={...c};if(o.nom_linia)ctx.line=o.nom_linia;if(o.desti_trajecte)ctx.dest=o.desti_trajecte;
      if(Array.isArray(o.propers_trens)){o.propers_trens.forEach(t=>{const ms=toMs(t.temps_arribada??t.temps_restant);if(ms)rows.push({line:ctx.line,dest:ctx.dest,ms});});return;}
      Object.values(o).forEach(v=>v&&typeof v==="object"&&walk(v,ctx));
    };
    walk(j,{});
    const sch=ll?await ttDeps(ll,["tmb"],250):[];if(token===viewToken)renderDeps(box,mergeDeps(rows,sch));
  }catch(e){console.warn("iMetro:",e);const sch=ll?await ttDeps(ll,["tmb"],250):[];if(token===viewToken)renderDeps(box,sch,"No s'han pogut carregar les sortides.");}
}
async function busLive(code,token,ll){
  const box=document.getElementById("deps");if(!box)return;
  try{
    const r=await fetch(WORKER+"/tmb/itransit/bus/parades/"+encodeURIComponent(code));
    if(!r.ok)throw new Error(r.status);
    const j=await r.json(),rows=[];
    (j.parades||[]).forEach(p=>(p.linies_trajectes||[]).forEach(l=>(l.propers_busos||[]).forEach(b=>{
      const ms=toMs(b.temps_arribada);if(ms)rows.push({line:l.nom_linia,dest:l.desti_trajecte,ms});})));
    const sch=ll?await ttDeps(ll,["tmb"],60):[];if(token===viewToken)renderDeps(box,mergeDeps(rows,sch));
  }catch(e){console.warn("iBus:",e);const sch=ll?await ttDeps(ll,["tmb"],60):[];if(token===viewToken)renderDeps(box,sch,"No s'han pogut carregar les sortides.");}
}

// ---------- PANEL + NAVIGATION ----------
const side=document.getElementById("sideBody");
const temp=L.layerGroup().addTo(map);
let cur=null,stack=[],viewToken=0;
function show(v){stack=[];render(v);}
function nav(v){if(cur)stack.push(cur);render(v);}
function back(){const v=stack.pop();if(v)render(v);}
const card=document.querySelector(".card");
function morph(){card.classList.remove("morph");void card.offsetWidth;card.classList.add("morph");}
function render(v){
  if(!openState){const c=map.getCenter();homeView={c:[c.lng,c.lat],z:map.getZoom()};}
  stopLive();temp.clearLayers();viewToken++;hideAbout();
  cur=v;openState=v.t;document.body.classList.add("open");hidePop();side.scrollTop=0;morph();
  ({st:viewStation,ln:viewLine,bl:viewBusLine,bs:viewBusStop,res:viewResults,near:viewNear,rt:viewRoute})[v.t](v.id);
  const b=side.querySelector(".back");if(b)b.onclick=back;
}
function closeSide(){stopLive();temp.clearLayers();cur=null;stack=[];openState=null;document.body.classList.remove("open");highlight(null);syncText();morph();
  if(homeView){map.flyTo({center:homeView.c,zoom:homeView.z,duration:800});homeView=null;}}
const head=pill=>`<div class="head">${stack.length?`<button class="back" aria-label="Enrere"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>`:""}<span class="pill">${pill}</span></div>`;
const liveH=t=>`<h5>${t} <span class="liveTag"><i></i>En directe</span></h5><div id="deps"><div class="depNote">Carregant…</div></div>`;
const closeBtn=document.getElementById("close");
closeBtn.addEventListener("mousedown",e=>e.preventDefault());
closeBtn.onclick=e=>{e.preventDefault();if(openState)closeSide();clearQuery();q.focus();};

function renderResults(){render({t:"res",id:q.value});}
function viewResults(v){
  side.innerHTML=`${head("Cerca")}<h2>“${escH(v)}”</h2><div class="meta">${results.length} resultat${results.length===1?"":"s"}</div><h5>Resultats</h5><div id="resList"></div>`;
  const el=document.getElementById("resList");el.innerHTML=itemsHTML(results,50,false);
  el.onclick=e=>{const it=e.target.closest(".item[data-i]");if(it)pick(results[+it.dataset.i],true);};
  const ids=[...new Set(results.flatMap(r=>r.t==="ln"?[r.id]:r.t==="st"?(linesAt[r.id]||[]):[]))];
  highlight(ids.length?ids:null);
}
function viewStation(k){
  k=res(k);const name=nm(k),codes=codesOf(k),ids=linesAt[k]||[];
  q.value=name;syncText();highlight(ids,k);
  const rail=!!S[k],mb=!!MBS[k],sch=rail||mb;
  side.innerHTML=`${head("Estació")}<h2>${escH(name)}</h2><div class="meta">${[...new Set(ids.map(i=>OP[lineById[i].op]))].join(" · ")}</div>
  <button class="go" id="goBtn" type="button"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Com hi vaig</button>
  ${codes?liveH(rail?"Metro · properes sortides":"Properes sortides"):""}
  ${sch?`<h5>${codes?"Tren · properes sortides":"Properes sortides"} <span class="schTag">Programat</span></h5><div id="tdeps"><div class="depNote">Carregant…</div></div>`:""}
  <h5>Línies</h5>${ids.map(i=>{const l=lineById[i];return `<div class="lineRow" data-line="${i}">${chip(i)}<div><div class="t">${escH(l.n)}</div><div class="o">${OP[l.op]}</div></div></div>`}).join("")}`;
  side.querySelectorAll(".lineRow").forEach(r=>r.onclick=()=>nav({t:"ln",id:r.dataset.line}));
  document.getElementById("goBtn").onclick=()=>nav({t:"rt",id:k});
  const tk=viewToken;
  if(codes)startLive(()=>metroLive(codes,tk,llOf(k)));
  if(rail)railSched(llOf(k),tk);else if(mb)railSched(llOf(k),tk,["mbus"],80);
  const [lat,lon]=llOf(k);
  fly(L.latLng(lat,lon).toBounds(rail?2500:800),Math.max(map.getZoom(),rail?13:15));
}
function updateLineLive(id){
  const el=document.getElementById("lnLive");if(!el)return;
  const n=Object.values(trains).filter(o=>o.d.line===id).length;
  el.innerHTML=n?`<div class="depNote"><b style="color:var(--ink)">${n}</b> tren${n===1?"":"s"} en circulació ara</div>`:`<div class="depNote">Cap tren en circulació ara.</div>`;
}
function viewLine(id){
  const l=lineById[id];q.value=id;syncText();highlight([id]);
  side.innerHTML=`${head(OP[l.op])}<h2 style="display:flex;gap:var(--s-1);align-items:center">${chip(id)}<span>${escH(l.n)}</span></h2>
  ${l.op==="rod"?`<h5>Ara <span class="liveTag"><i></i>En directe</span></h5><div id="lnLive"></div>`:""}
  ${l.s.length?`<div class="meta">${l.s.length} ${l.op==="tmb"?"estacions":"parades principals"}</div><h5>Parades</h5><ul class="stopList" style="--c:${l.c}">${l.s.map(s=>`<li data-s="${escH(s)}">${escH(nm(s))}${(linesAt[s]||[]).length>1?` <span style="color:var(--ink3);font-size:12px">· ${linesAt[s].filter(x=>x!==id).join(" ")}</span>`:""}</li>`).join("")}</ul>`:`<div class="meta">Carregant estacions…</div>`}`;
  side.querySelectorAll("li").forEach(li=>li.onclick=()=>nav({t:"st",id:li.dataset.s}));
  updateLineLive(id);
  fly(l.layer.getBounds(),13);
}
async function viewBusLine(code){
  const b=BUS[code];if(!b)return;q.value=b.id;syncText();highlight([]);
  const tk=viewToken;
  side.innerHTML=`${head("Bus")}<h2 style="display:flex;gap:var(--s-1);align-items:center">${chipEl(b.id,b.c,b.light,"")}<span>${escH(b.n)}</span></h2><div id="blBody"><div class="depNote">Carregant…</div></div>`;
  const bb=side.querySelector(".back");if(bb)bb.onclick=back;
  busy(1);
  try{
    const [gr,pr]=await Promise.all([fetch(WORKER+"/tmb/transit/linies/bus/"+code),fetch(WORKER+"/tmb/transit/linies/bus/"+code+"/parades")]);
    if(tk!==viewToken){busy(-1);return;}
    const g=gr.ok?await gr.json():{features:[]},p=pr.ok?await pr.json():{features:[]};
    if(tk!==viewToken){busy(-1);return;}
    const bounds=new Bnds(),lf=[],sf=[];
    (g.features||[]).forEach(f=>{
      if(!f.geometry)return;
      const c=f.geometry.type==="MultiLineString"?f.geometry.coordinates:[f.geometry.coordinates];
      c.forEach(w=>w.forEach(x=>bounds.extend([x[1],x[0]])));
      lf.push({type:"Feature",properties:{c:b.c},geometry:{type:"MultiLineString",coordinates:c}});
    });
    const dirs={};
    (p.features||[]).forEach(f=>{
      const pp=f.properties;if(!f.geometry)return;
      const [lon,lat]=f.geometry.coordinates,codeP=pp.CODI_PARADA;
      BSTOP[codeP]??={name:pp.NOM_PARADA,ll:[lat,lon]};
      (dirs[pp.ID_SENTIT??1]??=[]).push({code:codeP,name:pp.NOM_PARADA,o:pp.ORDRE??pp. ORDRE_PARADA??0});
      sf.push({type:"Feature",properties:{c:b.c,code:codeP,name:pp.NOM_PARADA},geometry:{type:"Point",coordinates:[lon,lat]}});
      bounds.extend([lat,lon]);
    });
    setData("tmpl",lf);setData("tmps",sf);
    const body=Object.values(dirs).map(arr=>{arr.sort((a,b2)=>a.o-b2.o);
      return `<h5>Cap a ${escH(arr[arr.length-1].name)}</h5><ul class="stopList" style="--c:${b.c}">${arr.map(s=>`<li data-bs="${escH(s.code)}">${escH(s.name)}</li>`).join("")}</ul>`;}).join("");
    document.getElementById("blBody").innerHTML=body||`<div class="depNote">No s'han trobat parades.</div>`;
    side.querySelectorAll("li[data-bs]").forEach(li=>li.onclick=()=>nav({t:"bs",id:li.dataset.bs}));
    fly(bounds,15);
  }catch(e){console.warn("Línia de bus:",e);if(tk===viewToken)document.getElementById("blBody").innerHTML=`<div class="depNote">No s'ha pogut carregar la línia.</div>`;}
  busy(-1);
}
function viewBusStop(code){
  const s=BSTOP[code];q.value=s?s.name:code;syncText();highlight([]);
  side.innerHTML=`${head("Parada de bus")}<h2>${escH(s?s.name:code)}</h2><div class="meta">Parada ${escH(code)}</div>${liveH("Properes sortides")}`;
  if(s){
    const st=stopStyle();
    setData("tmps",[{type:"Feature",properties:{c:st.fillColor,code,name:s.name,r:6,sw:3},geometry:{type:"Point",coordinates:ll2(s.ll)}}]);
    fly(L.latLng(s.ll[0],s.ll[1]).toBounds(600),Math.max(map.getZoom(),16));
  }
  const tk=viewToken;startLive(()=>busLive(code,tk,s&&s.ll));
}

// rail stations: scheduled Rodalies + FGC departures (no live per-station feed yet)
async function railSched(ll,token,ops=["rod","fgc"],maxM=450){
  const run=async()=>{
    const box=document.getElementById("tdeps");if(!box||token!==viewToken)return;
    const rows=await ttDeps(ll,ops,maxM,4);
    if(token===viewToken)renderDeps(box,rows,ttIndex?"No hi ha sortides programades les properes hores.":"Els horaris encara no estan disponibles.");
  };
  run();const iv=setInterval(()=>{if(token!==viewToken){clearInterval(iv);return;}run();},60000);
}

// ---------- FARES (ATM integrated zones, estimate) ----------
// 2027 prices (from 1 Jan 2027). Zones are rings around Barcelona, approximated by distance.
const FARE_SINGLE=[3.00,4.30,5.60,7.20,9.15,10.65,12.05];
const FARE_CASUAL=[13.60,26.10,35.30,45.25,51.80,55.05,58.20];
const BCN=[41.387,2.170],RINGS=[7,16,26,38,52,66,80]; // km, outer edge of zones 1–7
const zoneOf=ll=>{const d=dist(BCN,ll)/1000;for(let i=0;i<RINGS.length;i++)if(d<=RINGS[i])return i+1;return 0;};
const eur=n=>n.toFixed(2).replace(".",",")+" €";
function fareOf(r){
  const rides=r.legs.filter(l=>l.mode==="ride");if(!rides.length)return null;
  if(rides.every(l=>l.line.op==="mbus"))return {local:true};
  const zs=rides.flatMap(l=>l.stops.map(s=>zoneOf(stopLL(s))));
  if(zs.includes(0))return {outside:true};
  const z=Math.max(...zs)-Math.min(...zs)+1;
  return {z,single:FARE_SINGLE[z-1],casual:FARE_CASUAL[z-1]/10};
}
function fareH(f){
  if(!f)return "";
  if(f.local)return `<div class="fare"><b>Bus urbà</b><span>Bitllet senzill de Manresa · aprox.</span></div>`;
  if(f.outside)return `<div class="fare"><b>Tarifa per distància</b><span>Fora de l'àrea integrada · consulta Renfe</span></div>`;
  return `<div class="fare"><b>${eur(f.single)}</b><span>Bitllet senzill · ${f.z} zon${f.z===1?"a":"es"} · aprox.</span><b>${eur(f.casual)}</b><span>per viatge amb T-casual</span></div>`;
}

// ---------- ROUTE VIEW (always from where you are) ----------
const walkMin=(a,b)=>Math.max(1,Math.round(dist(a,b)*1.3/1000/SPEED.walk*60));
const walkIcon=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="1.6"/><path d="M10 21l2-6 3 3v3M9 11l3-3 3 3 3 1M12 8l-1 5"/></svg>`;
async function viewRoute(k){
  k=res(k);const name=nm(k),to=llOf(k),tk=viewToken;
  q.value="→ "+name;syncText();highlight(null);
  side.innerHTML=`${head("Ruta")}<h2>Cap a ${escH(name)}</h2><div class="meta" id="rtMeta"><span class="dots"><i></i><i></i><i></i></span> Buscant on ets…</div><div id="rtBody"></div>`;
  let from;
  try{from=await getLocation();}catch(e){
    if(tk===viewToken)document.getElementById("rtMeta").textContent="Activa la ubicació al navegador per calcular la ruta.";return;}
  if(tk!==viewToken)return;
  const r=planRoute(from,to);
  const meta=document.getElementById("rtMeta"),body=document.getElementById("rtBody");
  if(!r||!r.legs.length){meta.textContent=dist(from,to)<800?"Ja hi ets gairebé: és a pocs minuts a peu.":"No he trobat cap ruta des d'on ets.";return;}
  const first=r.legs[0],w0=first.mode==="ride"?walkMin(from,stopLL(first.from)):0;
  const total=r.min,arr=new Date(Date.now()+total*60000);
  const rides=r.legs.filter(l=>l.mode==="ride"),tr=Math.max(0,rides.length-1);
  meta.innerHTML=`<b class="big">${total} min</b> · arribada ${fmtClock(arr.getTime())} · ${tr?tr+" transbord"+(tr>1?"s":""):"directe"}`;
  let i=0;
  const legs=[];
  if(w0>1)legs.push(`<div class="leg walk" style="--i:${i++}"><span class="lic">${walkIcon}</span><div><div class="t">Camina fins a ${escH(nm(first.from))}</div><div class="o">${w0} min</div></div></div>`);
  r.legs.forEach((l,j)=>{
    if(l.mode==="walk"){legs.push(`<div class="leg walk" style="--i:${i++}"><span class="lic">${walkIcon}</span><div><div class="t">Canvia a peu a ${escH(l.toName)}</div><div class="o">${l.min} min</div></div></div>`);return;}
    const n=l.stops.length-1,isChange=j>0;
    legs.push(`<div class="leg ride${isChange?" chg":""}" style="--i:${i++};--c:${l.line.c}">${chip(l.line.id)}<div><div class="t">${escH(l.fromName)} → ${escH(l.toName)}</div><div class="o">${n} parad${n===1?"a":"es"} · ${l.min} min<span class="when" id="when${j}"></span></div></div></div>`);
  });
  legs.push(`<div class="leg end" style="--i:${i++}"><span class="lic dst"></span><div><div class="t">${escH(name)}</div><div class="o">Arribada ${fmtClock(arr.getTime())}</div></div></div>`);
  body.innerHTML=`<div class="legs">${legs.join("")}</div>${fareH(fareOf(r))}
    <div class="vote" id="vote"><span>T'ha servit aquesta ruta?</span><button data-v="up" aria-label="Sí">👍</button><button data-v="down" aria-label="No">👎</button></div>`;
  document.getElementById("vote").onclick=e=>{const b=e.target.closest("button[data-v]");if(!b)return;vote(b.dataset.v);
    const box=document.getElementById("vote");box.classList.add("done");box.innerHTML=`<span>Gràcies!</span>`;};
  highlight(rides.map(l=>l.line.id),k);
  const wf=[];
  if(w0>1)wf.push([from,stopLL(first.from)]);
  r.legs.filter(l=>l.mode==="walk").forEach(l=>wf.push([stopLL(l.from),stopLL(l.to)]));
  setData("tmpl",wf.map(p=>({type:"Feature",properties:{k:"walk"},geometry:{type:"LineString",coordinates:p.map(ll2)}})));
  let d=200;
  rides.forEach((l,j)=>{pin(stopLL(l.from),j?"chg":"st",l.line.c,d);d+=160;});
  pin(to,"dst","#16191b",d);
  const b=new Bnds([from,to]);rides.forEach(l=>l.stops.forEach(s=>b.extend(stopLL(s))));
  fly(b.pad(.08),15);
  if(rides[0]){const j=r.legs.indexOf(rides[0]);
    legDeparture(rides[0],Date.now()+w0*60000).then(dp=>{const el=document.getElementById("when"+j);
      if(dp&&el&&tk===viewToken)el.innerHTML=` · surt a les <b>${fmtClock(dp.ms)}</b>`;}).catch(()=>{});}
}

// ---------- CLOSEST STOPS ----------
const fmtDist=m=>m<1000?Math.round(m/10)*10+" m":(m/1000).toFixed(m<10000?1:0).replace(".",",")+" km";
async function viewNear(){
  q.value="A prop meu";syncText();highlight(null);
  const tk=viewToken;
  side.innerHTML=`${head("A prop")}<h2>Parades a prop meu</h2><div class="meta" id="nearMeta">Buscant la teva ubicació…</div><h5>Més properes</h5><div id="nearList"></div>`;
  const bb=side.querySelector(".back");if(bb)bb.onclick=back;
  let ll;
  try{ll=await getLocation();}catch(e){
    if(tk===viewToken)document.getElementById("nearMeta").textContent="No s'ha pogut obtenir la ubicació. Revisa els permisos del navegador.";return;}
  if(tk!==viewToken)return;
  const c=[
    ...Object.keys(S).map(k=>({t:"st",id:k,name:k,ll:llOf(k),sub:"Tren"})),
    ...Object.keys(MS).filter(k=>!alias[k]).map(k=>({t:"st",id:k,name:MS[k].name,ll:MS[k].ll,sub:"Metro"})),
    ...Object.entries(BSTOP).map(([id,s])=>({t:"bs",id,name:s.name,ll:s.ll,sub:"Bus · "+id})),
  ].map(x=>({...x,d:dist(ll,x.ll)})).sort((a,b)=>a.d-b.d).slice(0,10);
  document.getElementById("nearMeta").textContent=c.length?`${c.length} parades`:"";
  const el=document.getElementById("nearList");
  el.innerHTML=c.map((x,i)=>`<div class="item" data-i="${i}"><div><div class="nm">${escH(x.name)}</div><div class="sub">${escH(x.sub)}</div></div><div class="chips">${x.t==="st"?rowChips(x):""}</div><div class="dist">${fmtDist(x.d)}</div></div>`).join("")||`<div class="depNote">No hi ha parades a prop.</div>`;
  el.onclick=e=>{const it=e.target.closest(".item[data-i]");if(it){const x=c[+it.dataset.i];nav({t:x.t,id:x.id});}};
  const b=L.latLngBounds([ll]);c.slice(0,5).forEach(x=>b.extend(x.ll));
  fly(b.pad(.2),16);
}

side.addEventListener("click",e=>{const c=e.target.closest(".dep [data-bus]");if(c)nav({t:"bl",id:+c.dataset.bus});});

addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement!==q){e.preventDefault();q.focus();}});
addEventListener("resize",positionThumb);

quiet=true;q.focus();
