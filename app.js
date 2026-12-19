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
const OP={rod:"Rodalies de Catalunya",fgc:"FGC",tmb:"Metro de Barcelona (TMB)",bus:"Bus (TMB)"};
const L_=[
{id:"R1",op:"rod",c:"#8ec5e6",n:"Molins de Rei – Maçanet-Massanes",s:["Molins de Rei","Barcelona-Sants","Plaça de Catalunya","Arc de Triomf","Badalona","Mataró","Calella","Blanes","Maçanet-Massanes"]},
{id:"R2",op:"rod",c:"#9fcf8f",n:"Sant Vicenç de Calders – Granollers",s:["Sant Vicenç de Calders","Vilanova i la Geltrú","Sitges","Castelldefels","Bellvitge","Barcelona-Sants","Passeig de Gràcia","El Clot-Aragó","Granollers Centre"]},
{id:"R2N",op:"rod",c:"#8fd0c4",n:"Aeroport – Barcelona",alias:["R2N","R2 Nord","R2Nord"],s:["Aeroport T2","El Prat de Llobregat","Bellvitge","Barcelona-Sants"]},
{id:"R3",op:"rod",c:"#e8a08f",n:"Barcelona – Vic – Puigcerdà",s:["Plaça de Catalunya","Arc de Triomf","Sant Andreu Comtal","Montcada i Reixac","Granollers-Canovelles","La Garriga","Vic","Ripoll","Ribes de Freser","Puigcerdà"]},
{id:"R4",op:"rod",c:"#f0d27a",n:"Sant Vicenç de Calders – Manresa",s:["Sant Vicenç de Calders","Vilafranca del Penedès","Martorell","Molins de Rei","Barcelona-Sants","Plaça de Catalunya","Sant Andreu Comtal","Montcada i Reixac","Sabadell Centre","Terrassa","Manresa"]},
{id:"R11",op:"rod",c:"#a3aee0",n:"Barcelona – Girona – Portbou",s:["Barcelona-Sants","Passeig de Gràcia","El Clot-Aragó","Granollers Centre","Sant Celoni","Maçanet-Massanes","Girona","Figueres","Portbou"]},
{id:"R12",op:"rod",c:"#d6bc94",n:"Manresa – Cervera – Lleida",alias:["R12"],nameRe:"R12([^0-9]|$)",s:["Manresa","Cervera","Tàrrega","Lleida Pirineus"]},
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
const nm=k=>MS[k]?MS[k].name:k;
const llOf=k=>MS[k]?MS[k].ll:[S[k][1],S[k][0]];
const codesOf=k=>MS[k]?MS[k].codes:metroCodes[k];
const escH=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dist=(a,b)=>map.distance(a,b);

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

// ---------- MAP ----------
const CAT_BOUNDS=[[40.5,0.15],[42.9,3.35]];
const map=L.map("map",{zoomControl:false,attributionControl:false,minZoom:7,maxZoom:18,
  maxBounds:[[39.8,-0.6],[43.5,4.2]],maxBoundsViscosity:.8,
  zoomSnap:.25,zoomDelta:1,wheelPxPerZoomLevel:45,wheelDebounceTime:20,zoomAnimationThreshold:6});
map.fitBounds(CAT_BOUNDS,{padding:[30,30]});
map.createPane("lines").style.zIndex=410;
const labelsPane=map.createPane("labels");labelsPane.style.zIndex=415;labelsPane.style.pointerEvents="none";
map.createPane("stops").style.zIndex=420;
map.createPane("trains").style.zIndex=430;

const RETINA=L.Browser.retina;
document.documentElement.style.setProperty("--tile",(RETINA?128:256)+.5+"px");
const ESRI="https://server.arcgisonline.com/ArcGIS/rest/services/";
const B=(p,o={})=>L.tileLayer(ESRI+p+"/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,keepBuffer:3,updateWhenZooming:true,updateWhenIdle:false,detectRetina:true,className:"rt",...o});
const N=(p,o={})=>L.tileLayer(ESRI+p+"/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,keepBuffer:3,updateWhenZooming:true,updateWhenIdle:false,pane:"labels",className:"lb",...o});
const layers={
  light:[B("Canvas/World_Light_Gray_Base",{maxNativeZoom:16}),N("Canvas/World_Light_Gray_Reference",{maxNativeZoom:16})],
  dark:[B("Canvas/World_Dark_Gray_Base",{maxNativeZoom:16}),N("Canvas/World_Dark_Gray_Reference",{maxNativeZoom:16})],
  sat:[B("World_Imagery",{maxNativeZoom:19}),N("Reference/World_Boundaries_and_Places",{maxNativeZoom:19})]
};
// satellite and the themed map both stay loaded (preloaded); only opacity changes
function refreshBase(){
  const theme=darkMQ.matches?"dark":"light", want=isSat?"sat":theme;
  ["light","dark","sat"].forEach(k=>{
    const keep=k==="sat"||k===theme;
    layers[k].forEach(l=>{
      if(keep&&!map.hasLayer(l))l.addTo(map);
      if(!keep&&map.hasLayer(l))map.removeLayer(l);
      l.setOpacity(k===want?1:0);
      if(k===want)l.bringToFront();
    });
  });
  Object.values(lineById).forEach(l=>l.casing&&l.casing.setStyle({color:casingColor()}));
  restyleStops();
}
// the hidden base pauses while zooming so the visible one gets all the bandwidth
let idleT=null;
map.on("zoomstart",()=>{clearTimeout(idleT);const hid=isSat?(darkMQ.matches?"dark":"light"):"sat";layers[hid].forEach(l=>map.hasLayer(l)&&map.removeLayer(l));});
map.on("moveend",()=>{clearTimeout(idleT);idleT=setTimeout(refreshBase,900);});
function restyleStops(){Object.entries(stationMarkers).forEach(([k,m])=>m.setStyle(stopStyle(k)));}
darkMQ.addEventListener("change",refreshBase);
function setBase(s){isSat=s;positionThumb();refreshBase();}

// ---------- TOGGLE ----------
const tg=document.getElementById("toggle"),thumb=document.getElementById("thumb");
const travel=()=>oMap.offsetWidth;
function positionThumb(){
  thumb.style.transform=`translateX(${isSat?travel():0}px)`;
  oMap.classList.toggle("on",!isSat);oSat.classList.toggle("on",isSat);
  tg.setAttribute("aria-checked",isSat);
}
let drag=null;
tg.addEventListener("pointerdown",e=>{drag={x:e.clientX,start:isSat?travel():0,moved:false,cur:0};tg.setPointerCapture(e.pointerId);});
tg.addEventListener("pointermove",e=>{
  if(!drag)return;const dx=e.clientX-drag.x;
  if(Math.abs(dx)>3){drag.moved=true;tg.classList.add("dragging");}
  if(drag.moved){const x=Math.max(0,Math.min(travel(),drag.start+dx));thumb.style.transform=`translateX(${x}px)`;drag.cur=x;}
});
tg.addEventListener("pointerup",()=>{
  if(!drag)return;tg.classList.remove("dragging");
  setBase(drag.moved?drag.cur>travel()/2:!isSat);drag=null;
});
positionThumb();

infoBtn.onclick=e=>{e.stopPropagation();about.classList.toggle("show");};
document.addEventListener("click",e=>{if(!about.contains(e.target)&&!infoBtn.contains(e.target))about.classList.remove("show");});

// ---------- LINES & STATIONS ----------
const trains={};
refreshBase();
function addLine(l){
  lineById[l.id]=l;if(l.op!=="tmb")l.light=1;
  const pts=l.s.filter(s=>S[s]).map(s=>[S[s][1],S[s][0]]);
  l.s.forEach(s=>(linesAt[s]??=[]).includes(l.id)||linesAt[s].push(l.id));
  l.casing=L.polyline(l.geo||pts,{pane:"lines",color:casingColor(),weight:8,opacity:.9,interactive:false}).addTo(map);
  l.layer=L.polyline(l.geo||pts,{pane:"lines",color:l.c,weight:l.op==="rod"?5:4,opacity:1,lineCap:"round",lineJoin:"round"}).addTo(map);
  l.layer.bindTooltip(l.id+" · "+l.n,{sticky:true,className:"tip",direction:"top",offset:[0,-8]});
  l.layer.on("mouseover",()=>!openState&&highlight([l.id]));
  l.layer.on("mouseout",()=>!openState&&highlight(null));
  l.layer.on("click",e=>{L.DomEvent.stopPropagation(e);show({t:"ln",id:l.id})});
}
function addStation(name){
  if(stationMarkers[name])return;
  const [lon,lat]=S[name],maj=MAJOR.has(name);
  const m=L.circleMarker([lat,lon],{pane:"stops",radius:maj?6:4.5,weight:maj?2.2:1.6,fillOpacity:1,...stopStyle(name)}).addTo(map);
  m.bindTooltip(name,{direction:"top",offset:[0,-8],className:"tip"});
  m.on("click",e=>{L.DomEvent.stopPropagation(e);show({t:"st",id:name})});
  stationMarkers[name]=m;
}
L_.forEach(l=>{try{addLine(l)}catch(e){console.warn("Línia",l.id,e)}});
Object.keys(S).forEach(addStation);
map.on("click",()=>{if(openState)closeSide();});

// metro stops: from zoom 12, or whenever their line is in focus
const METRO_Z=12;
let hlSet=null;
function syncMetro(){
  const z=map.getZoom()>=METRO_Z;
  Object.keys(MS).forEach(k=>{
    if(alias[k])return;const m=stationMarkers[k];if(!m)return;
    const on=z||(hlSet&&hlSet.has(k));
    if(on&&!map.hasLayer(m))m.addTo(map);else if(!on&&map.hasLayer(m))m.remove();
  });
}
map.on("zoomend",()=>{syncMetro();declutter();});
// hide dots that would overlap: important stops first, then trains, then the rest
const GAP_PX=13;
function declutter(){
  const placed=[],ok=p=>placed.every(q2=>Math.abs(q2.x-p.x)>GAP_PX||Math.abs(q2.y-p.y)>GAP_PX);
  const vis=(m,on)=>{const el=m._path;if(el)el.style.display=on?"":"none";};
  const rank=k=>(hlSet&&hlSet.has(k)?0:1)*10+(MAJOR.has(k)?0:((linesAt[k]||[]).length>1?1:3));
  const stops=Object.entries(stationMarkers).filter(([,m])=>map.hasLayer(m)).sort((a,b)=>rank(a[0])-rank(b[0]));
  const tr=Object.values(trains).map(o=>o.m);
  const queue=[...stops.filter(([k])=>rank(k)%10<3).map(([,m])=>m),...tr,...stops.filter(([k])=>rank(k)%10>=3).map(([,m])=>m)];
  queue.forEach(m=>{const p=map.latLngToContainerPoint(m.getLatLng());const on=ok(p);if(on)placed.push(p);vis(m,on);});
}
function addMetroStation(k){
  if(stationMarkers[k]||alias[k])return;
  const m=L.circleMarker(MS[k].ll,{pane:"stops",radius:4,weight:1.5,fillOpacity:1,...stopStyle(k)});
  m.bindTooltip(MS[k].name,{direction:"top",offset:[0,-8],className:"tip"});
  m.on("click",e=>{L.DomEvent.stopPropagation(e);show({t:"st",id:k})});
  stationMarkers[k]=m;
}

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
    syncMetro();declutter();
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
function tween(m,to){
  const from=m.getLatLng(),t0=performance.now(),D=1500;
  if(dist(from,to)>20000){m.setLatLng(to);return;}
  const step=n=>{const k=Math.min(1,(n-t0)/D),e=1-Math.pow(1-k,3);
    m.setLatLng([from.lat+(to[0]-from.lat)*e,from.lng+(to[1]-from.lng)*e]);if(k<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
async function loadTrains(){
  try{
    const r=await fetch(WORKER+"/renfe/live");if(!r.ok)throw new Error(r.status);
    const j=await r.json(),seen=new Set();
    (j.trains||[]).forEach(t=>{
      seen.add(t.id);const to=[t.lat,t.lon];
      let o=trains[t.id];
      if(!o){
        const m=L.circleMarker(to,{pane:"trains",...trainStyle(t.line)});
        m.bindTooltip("",{direction:"top",offset:[0,-8],className:"tip"});
        m.on("click",e=>{L.DomEvent.stopPropagation(e);if(lineById[t.line])show({t:"ln",id:t.line});});
        m.addTo(map);o=trains[t.id]={m};
      }else tween(o.m,to);
      o.d=t;
      const late=t.next&&t.next.delay!=null&&t.next.delay>=60?` · +${Math.round(t.next.delay/60)} min`:"";
      o.m.setTooltipContent(`${escH(t.line)} · ${t.st==="STOPPED_AT"?"aturat":"en marxa"}${late}`);
    });
    Object.keys(trains).forEach(id=>{if(!seen.has(id)){trains[id].m.remove();delete trains[id];}});
    styleTrains();declutter();
    if(openState==="ln"&&cur)updateLineLive(cur.id);
  }catch(e){console.warn("Trens en directe:",e);}
}
function styleTrains(){
  Object.values(trains).forEach(o=>{const on=!hlIds||hlIds.includes(o.d.line);o.m.setStyle({opacity:on?1:.25,fillOpacity:on?.88:.2});});
}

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
function applyTrack(id,ways){
  const l=lineById[id];if(!l||!ways||!ways.length)return;
  l.layer.setLatLngs(ways);l.casing.setLatLngs(ways);l.geo=ways;
}
async function loadTracks(){
  const todo=[];
  L_.forEach(l=>{
    try{const c=JSON.parse(localStorage.getItem("endavant-track-"+l.id)||localStorage.getItem("endevant-track-"+l.id));
      if(c&&c.w&&Date.now()-c.t<7*864e5){applyTrack(l.id,c.w);return;}}catch(e){}
    todo.push(l);
  });
  if(!todo.length)return;
  busy(1);
  const worker=async()=>{while(todo.length){const l=todo.shift();const w=await fetchTrack(l);
    if(w){applyTrack(l.id,w);try{localStorage.setItem("endavant-track-"+l.id,JSON.stringify({t:Date.now(),w}))}catch(e){}}
    else console.warn("Traçat",l.id,"no trobat a OpenStreetMap — es manté recte");}};
  await worker();declutter();
  busy(-1);
}
pending=0;document.body.classList.remove("loading");
loadMetro();loadTracks();loadBus();loadTrains();setInterval(loadTrains,20000);

// ---------- HIGHLIGHT (fades, never hides) ----------
let openState=null,hlIds=null;
const DIM=.22;
function highlight(ids,sel){
  hlIds=ids;
  Object.values(lineById).forEach(l=>{
    const on=!ids||ids.includes(l.id);
    l.layer.setStyle({opacity:on?1:DIM});l.casing.setStyle({opacity:on?.9:DIM*.5});
    if(ids&&on)l.layer.bringToFront();
  });
  hlSet=ids?new Set(ids.flatMap(i=>lineById[i]?lineById[i].s:[])):null;
  Object.entries(stationMarkers).forEach(([n,m])=>{
    const on=!hlSet||hlSet.has(n), metro=!!MS[n];
    m.setStyle({opacity:on?1:DIM,fillOpacity:on?1:DIM,weight:n===sel?3:(metro?1.5:(MAJOR.has(n)?2.2:1.6))});
  });
  syncMetro();styleTrains();declutter();
}

// ---------- CAMERA ----------
function padTL(){return openState&&!isMobile()?[Math.min(416,innerWidth)+42,68]:[42,68];}
function padBR(){return openState&&isMobile()?[26,innerHeight*.38+42]:[42,68];}
const fly=(b,maxZoom)=>map.flyToBounds(b,{paddingTopLeft:padTL(),paddingBottomRight:padBR(),maxZoom,duration:.8});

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
  const names={rod:"Rodalies",fgc:"FGC",tmb:"Metro"};
  return `<div class="item" data-near="1" style="margin-top:var(--s-2)"><div><div class="nm">${NEAR_ITEM.name}</div><div class="sub">${NEAR_ITEM.sub}</div></div></div><div class="legend">${["rod","fgc","tmb"].filter(op=>grp(op).length).map(op=>`<h4>${names[op]}</h4><div class="row">${grp(op).map(l=>chip(l.id)).join("")}</div>`).join("")}</div>`;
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
q.addEventListener("focus",renderPop);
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
function clearQuery(){q.value="";results=[];syncText();renderPop();recenter();}

// ---------- RECENTER ----------
function recenter(){map.flyToBounds(CAT_BOUNDS,{padding:[30,30],duration:.8});}
document.getElementById("recenter").onclick=e=>{e.stopPropagation();recenter();};

// ---------- DEVICE LOCATION ----------
let me=null,meAcc=null,meLL=null,meWatch=null;
map.createPane("me").style.zIndex=440;
function onPos(p){
  meLL=[p.coords.latitude,p.coords.longitude];
  if(!me){
    meAcc=L.circle(meLL,{pane:"me",radius:p.coords.accuracy,weight:0,fillColor:"#3b82f6",fillOpacity:.12,interactive:false}).addTo(map);
    me=L.marker(meLL,{pane:"me",interactive:false,keyboard:false,icon:L.divIcon({className:"",html:'<div class="me"></div>',iconSize:[16,16],iconAnchor:[8,8]})}).addTo(map);
  }else{me.setLatLng(meLL);meAcc.setLatLng(meLL).setRadius(p.coords.accuracy);}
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
// show the dot straight away only if permission was already given (no prompt on load)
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
function render(v){
  stopLive();temp.clearLayers();viewToken++;
  cur=v;openState=v.t;document.body.classList.add("open");hidePop();side.scrollTop=0;
  ({st:viewStation,ln:viewLine,bl:viewBusLine,bs:viewBusStop,res:viewResults,near:viewNear})[v.t](v.id);
  const b=side.querySelector(".back");if(b)b.onclick=back;
}
function closeSide(){stopLive();temp.clearLayers();cur=null;stack=[];openState=null;document.body.classList.remove("open");highlight(null);syncText();}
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
  const rail=!!S[k];
  side.innerHTML=`${head("Estació")}<h2>${escH(name)}</h2><div class="meta">${[...new Set(ids.map(i=>OP[lineById[i].op]))].join(" · ")}</div>
  ${codes?liveH(rail?"Metro · properes sortides":"Properes sortides"):""}
  ${rail?`<h5>${codes? "Tren · properes sortides":"Properes sortides"} <span class="schTag">Programat</span></h5><div id="tdeps"><div class="depNote">Carregant…</div></div>`:""}
  <h5>Línies</h5>${ids.map(i=>{const l=lineById[i];return `<div class="lineRow" data-line="${i}">${chip(i)}<div><div class="t">${escH(l.n)}</div><div class="o">${OP[l.op]}</div></div></div>`}).join("")}`;
  side.querySelectorAll(".lineRow").forEach(r=>r.onclick=()=>nav({t:"ln",id:r.dataset.line}));
  const tk=viewToken;
  if(codes)startLive(()=>metroLive(codes,tk,llOf(k)));
  if(rail)railSched(llOf(k),tk);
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
    const bounds=L.latLngBounds([]);
    (g.features||[]).forEach(f=>{
      if(!f.geometry)return;
      const c=f.geometry.type==="MultiLineString"?f.geometry.coordinates.map(a=>a.map(x=>[x[1],x[0]])):[f.geometry.coordinates.map(x=>[x[1],x[0]])];
      L.polyline(c,{pane:"lines",color:casingColor(),weight:7,opacity:.9,interactive:false}).addTo(temp);
      const pl=L.polyline(c,{pane:"lines",color:b.c,weight:4,lineCap:"round",lineJoin:"round",interactive:false}).addTo(temp);
      bounds.extend(pl.getBounds());
    });
    const dirs={};
    (p.features||[]).forEach(f=>{
      const pp=f.properties;if(!f.geometry)return;
      const [lon,lat]=f.geometry.coordinates,codeP=pp.CODI_PARADA;
      BSTOP[codeP]??={name:pp.NOM_PARADA,ll:[lat,lon]};
      (dirs[pp.ID_SENTIT??1]??=[]).push({code:codeP,name:pp.NOM_PARADA,o:pp.ORDRE??pp.ORDRE_PARADA??0});
      const m=L.circleMarker([lat,lon],{pane:"stops",radius:3.5,weight:1.5,fillOpacity:1,color:casingColor(),fillColor:b.c}).addTo(temp);
      m.bindTooltip(escH(pp.NOM_PARADA),{direction:"top",offset:[0,-8],className:"tip"});
      m.on("click",e=>{L.DomEvent.stopPropagation(e);nav({t:"bs",id:codeP});});
      bounds.extend([lat,lon]);
    });
    const body=Object.values(dirs).map(arr=>{arr.sort((a,b2)=>a.o-b2.o);
      return `<h5>Cap a ${escH(arr[arr.length-1].name)}</h5><ul class="stopList" style="--c:${b.c}">${arr.map(s=>`<li data-bs="${escH(s.code)}">${escH(s.name)}</li>`).join("")}</ul>`;}).join("");
    document.getElementById("blBody").innerHTML=body||`<div class="depNote">No s'han trobat parades.</div>`;
    side.querySelectorAll("li[data-bs]").forEach(li=>li.onclick=()=>nav({t:"bs",id:li.dataset.bs}));
    if(bounds.isValid())fly(bounds,15);
  }catch(e){console.warn("Línia de bus:",e);if(tk===viewToken)document.getElementById("blBody").innerHTML=`<div class="depNote">No s'ha pogut carregar la línia.</div>`;}
  busy(-1);
}
function viewBusStop(code){
  const s=BSTOP[code];q.value=s?s.name:code;syncText();highlight([]);
  side.innerHTML=`${head("Parada de bus")}<h2>${escH(s?s.name:code)}</h2><div class="meta">Parada ${escH(code)}</div>${liveH("Properes sortides")}`;
  if(s){
    L.circleMarker(s.ll,{pane:"stops",radius:6,weight:3,fillOpacity:1,...stopStyle()}).addTo(temp);
    fly(L.latLng(s.ll).toBounds(600),Math.max(map.getZoom(),16));
  }
  const tk=viewToken;startLive(()=>busLive(code,tk,s&&s.ll));
}

// rail stations: scheduled Rodalies + FGC departures (no live per-station feed yet)
async function railSched(ll,token){
  const run=async()=>{
    const box=document.getElementById("tdeps");if(!box||token!==viewToken)return;
    const rows=await ttDeps(ll,["rod","fgc"],450,4);
    if(token===viewToken)renderDeps(box,rows,ttIndex? "No hi ha sortides programades les properes hores.":"Els horaris encara no estan disponibles.");
  };
  run();const iv=setInterval(()=>{if(token!==viewToken){clearInterval(iv);return;}run();},60000);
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
