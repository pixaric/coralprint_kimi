/* ============================================================================
   LÓGICA DE LA TIENDA — CoralPrint
   Maneja: render de productos, filtros, carruseles, lightbox, carrito,
   descuentos, stock, nombres/descripciones remotos, soporte WhatsApp,
   efectos de sonido y botón volver arriba.
   💶 Moneda: euros (€)
============================================================================ */

const gridContainer = document.getElementById('secciones');
const overlay = document.getElementById('overlay');
const itemsEl = document.getElementById('items');
const totalEl = document.getElementById('total');
const contadorEl = document.getElementById('contador');
const toastEl = document.getElementById('toast');
const lightbox = document.getElementById('lightbox');
const lbCarousel = document.getElementById('lbCarousel');
const nombreInput = document.getElementById('nombreCliente');
const telefonoInput = document.getElementById('telefonoCliente');
const entregaInput = document.getElementById('tipoEntrega');
const btnTop = document.getElementById('btn-top');

const CARRITO_KEY = 'coralprint_carrito';
let carrito = [];
try {
  const savedCart = JSON.parse(localStorage.getItem(CARRITO_KEY));
  if (Array.isArray(savedCart)) carrito = savedCart;
} catch (e) {}
let categoriaActiva = 'todos';
let subcatsActivas = new Set();
let tallasSeleccionadas = {};
let carasSeleccionadas = {};
let ladoSeleccionado = {};
let stockRemoto = {};
let preciosRemotos = {};
let nombresRemotos = {};
let descsRemotas = {};
let tiposRemotos = {};
let resenasRemotas = {};

/* ---------- SUBCATEGORÍAS (automáticas por nombre o campo p.tipo) ---------- */
const SUBCATEGORIAS = [
  { key: 'tazas',       label: '☕ Tazas',       keys: ['taza'] },
  { key: 'llaveros',    label: '🔑 Llaveros',    keys: ['llavero'] },
  { key: 'bolsos',      label: '👜 Bolsos',      keys: ['bolsa', 'bolso'] },
  { key: 'imanes',      label: '🧲 Imanes',      keys: ['iman', 'imán'] },
  { key: 'camisetas',   label: '👕 Camisetas',   keys: ['camiseta', 'gorra', 'delantal'] },
  { key: 'termos',      label: '🥤 Termos',      keys: ['termo', 'botella'] },
  { key: 'hogar',       label: '🛋️ Hogar',       keys: ['cojín', 'cojin', 'placa', 'rompecabezas'] },
  { key: 'tech',        label: '📱 Tech',        keys: ['case', 'celular', 'mouse pad', 'lápices', 'lapices'] },
  { key: 'impresiones', label: '🖨️ Impresiones', keys: ['impresión', 'impresion', 'restauración', 'restauracion', 'carnet'] },
];

function obtenerSubcat(p){
  if (typeof tiposRemotos[p.id] === 'string' && tiposRemotos[p.id].trim() !== '') {
    return tiposRemotos[p.id].trim();
  }
  if (p.tipo) return p.tipo;
  const txt = (obtenerNombre(p) + ' ' + obtenerDesc(p)).toLowerCase();
  const encontrada = SUBCATEGORIAS.find(sc => sc.keys.some(k => txt.includes(k)));
  return encontrada ? encontrada.key : 'otros';
}

function abrirFiltrosAvanzados(){
  renderSubcatsModal();
  const el = document.getElementById('overlayFiltros');
  if (el) {
    el.classList.add('abierto');
    document.body.style.overflow = 'hidden';
  } else {
    mostrarToast('⚠️ No se encontró el modal de filtros', true);
  }
}

function cerrarFiltrosAvanzados(){
  const el = document.getElementById('overlayFiltros');
  if (el) {
    el.classList.remove('abierto');
    document.body.style.overflow = '';
  }
}

function toggleSubcat(key){
  if (subcatsActivas.has(key)) subcatsActivas.delete(key);
  else subcatsActivas.add(key);
  renderSubcatsModal();
  renderProductos();
}

function limpiarFiltrosAvanzados(){
  subcatsActivas.clear();
  const inp = document.getElementById('busquedaTexto');
  if (inp) inp.value = '';
  renderSubcatsModal();
  renderProductos();
}

function renderSubcatsModal(){
  const grid = document.getElementById('subcatsGrid');
  if (!grid) return;
  const conteo = {};
  if (typeof productos !== 'undefined' && Array.isArray(productos)) {
    productos.forEach(p => {
      const k = obtenerSubcat(p);
      conteo[k] = (conteo[k] || 0) + 1;
    });
  }
  grid.innerHTML = SUBCATEGORIAS.map(sc => {
    const total = conteo[sc.key] || 0;
    const activa = subcatsActivas.has(sc.key);
    return `
      <label class="subcat-item ${activa ? 'activo' : ''}">
        <input type="checkbox" ${activa ? 'checked' : ''} onchange="toggleSubcat('${sc.key}')">
        <span>${sc.label}</span>
        <span class="subcat-count">${total}</span>
      </label>`;
  }).join('');
}

/* ---------- DATOS REMOTOS: PRECIO, DESCUENTO, NOMBRE Y DESCRIPCIÓN ---------- */
function obtenerPrecioBase(p){
  if (preciosRemotos[p.id] && typeof preciosRemotos[p.id].precio === 'number') {
    return preciosRemotos[p.id].precio;
  }
  return p.precio;
}

function obtenerDescuento(p){
  if (preciosRemotos[p.id] && typeof preciosRemotos[p.id].descuento === 'number') {
    return preciosRemotos[p.id].descuento;
  }
  return p.descuento || 0;
}

function obtenerExtra2Caras(p){
  if (preciosRemotos[p.id] && typeof preciosRemotos[p.id].extra2Caras === 'number') {
    return preciosRemotos[p.id].extra2Caras;
  }
  return typeof p.extra2Caras === 'number' ? p.extra2Caras : 0;
}

function obtenerNombre(p){
  if (typeof nombresRemotos[p.id] === 'string' && nombresRemotos[p.id].trim() !== '') {
    return nombresRemotos[p.id];
  }
  return p.nombre;
}

function obtenerDesc(p){
  if (typeof descsRemotas[p.id] === 'string') {
    return descsRemotas[p.id];
  }
  return p.desc || '';
}

function precioFinal(p){
  const base = obtenerPrecioBase(p);
  const dto = obtenerDescuento(p);
  const pf = dto ? +(base * (1 - dto / 100)).toFixed(2) : base;
  const caras = p.caras || carasSeleccionadas[p.id] || 1;
  const extra2 = obtenerExtra2Caras(p);
  const extra = (caras === 2 && extra2 > 0) ? extra2 : 0;
  return +(pf + extra).toFixed(2);
}

function fmt(precio){ return '€' + Number(precio).toFixed(2); }

/* HTML del bloque de precio: final grande + tachado + % si aplica */
function htmlPrecios(p){
  const base = obtenerPrecioBase(p);
  const dto = obtenerDescuento(p);
  const caras = p.caras || carasSeleccionadas[p.id] || 1;
  const extra2 = obtenerExtra2Caras(p);
  const extra = (caras === 2 && extra2 > 0) ? extra2 : 0;
  const pf = precioFinal(p);
  if (dto > 0) {
    return `<span class="precio">${fmt(pf)}</span>
            <span class="precio-old">${fmt(base + extra)}</span>
            <span class="desc-pct">-${dto}%</span>`;
  }
  return `<span class="precio">${fmt(pf)}</span>`;
}

function obtenerStock(p, talla){
  const t = talla || ((Array.isArray(p.tallas) && p.tallas.length > 0) ? (tallasSeleccionadas[p.id] || p.tallas[0]) : '');
  if (t && p.stockTallas && typeof p.stockTallas === 'object') {
    const k = `${p.id}_${t}`;
    if (typeof stockRemoto[k] === 'number') return stockRemoto[k];
    try {
      const guardados = JSON.parse(localStorage.getItem('coralprint_stock')) || {};
      if (typeof guardados[k] === 'number') return guardados[k];
    } catch (e) {}
    return typeof p.stockTallas[t] === 'number' ? p.stockTallas[t] : 0;
  }
  if (typeof stockRemoto[p.id] === 'number') return stockRemoto[p.id];
  try {
    const guardados = JSON.parse(localStorage.getItem('coralprint_stock')) || {};
    if (typeof guardados[p.id] === 'number') return guardados[p.id];
  } catch (e) {}
  return typeof p.stock === 'number' ? p.stock : 15;
}

async function cargarStockFirebase(){
  try {
    const localPrecios = JSON.parse(localStorage.getItem('coralprint_precios')) || {};
    if (localPrecios && typeof localPrecios === 'object') preciosRemotos = localPrecios;
    const localNombres = JSON.parse(localStorage.getItem('coralprint_nombres')) || {};
    if (localNombres && typeof localNombres === 'object') nombresRemotos = localNombres;
    const localDescs = JSON.parse(localStorage.getItem('coralprint_descs')) || {};
    if (localDescs && typeof localDescs === 'object') descsRemotas = localDescs;
    const localTipos = JSON.parse(localStorage.getItem('coralprint_tipos')) || {};
    if (localTipos && typeof localTipos === 'object') tiposRemotos = localTipos;
  } catch (e) {}

  if (typeof FIREBASE_URL === 'undefined' || !FIREBASE_URL) return;
  try {
    const [resStock, resPrecios, resNombres, resDescs, resTipos, resResenas] = await Promise.all([
      fetch(`${FIREBASE_URL}/stock.json`),
      fetch(`${FIREBASE_URL}/precios.json`),
      fetch(`${FIREBASE_URL}/nombres.json`),
      fetch(`${FIREBASE_URL}/descripciones.json`),
      fetch(`${FIREBASE_URL}/tipos.json`),
      fetch(`${FIREBASE_URL}/resenas.json`)
    ]);
    if (resStock.ok) {
      const data = await resStock.json();
      if (data && typeof data === 'object') {
        stockRemoto = data;
        localStorage.setItem('coralprint_stock', JSON.stringify(data));
      }
    }
    if (resPrecios.ok) {
      const dataP = await resPrecios.json();
      if (dataP && typeof dataP === 'object') {
        preciosRemotos = dataP;
        localStorage.setItem('coralprint_precios', JSON.stringify(dataP));
      }
    }
    if (resNombres.ok) {
      const dataN = await resNombres.json();
      if (dataN && typeof dataN === 'object') {
        nombresRemotos = dataN;
        localStorage.setItem('coralprint_nombres', JSON.stringify(dataN));
      }
    }
    if (resDescs.ok) {
      const dataD = await resDescs.json();
      if (dataD && typeof dataD === 'object') {
        descsRemotas = dataD;
        localStorage.setItem('coralprint_descs', JSON.stringify(dataD));
      }
    }
    if (resTipos.ok) {
      const dataT = await resTipos.json();
      if (dataT && typeof dataT === 'object') {
        tiposRemotos = dataT;
        localStorage.setItem('coralprint_tipos', JSON.stringify(dataT));
      }
    }
    if (resResenas && resResenas.ok) {
      const dataR = await resResenas.json();
      if (dataR && typeof dataR === 'object') {
        resenasRemotas = dataR;
      }
    }
  } catch (e) {
    console.warn('No se pudo cargar datos desde Firebase:', e);
  }
  renderProductos();
}

function htmlRating(id){
  const obj = resenasRemotas[id];
  if (!obj || typeof obj !== 'object') return '';
  const arr = Object.values(obj).filter(r => r && typeof r === 'object');
  if (arr.length === 0) return '';
  const avg = (arr.reduce((s, r) => s + (Number(r.estrellas) || 5), 0) / arr.length).toFixed(1);
  return `<div style="font-size:.76rem;font-weight:700;color:#d97706;margin:2px 0 4px;">★ ${avg} <span style="color:#64748b;font-weight:600;">(${arr.length})</span></div>`;
}

function htmlStock(p, talla){
  const s = obtenerStock(p, talla);
  if (s <= 0) return `<span class="stock-badge agotado" data-stock-pid="${p.id}">❌ Agotado</span>`;
  const cls = s <= 5 ? 'stock-badge bajo' : 'stock-badge';
  return `<span class="${cls}" data-stock-pid="${p.id}">📦 Stock: ${s}</span>`;
}

function htmlTallas(p){
  if (!Array.isArray(p.tallas) || p.tallas.length === 0) return '';
  if (!tallasSeleccionadas[p.id]) {
    const primeraConStock = p.tallas.find(t => obtenerStock(p, t) > 0);
    tallasSeleccionadas[p.id] = primeraConStock || p.tallas[0];
  }
  const sel = tallasSeleccionadas[p.id];
  return `<div class="tallas-box" data-pid="${p.id}">
    ${p.tallas.map(t => {
      const st = obtenerStock(p, t);
      const ag = st <= 0;
      const titulo = ag ? `Talla ${t} agotada` : `Talla ${t}: ${st} disponible(s)`;
      return `<button type="button" class="talla-btn ${t === sel ? 'activo' : ''} ${ag ? 'agotado' : ''}" title="${titulo}" onclick="event.stopPropagation();seleccionarTalla(${p.id}, '${t}')">${t}</button>`;
    }).join('')}
  </div>`;
}

function seleccionarTalla(id, talla){
  tallasSeleccionadas[id] = talla;
  document.querySelectorAll(`.tallas-box[data-pid="${id}"] .talla-btn`).forEach(btn => {
    btn.classList.toggle('activo', btn.textContent.trim() === talla);
  });
  const p = (typeof productos !== 'undefined') ? productos.find(x => x.id === id) : null;
  if (!p) return;
  const s = obtenerStock(p, talla);
  const badge = document.querySelector(`[data-stock-pid="${id}"]`);
  if (badge) {
    badge.outerHTML = htmlStock(p, talla);
  }
  const cardBtn = document.querySelector(`#car-${id}`)?.closest('.card')?.querySelector('.agregar');
  if (cardBtn) {
    cardBtn.disabled = s <= 0;
    cardBtn.innerHTML = s <= 0 ? 'Sin stock' : '🛒 Agregar';
  }
}

function htmlCaras(p){
  const extra2 = obtenerExtra2Caras(p);
  if (extra2 <= 0) return '';
  if (!carasSeleccionadas[p.id]) carasSeleccionadas[p.id] = 1;
  if (!ladoSeleccionado[p.id]) ladoSeleccionado[p.id] = 'Delante';
  const sel = carasSeleccionadas[p.id];
  const lado = ladoSeleccionado[p.id];
  return `<div class="caras-box" data-pid="${p.id}">
    <button type="button" class="cara-btn ${sel === 1 ? 'activo' : ''}" onclick="event.stopPropagation();seleccionarCaras(${p.id}, 1)">1 cara</button>
    <button type="button" class="cara-btn ${sel === 2 ? 'activo' : ''}" onclick="event.stopPropagation();seleccionarCaras(${p.id}, 2)">2 caras (+${fmt(extra2)})</button>
  </div>
  <div class="caras-box" data-lado-pid="${p.id}" style="display:${sel === 1 ? 'flex' : 'none'};margin-top:4px;">
    <button type="button" class="cara-btn ${lado === 'Delante' ? 'activo' : ''}" onclick="event.stopPropagation();seleccionarLado(${p.id}, 'Delante')">Delante</button>
    <button type="button" class="cara-btn ${lado === 'Detrás' ? 'activo' : ''}" onclick="event.stopPropagation();seleccionarLado(${p.id}, 'Detrás')">Detrás</button>
  </div>`;
}

function seleccionarCaras(id, num){
  carasSeleccionadas[id] = num;
  document.querySelectorAll(`.caras-box[data-pid="${id}"] .cara-btn`).forEach((btn, idx) => {
    btn.classList.toggle('activo', idx + 1 === num);
  });
  const ladoBox = document.querySelector(`.caras-box[data-lado-pid="${id}"]`);
  if (ladoBox) ladoBox.style.display = num === 1 ? 'flex' : 'none';
  const p = (typeof productos !== 'undefined') ? productos.find(x => x.id === id) : null;
  if (!p) return;
  const preciosEl = document.querySelector(`#car-${id}`)?.closest('.card')?.querySelector('.precios');
  if (preciosEl) preciosEl.innerHTML = htmlPrecios(p);
}

function seleccionarLado(id, lado){
  ladoSeleccionado[id] = lado;
  document.querySelectorAll(`.caras-box[data-lado-pid="${id}"] .cara-btn`).forEach(btn => {
    btn.classList.toggle('activo', btn.textContent.trim() === lado);
  });
}

/* ---------- CARRUSEL ---------- */
function slideContenido(p, im){
  const nom = obtenerNombre(p);
  return im.img
    ? `<img src="${im.img}" alt="${nom}" onerror="this.onerror=null;this.parentNode.innerHTML='<span class=\\'tag\\'>${im.tag}</span>${p.emoji}'" style="width:100%;height:100%;object-fit:cover;">`
    : p.emoji;
}

function slidesHTML(p, prefix){
  const badge = p.badge ? `<span class="badge-top ${BADGES[p.badge].cls}">${BADGES[p.badge].texto}</span>` : '';
  return p.imgs.map((im, i) => `
    <div class="slide ${i === 0 ? 'activo' : ''}" data-i="${i}" style="background:${im.bg || '#eef'}">
      <span class="tag">${im.tag}</span>${slideContenido(p, im)}
    </div>`).join('') + badge + `
    <button class="carr-btn prev" onclick="moverSlide(event,'${prefix}-${p.id}',-1)">‹</button>
    <button class="carr-btn next" onclick="moverSlide(event,'${prefix}-${p.id}',1)">›</button>
    <div class="dots">${p.imgs.map((_, i) => `<button class="dot ${i === 0 ? 'activo' : ''}" onclick="irSlide(event,'${prefix}-${p.id}',${i})"></button>`).join('')}</div>`;
}

/* ---------- RENDER: una sección por categoría ---------- */
function renderProductos(){
  if (!gridContainer || typeof productos === 'undefined') return;
  gridContainer.innerHTML = '';
  const texto = (document.getElementById('busquedaTexto')?.value || '').trim().toLowerCase();
  const cats = categoriaActiva === 'todos' ? Object.keys(INFO_CATS) : [categoriaActiva];
  let totalMostrados = 0;

  cats.forEach(catKey => {
    const info = INFO_CATS[catKey];
    const lista = productos.filter(p => {
      if (p.cat !== catKey) return false;
      if (subcatsActivas.size > 0 && !subcatsActivas.has(obtenerSubcat(p))) return false;
      if (texto && !(obtenerNombre(p).toLowerCase().includes(texto) || obtenerDesc(p).toLowerCase().includes(texto))) return false;
      return true;
    });
    if (lista.length === 0) return;
    totalMostrados += lista.length;

    const sec = document.createElement('section');
    sec.className = 'seccion';
    sec.innerHTML = `
      <h2>${info.titulo}</h2>
      <p class="sub">${info.sub} — <b>${lista.length}</b> artículo(s)</p>
      <div class="grid" data-cat="${catKey}"></div>`;
    const grid = sec.querySelector('.grid');
    lista.forEach(p => {
      const s = obtenerStock(p);
      const agotado = s <= 0;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="carousel" id="car-${p.id}" data-cid="car-${p.id}" onclick="abrirLightbox(${p.id})">
          ${slidesHTML(p, 'car')}
          <span class="zoom-hint">🔍 Clic para ampliar</span>
        </div>
        <div class="info">
          <h3>${obtenerNombre(p)}</h3>
          ${htmlRating(p.id)}
          <p class="desc">${obtenerDesc(p)}</p>
          <div class="precios-fila">
            <div class="precios">${htmlPrecios(p)}</div>
            ${htmlStock(p)}
          </div>
          ${Array.isArray(p.tallas) && p.tallas.length ? `<div class="tallas-wrap" data-tallas="${p.id}">${htmlTallas(p)}</div>` : ''}
          ${obtenerExtra2Caras(p) > 0 ? htmlCaras(p) : ''}
          <button class="agregar" ${agotado ? 'disabled' : ''} onclick="event.stopPropagation();agregar(${p.id}, this, 1)">${agotado ? 'Sin stock' : '🛒 Agregar'}</button>
        </div>`;
      grid.appendChild(card);
    });
    gridContainer.appendChild(sec);
  });

  if (totalMostrados === 0) {
    gridContainer.innerHTML = `
      <div class="sin-resultados">
        <p style="font-size:1.1rem;font-weight:700;margin-bottom:8px;">😕 No encontramos productos con esos filtros</p>
        <p style="font-size:.9rem;margin-bottom:14px;">Prueba desmarcar alguna categoría o cambiar la búsqueda.</p>
        <button class="btn-aplicar-filtros" style="max-width:220px;" onclick="limpiarFiltrosAvanzados()">↺ Ver todos los productos</button>
      </div>`;
  }

  const resCount = document.getElementById('resCount');
  if (resCount) resCount.textContent = totalMostrados;
  const badge = document.getElementById('filtroBadge');
  if (badge) {
    const n = subcatsActivas.size + (texto ? 1 : 0);
    badge.textContent = n;
    badge.style.display = n > 0 ? 'inline-block' : 'none';
  }
}

/* ---------- FILTROS ---------- */
function filtrarCategoria(cat, btn){
  categoriaActiva = cat;
  document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
  if (btn) btn.classList.add('activo');
  renderProductos();
}

function moverSlide(e, cid, dir){ e.stopPropagation(); cambiarSlide(document.querySelector(`[data-cid="${cid}"]`), dir); }
function irSlide(e, cid, i){ e.stopPropagation(); activarSlide(document.querySelector(`[data-cid="${cid}"]`), i); }
function cambiarSlide(cont, dir){
  if (!cont) return;
  const slides = cont.querySelectorAll('.slide');
  const actual = [...slides].findIndex(s => s.classList.contains('activo'));
  activarSlide(cont, (actual + dir + slides.length) % slides.length);
}
function activarSlide(cont, i){
  if (!cont) return;
  const slides = cont.querySelectorAll('.slide');
  const dots = cont.querySelectorAll('.dot');
  slides.forEach((s, j) => s.classList.toggle('activo', j === i));
  dots.forEach((d, j) => d.classList.toggle('activo', j === i));
}

/* ---------- LIGHTBOX ---------- */
function abrirLightbox(id){
  window.location.href = `producto.html?id=${encodeURIComponent(id)}`;
}

function cerrarLightbox(){ lightbox.classList.remove('abierto'); document.body.style.overflow = ''; }
function abrirPrivacidad(){ const el = document.getElementById('overlayPrivacidad'); if (el) el.classList.add('abierto'); }
function cerrarPrivacidad(){ const el = document.getElementById('overlayPrivacidad'); if (el) el.classList.remove('abierto'); }

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    cerrarLightbox();
    cerrarCarrito();
    cerrarPrivacidad();
    cerrarFiltrosAvanzados();
  }
});

/* ---------- COMPARTIR WEB ---------- */
function compartirWeb(){
  const datos = {
    title: 'CoralPrint — Tus ideas, en colores reales',
    text: '¡Mira el catálogo de sublimación e impresión profesional de CoralPrint!',
    url: window.location.href
  };
  if (navigator.share) {
    navigator.share(datos).catch(() => {});
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = window.location.href;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      mostrarToast('🔗 Enlace copiado para compartir');
    } catch (e) {
      mostrarToast('⚠️ No se pudo copiar el enlace', true);
    }
    document.body.removeChild(tmp);
  }
}

function compartirProducto(id){
  const p = (typeof productos !== 'undefined') ? productos.find(x => x.id === id) : null;
  if (!p) return;
  const baseUrl = window.location.href.split('?')[0].split('#')[0];
  const url = `${baseUrl}?prod=${id}`;
  const nom = obtenerNombre(p);
  const datos = {
    title: `${nom} — CoralPrint`,
    text: `¡Mira este producto en CoralPrint: ${nom} (${fmt(precioFinal(p))})!`,
    url
  };
  if (navigator.share) {
    navigator.share(datos).catch(() => {});
  } else {
    const tmp = document.createElement('textarea');
    tmp.value = url;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      mostrarToast('🔗 Enlace del producto copiado');
    } catch (e) {
      mostrarToast('⚠️ No se pudo copiar el enlace', true);
    }
    document.body.removeChild(tmp);
  }
}

/* ---------- CARRITO ---------- */
function obtenerSlideActivo(cid){
  const cont = cid ? document.querySelector(`[data-cid="${cid}"]`) : null;
  if (!cont) return 0;
  const slides = cont.querySelectorAll('.slide');
  const idx = [...slides].findIndex(s => s.classList.contains('activo'));
  return idx >= 0 ? idx : 0;
}

function agregar(id, btn, cantidad, cid){
  const p = productos.find(x => x.id === id);
  if (!p) return;
  const q = cantidad || 1;
  // Si el producto usa variantes, detecta la foto visible en el carrusel o lightbox
  let varIdx = 0;
  let variante = '';
  let varImg = null;
  if (p.variantes && Array.isArray(p.imgs) && p.imgs.length > 0) {
    varIdx = obtenerSlideActivo(cid || ('car-' + id));
    const im = p.imgs[varIdx] || p.imgs[0];
    variante = im.tag || `Diseño ${varIdx + 1}`;
    varImg = im.img || null;
  }
  const talla = (Array.isArray(p.tallas) && p.tallas.length > 0)
    ? (tallasSeleccionadas[id] || p.tallas[0])
    : '';
  const tieneCaras = obtenerExtra2Caras(p) > 0;
  const caras = tieneCaras ? (carasSeleccionadas[id] || 1) : 0;
  const lado = (tieneCaras && caras === 1) ? (ladoSeleccionado[id] || 'Delante') : '';
  const carasTxt = tieneCaras ? (caras === 2 ? '2 caras' : `1 cara - ${lado}`) : '';
  const stockDisp = obtenerStock(p, talla);
  if (stockDisp <= 0) {
    mostrarToast(talla ? `❌ Talla ${talla} agotada` : '❌ Este producto está agotado', true);
    return;
  }
  const etiquetaExtra = [variante, talla ? `Talla ${talla}` : '', carasTxt].filter(Boolean).join(', ');
  const key = `${id}${p.variantes ? `-v${varIdx}` : ''}${talla ? `-t${talla}` : ''}${tieneCaras ? `-c${caras}${lado ? `-${lado}` : ''}` : ''}`;
  const usaStockTalla = talla && p.stockTallas && typeof p.stockTallas === 'object';
  const totalEnCarrito = carrito
    .filter(i => i.id === id && (!usaStockTalla || i.talla === talla))
    .reduce((s, i) => s + i.cant, 0);
  if (totalEnCarrito + q > stockDisp) {
    mostrarToast(`⚠️ Solo hay ${stockDisp} unidad(es) en stock${talla ? ` (Talla ${talla})` : ''}`, true);
    return;
  }
  const item = carrito.find(i => (i.key || `${i.id}`) === key);
  if (item) {
    item.cant += q;
  } else {
    carrito.push({ ...p, key, talla, caras, variante: etiquetaExtra, varImg, cant: q });
  }
  actualizar();
  sonar('agregar');
  mostrarToast(`✅ ${q} × agregado${etiquetaExtra ? ` (${etiquetaExtra})` : ''} al carrito`);
  if (btn) {
    const original = btn.innerHTML;
    btn.classList.add('agregado');
    btn.innerHTML = '✅ ¡Agregado!';
    setTimeout(() => { btn.classList.remove('agregado'); btn.innerHTML = original; }, 900);
  }
}

function cambiarCant(key, delta){
  const k = String(key);
  const item = carrito.find(i => (i.key || `${i.id}`) === k);
  if (!item) return;
  const usaStockTalla = item.talla && item.stockTallas && typeof item.stockTallas === 'object';
  const stockDisp = obtenerStock(item, item.talla);
  const totalEnCarrito = carrito
    .filter(i => i.id === item.id && (!usaStockTalla || i.talla === item.talla))
    .reduce((s, i) => s + i.cant, 0);
  if (delta > 0 && totalEnCarrito + delta > stockDisp) {
    mostrarToast(`⚠️ Solo hay ${stockDisp} unidad(es) en stock${item.talla ? ` (Talla ${item.talla})` : ''}`, true);
    return;
  }
  item.cant += delta;
  if (item.cant <= 0) {
    carrito = carrito.filter(i => (i.key || `${i.id}`) !== k);
    sonar('borrar');
  } else {
    sonar(delta > 0 ? 'agregar' : 'borrar');
  }
  actualizar();
}

function eliminar(key){
  const k = String(key);
  carrito = carrito.filter(i => (i.key || `${i.id}`) !== k);
  sonar('borrar');
  actualizar();
}

function actualizar(){
  try {
    localStorage.setItem(CARRITO_KEY, JSON.stringify(carrito));
  } catch (e) {}
  const totalItems = carrito.reduce((s, i) => s + i.cant, 0);
  contadorEl.textContent = totalItems;
  contadorEl.classList.toggle('visible', totalItems > 0);
  if (carrito.length === 0) {
    itemsEl.innerHTML = '<p class="vacio">🛒 Tu carrito está vacío</p>';
  } else {
    itemsEl.innerHTML = carrito.map(i => {
      const nom = obtenerNombre(i) + (i.variante ? ` (${i.variante})` : '');
      const k = i.key || `${i.id}`;
      const rutaImg = i.varImg || (i.imgs && i.imgs[0] && i.imgs[0].img);
      const miniatura = rutaImg
        ? `<img src="${rutaImg}" alt="${nom}" onerror="this.onerror=null;this.parentNode.textContent='${i.emoji}'">`
        : i.emoji;
      return `
      <div class="item">
        <div class="emoji" style="background:${(i.imgs && i.imgs[0] && i.imgs[0].bg) || '#eef'}">${miniatura}</div>
        <div class="det"><h4>${nom}</h4><span>${fmt(precioFinal(i) * i.cant)}</span></div>
        <div class="qty">
          <button onclick="cambiarCant('${k}',-1)">−</button><b>${i.cant}</b>
          <button onclick="cambiarCant('${k}',1)">+</button>
        </div>
        <button class="vaciar" onclick="eliminar('${k}')" title="Quitar">🗑</button>
      </div>`;
    }).join('');
  }
  totalEl.textContent = fmt(carrito.reduce((s, i) => s + precioFinal(i) * i.cant, 0));
}

function abrirCarrito(){ overlay.classList.add('abierto'); }
function cerrarCarrito(){ overlay.classList.remove('abierto'); }

/* ---------- EFECTOS DE SONIDO (WEB AUDIO API) ---------- */
let audioCtxTienda = null;
function sonar(tipo){
  try {
    if (!audioCtxTienda) audioCtxTienda = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtxTienda.state === 'suspended') audioCtxTienda.resume();
    const ahora = audioCtxTienda.currentTime;
    const osc = audioCtxTienda.createOscillator();
    const gain = audioCtxTienda.createGain();
    osc.connect(gain);
    gain.connect(audioCtxTienda.destination);

    if (tipo === 'agregar') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ahora);
      osc.frequency.exponentialRampToValueAtTime(780, ahora + 0.08);
      gain.gain.setValueAtTime(0.14, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.14);
      osc.start(ahora);
      osc.stop(ahora + 0.15);
    } else if (tipo === 'borrar') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, ahora);
      osc.frequency.exponentialRampToValueAtTime(170, ahora + 0.11);
      gain.gain.setValueAtTime(0.12, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.13);
      osc.start(ahora);
      osc.stop(ahora + 0.14);
    } else if (tipo === 'enviar') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const o = audioCtxTienda.createOscillator();
        const g = audioCtxTienda.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, ahora + i * 0.09);
        g.gain.setValueAtTime(0.001, ahora + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.15, ahora + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, ahora + i * 0.09 + 0.25);
        o.connect(g);
        g.connect(audioCtxTienda.destination);
        o.start(ahora + i * 0.09);
        o.stop(ahora + i * 0.09 + 0.26);
      });
    }
  } catch (e) {}
}

function registrarPedido(nombre, telefono, entrega, totalNum){
  const itemsPedido = carrito.map(i => ({
    id: i.id,
    nombre: obtenerNombre(i) + (i.variante ? ` (${i.variante})` : ''),
    cant: i.cant,
    precioFinal: precioFinal(i)
  }));
  const pedido = {
    fecha: new Date().toISOString(),
    cliente: nombre,
    telefono: telefono,
    entrega: entrega || 'Recogida en tienda',
    estado: 'pendiente',
    total: +totalNum.toFixed(2),
    unidades: itemsPedido.reduce((s, i) => s + i.cant, 0),
    items: itemsPedido
  };

  try {
    const historial = JSON.parse(localStorage.getItem('coralprint_pedidos')) || [];
    historial.push(pedido);
    localStorage.setItem('coralprint_pedidos', JSON.stringify(historial));
  } catch (e) {}

  if (typeof FIREBASE_URL !== 'undefined' && FIREBASE_URL) {
    fetch(`${FIREBASE_URL}/pedidos.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pedido),
      keepalive: true
    }).catch(e => console.warn('No se pudo registrar el pedido:', e));
  }
}

function descontarStockCarrito(){
  if (carrito.length === 0) return;
  const cambios = {};
  let guardados = {};
  try { guardados = JSON.parse(localStorage.getItem('coralprint_stock')) || {}; } catch (e) {}

  carrito.forEach(i => {
    const usaStockTalla = i.talla && i.stockTallas && typeof i.stockTallas === 'object';
    const k = usaStockTalla ? `${i.id}_${i.talla}` : String(i.id);
    const actual = obtenerStock(i, i.talla);
    const nuevo = Math.max(0, actual - i.cant);
    stockRemoto[k] = nuevo;
    guardados[k] = nuevo;
    cambios[k] = nuevo;
  });

  localStorage.setItem('coralprint_stock', JSON.stringify(guardados));

  if (typeof FIREBASE_URL !== 'undefined' && FIREBASE_URL && Object.keys(cambios).length > 0) {
    fetch(`${FIREBASE_URL}/stock.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cambios),
      keepalive: true
    }).catch(e => console.warn('No se pudo actualizar stock en Firebase:', e));
  }
}

function enviarWhatsApp(){
  if (carrito.length === 0) { mostrarToast('⚠️ Tu carrito está vacío'); return; }
  const nombre = nombreInput.value.trim();
  if (nombre === '') {
    nombreInput.classList.add('error');
    nombreInput.focus();
    mostrarToast('🙋 Escribe tu nombre para enviar el pedido', true);
    setTimeout(() => nombreInput.classList.remove('error'), 600);
    return;
  }
  const telefono = telefonoInput ? telefonoInput.value.trim() : '';
  const telLimpio = telefono.replace(/\D/g, '');
  if (telLimpio.length < 7) {
    if (telefonoInput) {
      telefonoInput.classList.add('error');
      telefonoInput.focus();
      setTimeout(() => telefonoInput.classList.remove('error'), 600);
    }
    mostrarToast('📱 Escribe un teléfono válido para contactarte', true);
    return;
  }
  nombreInput.classList.remove('error');
  if (telefonoInput) telefonoInput.classList.remove('error');
  const entrega = entregaInput ? entregaInput.value : '';
  const entregaTxt = entrega ? `\n📦 Entrega: *${entrega}*` : '';
  const lineas = carrito.map(i => {
    const pf = precioFinal(i);
    const dto = obtenerDescuento(i);
    const dtoTxt = dto ? ` (dto. -${dto}%)` : '';
    const varTxt = i.variante ? ` (${i.variante})` : '';
    return `• ${i.cant} × ${obtenerNombre(i)}${varTxt}${dtoTxt} — ${fmt(pf * i.cant)}`;
  });
  const totalNum = carrito.reduce((s, i) => s + precioFinal(i) * i.cant, 0);
  const mensaje = `¡Hola CoralPrint! 👋\nSoy *${nombre}* (${telefono})${entregaTxt}\n\nQuiero hacer este pedido:\n\n${lineas.join('\n')}\n\n💰 Total: ${fmt(totalNum)}\n\n¿Me confirman disponibilidad? ¡Gracias!`;
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`, '_blank');

  registrarPedido(nombre, telefono, entrega, totalNum);
  descontarStockCarrito();
  sonar('enviar');
  carrito = [];
  actualizar();
  renderProductos();
  cerrarCarrito();
  mostrarToast('✅ Pedido enviado y stock actualizado');
}

if (nombreInput) {
  nombreInput.addEventListener('keydown', e => { if (e.key === 'Enter') enviarWhatsApp(); });
}
if (telefonoInput) {
  telefonoInput.addEventListener('keydown', e => { if (e.key === 'Enter') enviarWhatsApp(); });
}

/* ---------- WHATSAPP DE SOPORTE / CONSULTA ---------- */
function abrirSoporte(){
  const mensaje = encodeURIComponent('¡Hola CoralPrint! 👋 Tengo una consulta:\n\n');
  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`, '_blank');
}

/* ---------- REDES SOCIALES ---------- */
function cargarRedes(){
  const fb = document.getElementById('btn-fb');
  const ig = document.getElementById('btn-ig');
  const tk = document.getElementById('btn-tk');
  if (typeof REDES !== 'undefined') {
    if (fb && REDES.facebook) fb.href = REDES.facebook;
    if (ig && REDES.instagram) ig.href = REDES.instagram;
    if (tk && REDES.tiktok) tk.href = REDES.tiktok;
  }
}

/* ---------- BOTÓN VOLVER ARRIBA ---------- */
window.addEventListener('scroll', () => {
  if (btnTop) btnTop.classList.toggle('mostrar', window.scrollY > 500);
});
function irArriba(){ window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ---------- TOAST ---------- */
let toastTimer;
function mostrarToast(msg, esError = false){
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.toggle('error', esError);
  toastEl.classList.add('mostrar');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('mostrar'), 2200);
}

/* ---------- INICIO ---------- */
renderProductos();
actualizar();
cargarRedes();
cargarStockFirebase();

// Auto-actualización del catálogo cada 30 segundos sin refrescar el navegador
setInterval(() => {
  if (document.hidden) return;
  const hayModalAbierto = (lightbox && lightbox.classList.contains('abierto')) ||
                          (overlay && overlay.classList.contains('abierto')) ||
                          document.getElementById('overlayFiltros')?.classList.contains('abierto');
  if (!hayModalAbierto) {
    cargarStockFirebase();
  }
}, 30000);

// Si abren un enlace compartido (?prod=ID), abre el producto directamente
try {
  const params = new URLSearchParams(window.location.search);
  const prodParam = parseInt(params.get('prod'), 10);
  if (!isNaN(prodParam)) setTimeout(() => abrirLightbox(prodParam), 300);
  if (params.get('abrirCarrito') === '1') setTimeout(() => abrirCarrito(), 200);
} catch (e) {}