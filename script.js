/* ============ CONFIGURACIÓN: cambia estos datos ============ */
const CONFIG = {
  empresa: "WEB & SOFTWARE SOLUTIONS",
  whatsapp: "51900136139",            // código país + número, sin + ni espacios
  gmail: "js.solutions.software@gmail.com",
  tiktok: "https://www.tiktok.com/@js.software.solut?_r=1&_t=ZS-9BYNDjbLH8P",
  instagram: "http://js.software.solutions/",
  facebook: "https://www.facebook.com/share/1HwHvL5zk6/",
  logo: "logo.png",                   // guarda tu logotipo en la misma carpeta con este nombre
  horario: {abre: 7, cierra: 22, zona: "America/Lima"},   // después de las 22:00 la web muestra "Cerrado" sola
  comparador: {antes: "imagenes/comparador/antes.jpg", despues: "imagenes/comparador/despues.jpg"},
  yapeNumero: "917190838",
  yapeTitular: "Jherico Hua...",
  linkPagoTarjeta: "",                // enlace de tu pasarela (Culqi, Izipay, Niubiz, Mercado Pago...)
  horas: ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00"]
};
/* PROYECTOS (vista multidispositivo). Para cada producto usa UNA de estas formas:
   - url:    enlace de tu página (ej: "https://mitienda.netlify.app" o una carpeta tuya: "proyectos/tienda/index.html")
   - imagen: captura(s) de tu proyecto. Una sola: "proyectos/tienda.jpg"
             o una por dispositivo: {movil:"proyectos/tienda-movil.jpg", tableta:"proyectos/tienda-tableta.jpg", escritorio:"proyectos/tienda-pc.jpg"}
   Si pones imagen, se muestra la imagen (siempre se ve). Si además pones url, aparece el botón "Abrir" para verla real.
   Si pones solo url y la página bloquea los iframes, saldrá en blanco: usa imagen en ese caso. */
const PROJECTS = [
  {nombre:"Tienda TechStore", desc:"E-commerce de celulares y laptops", url:" https://shequiba09-coder.github.io/tienda_cel/", imagen:"", tema:["#2f8bff","#0a0c1a"]},
  {nombre:"Web Institucional 1", desc:"Sitio para colegio con noticias y galería", url:"https://shequiba09-coder.github.io/i.e.republica-de-argentina/", imagen:"", tema:["#9b5cff","#0a0c1a"]},
  {nombre:"Web Institucional 2",desc:"Portal educativo con noticias y datos del colegio", url:"https://jhericohuamanquispe-lgtm.github.io/secundaria./" ,tema:["#9b5cff","#0a0c1a"]},
  {nombre:"Chatbot con IA", desc:"Asistente virtual para atención al cliente", url:" https://shequiba09-coder.github.io/ia_atencion_al_cliente/", imagen:"", tema:["#4dffb0","#0a0c1a"]},
  {nombre:"Sistema de Citas", desc:"Reservas online con confirmación por WhatsApp", url:" https://shequiba09-coder.github.io/citas_pasco/", imagen:"", tema:["#ff5fa2","#0a0c1a"]}
];
/* VIDEOS de tus productos: guárdalos en la carpeta "videos" y agrégalos aquí */
const VIDEOS = [
  // {src:"videos/tienda.mp4", titulo:"Tienda TechStore"},
  // {src:"videos/colegio.mp4", titulo:"Web Institucional"}
];
/* ============================================================ */
const $=s=>document.querySelector(s);
$("#yr").textContent=new Date().getFullYear();
$("#lnkMail").href="mailto:"+CONFIG.gmail;
$("#lnkTik").href=CONFIG.tiktok; $("#lnkIg").href=CONFIG.instagram; $("#lnkFb").href=CONFIG.facebook;
const waBase="https://wa.me/"+CONFIG.whatsapp;
$("#lnkWa").href=waBase; $("#waFloat").href=waBase;

/* ---- Proyectos + vista multidispositivo ---- */
function demoDoc(p){
  return `<html><body style="margin:0;font-family:sans-serif;background:${p.tema[1]};color:#fff">
  <div style="padding:14px 18px;background:${p.tema[0]};font-weight:700">${p.nombre}</div>
  <div style="padding:26px 18px"><h1 style="margin:0 0 8px;font-size:clamp(20px,5vw,34px)">${p.desc}</h1>
  <p style="opacity:.7">Diseño responsive: este contenido se adapta al ancho del dispositivo.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin-top:16px">
  ${[1,2,3,4].map(i=>`<div style="height:70px;border:1px solid ${p.tema[0]};border-radius:10px;display:grid;place-items:center">Bloque ${i}</div>`).join("")}
  </div></div></body></html>`;
}
PROJECTS.forEach(p=>{
  const d=document.createElement("div"); d.className="proj neon car-slide";
  d.innerHTML=`<div class="dev-btns">
    <button class="btn small" data-w="375px" data-d="movil">📱 Móvil</button>
    <button class="btn small" data-w="768px" data-d="tableta">📲 Tableta</button>
    <button class="btn small on" data-w="100%" data-d="escritorio">🖥 Escritorio</button>
    ${p.url?`<a class="btn small blue" href="${p.url}" target="_blank" rel="noopener">↗ Abrir</a>`:""}</div>
    <div class="stage"></div>
    <h3>${p.nombre}</h3><p>${p.desc}</p>`;
  const stage=d.querySelector(".stage");
  let view, setImg=null;
  const shots=!p.imagen?null:(typeof p.imagen==="string"?{movil:p.imagen,tableta:p.imagen,escritorio:p.imagen}:p.imagen);
  if(shots){
    view=document.createElement("div"); view.className="shot";
    const img=document.createElement("img"); img.alt=p.nombre; view.appendChild(img);
    setImg=dev=>{img.src=shots[dev]||shots.escritorio||shots.movil||shots.tableta||""};
    setImg("escritorio");
  }else{
    view=document.createElement("iframe"); view.title=p.nombre;
    if(p.url) view.src=p.url; else view.srcdoc=demoDoc(p);
  }
  stage.appendChild(view);
  d.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{
    view.style.width=b.dataset.w; if(setImg) setImg(b.dataset.d);
    d.querySelectorAll("[data-w]").forEach(x=>x.classList.remove("on")); b.classList.add("on");
  });
  $("#projGrid").appendChild(d);
});

/* ---- Comparador (las imágenes se ponen en CONFIG.comparador) ---- */
const range=$("#range"), after=$("#after"), handle=$("#handle");
function setCmp(v){after.style.clipPath=`inset(0 0 0 ${v}%)`;handle.style.left=v+"%"}
range.oninput=()=>setCmp(range.value);
function cmpMedia(layer,src){
  if(!src) return;
  const fallback=layer.innerHTML;
  layer.innerHTML=/\.(mp4|webm|mov)$/i.test(src)?`<video src="${src}" autoplay loop muted playsinline></video>`:`<img src="${src}" alt="">`;
  layer.firstElementChild.addEventListener("error",()=>{layer.innerHTML=fallback});
}
cmpMedia($("#before"),CONFIG.comparador.antes);
cmpMedia(after,CONFIG.comparador.despues);

/* ---- Calendario y reservas ---- */
const meses=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
let view=new Date(); view.setDate(1);
let selDate=null, selHour=null;
const today=new Date(); today.setHours(0,0,0,0);
function drawCal(){
  const cal=$("#cal"); cal.innerHTML="";
  ["D","L","M","M","J","V","S"].forEach(n=>cal.insertAdjacentHTML("beforeend",`<div class="dn">${n}</div>`));
  $("#mlabel").textContent=meses[view.getMonth()]+" "+view.getFullYear();
  const first=view.getDay(), days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  for(let i=0;i<first;i++) cal.appendChild(document.createElement("div"));
  for(let d=1;d<=days;d++){
    const dt=new Date(view.getFullYear(),view.getMonth(),d);
    const b=document.createElement("button"); b.type="button"; b.textContent=d;
    if(dt<today) b.disabled=true;
    if(selDate&&dt.getTime()===selDate.getTime()) b.classList.add("sel");
    b.onclick=()=>{selDate=dt;selHour=null;drawCal();drawSlots()};
    cal.appendChild(b);
  }
}
function drawSlots(){
  const s=$("#slots"); s.innerHTML="";
  if(!selDate){return}
  const now=new Date();
  CONFIG.horas.forEach(h=>{
    const b=document.createElement("button"); b.type="button"; b.textContent=h;
    const [hh]=h.split(":"); const slot=new Date(selDate); slot.setHours(+hh,0,0,0);
    if(slot<now){b.disabled=true;b.style.opacity=.25}
    if(h===selHour) b.classList.add("sel");
    b.onclick=()=>{selHour=h;drawSlots()};
    s.appendChild(b);
  });
}
$("#prev").onclick=()=>{view.setMonth(view.getMonth()-1);drawCal()};
$("#next").onclick=()=>{view.setMonth(view.getMonth()+1);drawCal()};
drawCal();

let coords=null;
$("#geo").onclick=()=>{
  if(!navigator.geolocation){alert("Tu navegador no permite ubicación");return}
  navigator.geolocation.getCurrentPosition(p=>{
    coords=`https://www.google.com/maps?q=${p.coords.latitude},${p.coords.longitude}`;
    $("#geo").textContent="✓ Ubicación añadida";
  },()=>alert("No se pudo obtener tu ubicación. Escribe la dirección manualmente."));
};

function payInfo(){
  const m=document.querySelector("input[name=pay]:checked").value, box=$("#payinfo");
  if(m==="Yape") box.innerHTML=`Yapea al <b>${CONFIG.yapeNumero}</b> (${CONFIG.yapeTitular}) y envía la captura por WhatsApp para confirmar tu reserva.`;
  else if(m==="Tarjeta") box.innerHTML=CONFIG.linkPagoTarjeta
    ?`Al confirmar te mostraremos el enlace de pago seguro con tarjeta.`
    :`El pago con tarjeta se hace en un enlace seguro que te enviaremos por WhatsApp. (Nunca se piden datos de tarjeta en esta página.)`;
  else box.innerHTML="Pagas directamente al técnico el día de la cita, en el lugar acordado.";
}
document.querySelectorAll("input[name=pay]").forEach(r=>r.onchange=payInfo); payInfo();

$("#bform").onsubmit=e=>{
  e.preventDefault();
  if(!selDate||!selHour){alert("Elige primero una fecha y una hora en el calendario.");$("#citas").scrollIntoView();return}
  const fecha=selDate.toLocaleDateString("es-PE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const pago=document.querySelector("input[name=pay]:checked").value;
  const msg=`🗓 *NUEVA RESERVA*\n*Servicio:* ${$("#svc").value}\n*Cliente:* ${$("#nm").value}\n*Celular:* ${$("#ph").value}\n*Fecha:* ${fecha}\n*Hora:* ${selHour}\n*Lugar:* ${$("#addr").value}${coords?"\n*Mapa:* "+coords:""}\n*Pago:* ${pago}`;
  const c=$("#confirm");
  c.innerHTML=`<div class="check">✓</div><h2 class="title">¡Reserva registrada!</h2>
    <p><b>${$("#svc").value}</b><br>${fecha} · ${selHour}<br>📍 ${$("#addr").value}<br>💰 ${pago}</p>
    <p class="hint">Si WhatsApp no se abrió, pulsa el botón para enviar la reserva.</p><br>
    <a class="btn blue" target="_blank" rel="noopener" href="${waBase}?text=${encodeURIComponent(msg)}">Enviar a WhatsApp</a>
    ${pago==="Tarjeta"&&CONFIG.linkPagoTarjeta?`<a class="btn" style="margin-left:8px" target="_blank" rel="noopener" href="${CONFIG.linkPagoTarjeta}">Pagar con tarjeta</a>`:""}`;
  c.classList.add("show"); c.scrollIntoView({behavior:"smooth",block:"center"});
  window.open(`${waBase}?text=${encodeURIComponent(msg)}`,"_blank");
};

/* ---- Logotipo (se toma del archivo indicado en CONFIG.logo) ---- */
(function(){
  const slot=$("#logoSlot"), img=$("#logoImg");
  img.onload=()=>slot.classList.add("has");
  img.onerror=()=>slot.classList.remove("has");
  img.src=CONFIG.logo;
})();

/* ---- Estado: Disponibles / Cerrado (automático por hora) ---- */
(function(){
  const box=$("#estado"), H=CONFIG.horario;
  const hora12=h=>(h%12||12)+":00 "+(h<12||h===24?"a. m.":"p. m.");
  function horaActual(){
    const p=new Intl.DateTimeFormat("en-US",{timeZone:H.zona,hour:"numeric",hour12:false}).formatToParts(new Date());
    return +p.find(x=>x.type==="hour").value%24;
  }
  function pintar(){
    const h=horaActual(), abierto=h>=H.abre&&h<H.cierra;
    box.classList.toggle("cerrado",!abierto);
    box.innerHTML=abierto
      ?'<i class="pt"></i>Disponibles para nuevos proyectos'
      :'<i class="pt"></i>Cerrado ahora · Atendemos desde las '+hora12(H.abre);
  }
  pintar(); setInterval(pintar,60000);
})();

/* ---- Efecto ripple en botones ---- */
document.addEventListener("click",e=>{
  const b=e.target.closest(".btn,.car-btn"); if(!b) return;
  const r=b.getBoundingClientRect(), s=Math.max(r.width,r.height);
  const x=e.detail?e.clientX-r.left:r.width/2, y=e.detail?e.clientY-r.top:r.height/2;
  const sp=document.createElement("span"); sp.className="ripple";
  sp.style.cssText=`width:${s}px;height:${s}px;left:${x-s/2}px;top:${y-s/2}px`;
  b.appendChild(sp); setTimeout(()=>sp.remove(),650);
});

/* ---- Carruseles automáticos ---- */
function makeCarousel(root,interval){
  const track=root.querySelector(".car-track"), dotsBox=root.querySelector(".car-dots");
  const prev=root.querySelector(".car-prev"), next=root.querySelector(".car-next");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused=false, visible=true, timer=null, pages=1, dots=[];
  const step=()=>{const s=track.children;return s.length>1?s[1].offsetLeft-s[0].offsetLeft:(s[0]?s[0].offsetWidth:1)};
  const perView=()=>Math.max(1,Math.round(track.clientWidth/step()));
  const cur=()=>Math.min(pages-1,Math.max(0,Math.round(track.scrollLeft/step())));
  const paint=()=>{const c=cur();dots.forEach((d,i)=>d.classList.toggle("on",i===c))};
  const go=i=>track.scrollTo({left:Math.max(0,Math.min(pages-1,i))*step(),behavior:"smooth"});
  const tick=()=>{if(paused||!visible||document.hidden) return; const c=cur(); go(c>=pages-1?0:c+1)};
  const restart=()=>{clearInterval(timer); if(!reduce) timer=setInterval(tick,interval)};
  const build=()=>{
    pages=Math.max(1,track.children.length-perView()+1);
    dotsBox.innerHTML=""; dots=[];
    for(let i=0;i<pages;i++){
      const d=document.createElement("button"); d.type="button"; d.setAttribute("aria-label","Ir a "+(i+1));
      d.onclick=()=>{go(i);restart()}; dotsBox.appendChild(d); dots.push(d);
    }
    paint();
  };
  prev.onclick=()=>{go(cur()===0?pages-1:cur()-1);restart()};
  next.onclick=()=>{go(cur()>=pages-1?0:cur()+1);restart()};
  let raf; track.addEventListener("scroll",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)});
  root.addEventListener("mouseenter",()=>paused=true);
  root.addEventListener("mouseleave",()=>paused=false);
  root.addEventListener("focusin",()=>paused=true);
  root.addEventListener("focusout",()=>paused=false);
  root.addEventListener("touchstart",()=>{paused=true},{passive:true});
  root.addEventListener("touchend",()=>{setTimeout(()=>paused=false,6000)},{passive:true});
  new IntersectionObserver(en=>{visible=en[0].isIntersecting}).observe(root);
  addEventListener("resize",build);
  build(); restart();
}
document.querySelectorAll(".carousel").forEach(c=>makeCarousel(c,c.id==="projCar"?5000:3800));
