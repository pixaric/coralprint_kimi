/* ============================================================================
   PRODUCTOS — CoralPrint
   ----------------------------------------------------------------------------
   👋 ¡Hola! Este es el ÚNICO archivo que necesitas tocar para gestionar tu
   catálogo. No requiere saber programar: solo copia, pega y edita.
============================================================================ */

const WHATSAPP_NUMERO = "34684788438"; // ← TU NÚMERO (código país + número, sin + ni espacios)

// 🔥 URL de Firebase Realtime Database (sin barra al final)
// Déjala vacía ("") si todavía no la creaste y seguirá usando localStorage
const FIREBASE_URL = "https://coralprint-default-rtdb.europe-west1.firebasedatabase.app";
const FIREBASE_API_KEY = "AIzaSyBCOcmrq143FEwBas4A4wwz5Lj_HQ89T5w";

// Enlaces de tus redes sociales
const REDES = {
  facebook: "https://facebook.com/", // ← Pon tu enlace real de Facebook aquí
  tiktok:   "https://tiktok.com/"    // ← Pon tu enlace real de TikTok aquí
};

const BADGES = {
  nuevo:        {texto:'✨ Nuevo',        cls:'nuevo'},
  vendido:      {texto:'🔥 Más vendido',  cls:'vendido'},
  oferta:       {texto:'🏷️ Oferta',       cls:'oferta'},
  exclusivo:    {texto:'💎 Exclusivo',    cls:'exclusivo'},
  proximamente: {texto:'⏳ Próximamente', cls:'proximamente'},
};

const INFO_CATS = {
  pers:{titulo:'✏️ Personalizados', sub:'Artículos que personalizas con tu foto o diseño',
         hero:'Productos personalizados con tus diseños en colores reales. Haz clic en cualquier imagen para verla grande.'},
  prod:{titulo:'📦 Productos', sub:'Artículos de catálogo listos para regalar o usar',
         hero:'Productos de catálogo con diseños exclusivos CoralPrint. Haz clic en cualquier imagen para verla grande.'},
  imp: {titulo:'🖨️ Impresiones', sub:'Impresión fotográfica profesional desde 10×15 hasta A3, restauración y carnets',
         hero:'Impresión profesional de fotos desde 10×15 hasta A3, restauración de fotos antiguas y carnets para pasaporte y visado.'},
};

const productos = [

  /* ═══════════════ 100–149 · 🔑 LLAVEROS ═══════════════ */
  {id:100, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:101, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:102, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:103, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:104, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:105, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'exclusivo',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:106, cat:'pers', nombre:"Llavero MD3 corazón", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'exclusivo',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  

  /* ═══════════════ 150–199 · ☕ TAZAS ═══════════════ */
  // Pega aquí tus tazas (id: 150, 151, 152...)
{id:150, cat:'pers', nombre:"Taza blanca para sublimación - Calidad Premium", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:151, cat:'pers', nombre:"Taza sublimable con interior y asa color - Azul", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:152, cat:'pers', nombre:"Taza sublimable con interior y asa color - rosa", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:153, cat:'pers', nombre:"Taza sublimable con interior y asa color - rojo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:154, cat:'pers', nombre:"Taza sublimable con interior y asa color - amarillo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:155, cat:'pers', nombre:"Taza mágica sublimable - Mate", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:156, cat:'pers', nombre:"Taza mágica sublimable - brillo", desc:"Descripción corta aquí.", precio:9.99, stock:12, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},


  /* ═══════════════ 200–249 · 👕 CAMISETAS, GORRAS Y TEXTIL ═══════════════ */
  // Pega aquí tu textil (id: 200, 201, 202...)

  /* ═══════════════ 250–299 · 🥤 TERMOS Y BOTELLAS ═══════════════ */
  // Pega aquí tus termos y botellas (id: 250, 251, 252...)

  /* ═══════════════ 300–349 · 🛋️ HOGAR Y DECORACIÓN ═══════════════ */
  // Pega aquí hogar y decoración (id: 300, 301, 302...)
  {id:300, cat:'prod', nombre:"Portafotos corazón con corazones", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:301, cat:'prod', nombre:"Bola de nieve con foto - Corazones rojos", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  {id:302, cat:'prod', nombre:"Marco fotos ETERNAL 10x15 vertical", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🎁", badge:'',
   imgs:[{img:"img_productos/llavero1.jpg",tag:"Frente"},
         {img:"img_productos/llavero2.jpg",tag:"Detalle"}]},
  /* ═══════════════ 350–399 · 👜 BOLSOS Y ACCESORIOS ═══════════════ */
  // Pega aquí bolsos y accesorios (id: 350, 351, 352...)

  /* ═══════════════ 400–449 · 📱 TECH Y OFICINA ═══════════════ */
  // Pega aquí tech y oficina (id: 400, 401, 402...)

  /* ═══════════════ 450–499 · 🧲 IMANES Y OTROS ═══════════════ */
  // Pega aquí imanes y otros (id: 450, 451, 452...)

  /* ═══════════════ 900–949 · 🖨️ IMPRESIONES Y CARNETS ═══════════════ */
  // Pega aquí impresiones y carnets (id: 900, 901, 902...)

];