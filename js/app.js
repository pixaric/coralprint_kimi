/* ============================================================================
   LÓGICA DE LA TIENDA — CoralPrint
   Este archivo maneja: render de productos, carruseles, lightbox,
   filtros, carrito y envío por WhatsApp.
   Normalmente NO necesitas editar nada aquí.
============================================================================ */

const grid = document.getElementById('grid');
const overlay = document.getElementById('overlay');
const itemsEl = document.getElementById('items');
const totalEl = document.getElementById('total');
const contadorEl = document.getElementById('contador');
const toastEl = document.getElementById('toast');
const subtitulo = document.getElementById('subtitulo');
const tituloSeccion = document.getElementById('tituloSeccion');
const heroTexto = document.getElementById('heroTexto');
const lightbox = document.getElementById('lightbox');
const lbCarousel = document.getElementById('lbCarousel');
const nombreInput = document.getElementById('nombreCliente');
let carrito = [];

/* Soporta imágenes reales: si el slide trae "img" usa <img>, si trae "bg" usa degradado+emoji */
function slideContenido(p, im){
  return im.img
    ? `<img src="${im.img}" alt="${p.nombre}" style="width:100%;height:100%;object-fit:cover;">`
    : p.emoji;
}

function slidesHTML(p, prefix){
  const badge = p.badge ? `<span class="badge-top ${BADGES[p.badge].cls}">${BADGES[p.badge].texto}</span>` : '';
  return p.imgs.map((im,i)=>`
    <div class="slide ${i===0?'activo':''}" data-i="${i}" style="background:${im.bg||'#eef'}">
      <span class="tag">${im.tag}</span>${slideContenido(p, im)}
    </div>`).join('') + badge + `
    <button class="carr-btn prev" onclick="moverSlide(event,'${prefix}-${p.id}',-1)">‹</button>
    <button class="carr-btn next" onclick="moverSlide(event,'${prefix}-${p.id}',1)">›</button>
    <div class="dots">${p.imgs.map((_,i)=>`<button class="dot ${i===0?'activo':''}" onclick="irSlide(event,'${prefix}-${p.id}',${i})"></button>`).join('')}</div>`;
}

/* ---------- RENDER DE PRODUCTOS ---------- */
function renderProductos(){
  grid.innerHTML = '';
  productos.forEach(p=>{
    const card = document.createElement('div');
    card.className='card';
    card.dataset.cat = p.cat;
    card.innerHTML = `
      <div class="carousel" id="car-${p.id}" data-cid="car-${p.id}" onclick="abrirLightbox(${p.id})">
        ${slidesHTML(p,'car')}
        <span class="zoom-hint">🔍 Clic para ampliar</span>
      </div>
      <div class="info">
        <h3>${p.nombre}</h3>
        <p class="desc">${p.desc}</p>
        <div class="precio">$${p.precio.toFixed(2)} <small>USD</small></div>
        <button class="agregar" onclick="event.stopPropagation();agregar(${p.id}, this)">🛒 Agregar al carrito</button>
      </div>`;
    grid.appendChild(card);
  });
}

/* ---------- CARRUSEL ---------- */
function moverSlide(e, cid, dir){ e.stopPropagation(); cambiarSlide(document.getElementById(cid), dir); }
function irSlide(e, cid, i){ e.stopPropagation(); activarSlide(document.getElementById(cid), i); }
function cambiarSlide(cont, dir){
  const slides = cont.querySelectorAll('.slide');
  let actual = [...slides].findIndex(s=>s.classList.contains('activo'));
  activarSlide(cont, (actual + dir + slides.length) % slides.length);
}
function activarSlide(cont, i){
  const slides = cont.querySelectorAll('.slide');
  const dots = cont.querySelectorAll('.dot');
  slides.forEach((s,j)=>s.classList.toggle('activo', j===i));
  dots.forEach((d,j)=>d.classList.toggle('activo', j===i));
}

/* ---------- LIGHTBOX ---------- */
function abrirLightbox(id){
  const p = productos.find(x=>x.id===id);
  lbCarousel.id = 'lb-' + id;
  lbCarousel.dataset.cid = 'lb-' + id;
  lbCarousel.innerHTML = slidesHTML(p,'lb');
  document.getElementById('lbNombre').textContent = p.emoji + ' ' + p.nombre;
  document.getElementById('lbPrecio').innerHTML = '$' + p.precio.toFixed(2) + ' <small>USD</small>';
  const btn = document.getElementById('lbAgregar');
  btn.onclick = ()=> agregar(id, btn);
  btn.classList.remove('agregado');
  btn.innerHTML = '🛒 Agregar al carrito';
  lightbox.classList.add('abierto');
  document.body.style.overflow = 'hidden';
}
function cerrarLightbox(){ lightbox.classList.remove('abierto'); document.body.style.overflow=''; }
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ cerrarLightbox(); cerrarCarrito(); } });

/* ---------- FILTROS ---------- */
function filtrar(f, btn){
  document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('activo'));
  btn.classList.add('activo');
  let visibles = 0;
  document.querySelectorAll('.card').forEach(c=>{
    const mostrar = c.dataset.cat===f;
    c.classList.toggle('oculto', !mostrar);
    if(mostrar) visibles++;
  });
  const info = INFO_CATS[f];
  tituloSeccion.textContent = info.titulo;
  subtitulo.textContent = `${info.sub} — ${visibles} artículo(s)`;
  heroTexto.textContent = info.hero;
}

/* ---------- CARRITO ---------- */
function agregar(id, btn){
  const item = carrito.find(i=>i.id===id);
  if(item) item.cant++;
  else carrito.push({...productos.find(p=>p.id===id), cant:1});
  actualizar();
  mostrarToast('✅ Agregado al carrito');
  if(btn){
    const original = btn.innerHTML;
    btn.classList.add('agregado');
    btn.innerHTML = '✓ Agregado';
    setTimeout(()=>{btn.classList.remove('agregado');btn.innerHTML=original;},900);
  }
}
function cambiarCant(id, delta){
  const item = carrito.find(i=>i.id===id);
  if(!item) return;
  item.cant += delta;
  if(item.cant<=0) carrito = carrito.filter(i=>i.id!==id);
  actualizar();
}
function eliminar(id){ carrito = carrito.filter(i=>i.id!==id); actualizar(); }

function actualizar(){
  const totalItems = carrito.reduce((s,i)=>s+i.cant,0);
  contadorEl.textContent = totalItems;
  contadorEl.classList.toggle('visible', totalItems>0);
  if(carrito.length===0){
    itemsEl.innerHTML = '<p class="vacio">🛒 Tu carrito está vacío</p>';
  } else {
    itemsEl.innerHTML = carrito.map(i=>`
      <div class="item">
        <div class="emoji" style="background:${i.imgs[0].bg||'#eef'}">${i.emoji}</div>
        <div class="det"><h4>${i.nombre}</h4><span>$${(i.precio*i.cant).toFixed(2)}</span></div>
        <div class="qty">
          <button onclick="cambiarCant(${i.id},-1)">−</button><b>${i.cant}</b>
          <button onclick="cambiarCant(${i.id},1)">+</button>
        </div>
        <button class="vaciar" onclick="eliminar(${i.id})" title="Quitar">🗑</button>
      </div>`).join('');
  }
  totalEl.textContent = '$' + carrito.reduce((s,i)=>s+i.precio*i.cant,0).toFixed(2);
}

function abrirCarrito(){ overlay.classList.add('abierto'); }
function cerrarCarrito(){ overlay.classList.remove('abierto'); }

function enviarWhatsApp(){
  if(carrito.length===0){ mostrarToast('⚠️ Tu carrito está vacío'); return; }
  const nombre = nombreInput.value.trim();
  if(nombre===''){
    nombreInput.classList.add('error');
    nombreInput.focus();
    mostrarToast('🙋 Escribe tu nombre para enviar el pedido', true);
    setTimeout(()=>nombreInput.classList.remove('error'), 600);
    return;
  }
  nombreInput.classList.remove('error');
  const lineas = carrito.map(i=>`• ${i.cant} × ${i.nombre} — $${(i.precio*i.cant).toFixed(2)}`);
  const total = carrito.reduce((s,i)=>s+i.precio*i.cant,0).toFixed(2);
  const mensaje = `¡Hola CoralPrint! 👋\nSoy *${nombre}* y quiero hacer este pedido:\n\n${lineas.join('\n')}\n\n💰 Total: $${total}\n\n¿Me confirman disponibilidad? ¡Gracias!`;
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`,'_blank');
}

nombreInput.addEventListener('keydown', e=>{ if(e.key==='Enter') enviarWhatsApp(); });

/* ---------- TOAST ---------- */
let toastTimer;
function mostrarToast(msg, esError=false){
  toastEl.textContent = msg;
  toastEl.classList.toggle('error', esError);
  toastEl.classList.add('mostrar');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toastEl.classList.remove('mostrar'),2200);
}

/* ---------- INICIO ---------- */
renderProductos();
actualizar();