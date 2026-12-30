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
  facebook:  "https://www.facebook.com/coralprint.oficial",
  instagram: "https://www.instagram.com/coralprint.oficial/",
  tiktok:    "https://www.tiktok.com/@coralprint.oficial"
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
  {id:100, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'',
   imgs:[{img:"img_productos/llav01.webp",tag:""},
         {img:"img_productos/llav01a.webp",tag:""}]},
  {id:101, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'',
   imgs:[{img:"img_productos/llav02.webp",tag:""},
         {img:"img_productos/llav02a.webp",tag:""}]},
  {id:102, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'',
   imgs:[{img:"img_productos/llav03.webp",tag:""},
         {img:"img_productos/llav03a.webp",tag:""}]},
  {id:103, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'',
   imgs:[{img:"img_productos/llav04.webp",tag:""},
         {img:"img_productos/llav04a.webp",tag:""}]},
  {id:104, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'',
   imgs:[{img:"img_productos/llav05.webp",tag:""},
         {img:"img_productos/llav05a.webp",tag:""}]},
  {id:105, cat:'pers', nombre:"Llavero MD3 Redondo", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'exclusivo',
   imgs:[{img:"img_productos/llav06.webp",tag:""},
         {img:"img_productos/llav06a.webp",tag:""}]},
  {id:106, cat:'pers', nombre:"Llavero MD3 corazón", desc:"Descripción corta aquí.", precio:9.99, stock:0, emoji:"🔑", badge:'exclusivo',
   imgs:[{img:"img_productos/llav07.webp",tag:""},
         {img:"img_productos/llav07a.webp",tag:""}]},

  /* ═══════════════ 150–199 · ☕ TAZAS ═══════════════ */
  {id:150, cat:'pers', nombre:"Taza blanca para sublimación - Calidad Premium", desc:"Descripción corta aquí.", precio:8, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tz1.webp",tag:""},
         {img:"img_productos/tz/tz1a.webp",tag:""}]},
  {id:151, cat:'pers', nombre:"Taza sublimable con interior y asa color - Azul", desc:"Descripción corta aquí.", precio:10, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzazul1.webp",tag:""},
         {img:"img_productos/tz/tzazul1a.webp",tag:""}]},
  {id:152, cat:'pers', nombre:"Taza sublimable con interior y asa color - rosa", desc:"Descripción corta aquí.", precio:10, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzrosa1.webp",tag:""},
         {img:"img_productos/tz/tzrosa1a.webp",tag:""}]},
  {id:153, cat:'pers', nombre:"Taza sublimable con interior y asa color - rojo", desc:"Descripción corta aquí.", precio:10, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzrojo1.webp",tag:""},
         {img:"img_productos/tz/tzrojo1a.webp",tag:""}]},
  {id:154, cat:'pers', nombre:"Taza sublimable con interior y asa color - amarillo", desc:"Descripción corta aquí.", precio:10, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzamarillo1.webp",tag:""},
         {img:"img_productos/tz/tzamarillo1a.webp",tag:""}]},
  {id:155, cat:'pers', nombre:"Taza mágica sublimable - Mate", desc:"Descripción corta aquí.", precio:12, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzm1.webp",tag:""},
         {img:"img_productos/tz/tzm1a.webp",tag:""}]},
  {id:156, cat:'pers', nombre:"Taza mágica sublimable - brillo", desc:"Descripción corta aquí.", precio:12, stock:0, emoji:"☕", badge:'',
   imgs:[{img:"img_productos/tz/tzb1.webp",tag:""},
         {img:"img_productos/tz/tzb1a.webp",tag:""}]},

  /* ═══════════════ 200–249 · 👕 CAMISETAS, GORRAS Y TEXTIL ═══════════════ */
  // Pega aquí tu textil (id: 200, 201, 202...)
  {id:200, cat:'pers', nombre:"Camiseta blanca personalizada", desc:"100% poliester, sublimación a todo color.", precio:12.00, stock:20, emoji:"👕", badge:'nuevo',
   tallas:['S','M','L','XL'],
   stockTallas:{S:5, M:0, L:8, XL:7},
   extra2Caras: 4, // ← Suplemento por 2 caras (+€4.00)
   imgs:[{img:"img_productos/camiseta/camiseta1.webp",tag:"Frente"},
         {img:"img_productos/camiseta/camiseta2.webp",tag:"Espalda"}]},

  /* ═══════════════ 250–299 · 🥤 TERMOS Y BOTELLAS ═══════════════ */
  // Pega aquí tus termos y botellas (id: 250, 251, 252...)

  /* ═══════════════ 300–349 · 🛋️ HOGAR Y DECORACIÓN ═══════════════ */
  {id:302, cat:'prod', variantes:false, nombre:"Portafotos corazón con corazones ", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/portafoto/01.webp",tag:""}]},
  {id:301, cat:'prod', variantes:false, nombre:"Bola de nieve con foto - Corazones rojos", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/portafoto/02.webp",tag:""}]},
  {id:300, cat:'prod', variantes:false, nombre:"Marco fotos ETERNAL 10x15 vertical", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/portafoto/03.webp",tag:""}]},
   
//fotopanel)
   {id:303, cat:'prod', variantes:false, nombre:"Fotopanel cristal esmerilado sublimable - 18x23cm", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/fotopanel/01.webp",tag:""},
         {img:"img_productos/fotopanel/01a.webp",tag:""}]},

   {id:304, cat:'prod', variantes:false, nombre:"Fotopanel de aluminio sublimable 10x15cm ", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/fotopanel/02.webp",tag:""},
         {img:"img_productos/fotopanel/02a.webp",tag:""}]},

   {id:305, cat:'prod', variantes:false, nombre:"Fotopanel pizarra sublimable - Rectangular 15x20cm Brillo", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/fotopanel/03.webp",tag:""},
         {img:"img_productos/fotopanel/03a.webp",tag:""}]},

   {id:306, cat:'prod', variantes:false, nombre:"Fotopanel pizarra sublimable - Corazón 15x15cm ", desc:"Descripción corta aquí.", precio:0, stock:0, emoji:"🛋️", badge:'',
   imgs:[{img:"img_productos/fotopanel/04.webp",tag:""},
         {img:"img_productos/fotopanel/04a.webp",tag:""}]},
,

  /* ═══════════════ 350–399 · 👜 BOLSOS Y ACCESORIOS ═══════════════ */
  // Pega aquí bolsos y accesorios (id: 350, 351, 352...)

  /* ═══════════════ 400–449 · 📱 TECH Y OFICINA ═══════════════ */
  // Pega aquí tech y oficina (id: 400, 401, 402...)

  /* ═══════════════ 450–499 · 🧲 IMANES Y OTROS ═══════════════ */
  {id:450, cat:'pers', variantes:true, nombre:"Imán decorativo 10x15", desc:"Elige tu diseño deslizando las fotos.", precio:0, stock:0, emoji:"🧲", badge:'',
   imgs:[{img:"img_productos/iman/01.webp",tag:"Diseño 1"},
         {img:"img_productos/iman/02.webp",tag:"Diseño 2"},
         {img:"img_productos/iman/03.webp",tag:"Diseño 3"}]},
  {id:451, cat:'pers', variantes:true, nombre:"Imán decorativo A4", desc:"Elige tu diseño deslizando las fotos.", precio:0, stock:0, emoji:"🧲", badge:'',
   imgs:[{img:"img_productos/iman/04.webp",tag:"Diseño 4"},
         {img:"img_productos/iman/05.webp",tag:"Diseño 5"},
         {img:"img_productos/iman/06.webp",tag:"Diseño 6"},
         {img:"img_productos/iman/07.webp",tag:"Diseño 7"}]},

  /* ═══════════════ 900–949 · 🖨️ IMPRESIONES Y CARNETS ═══════════════ */
  // Pega aquí impresiones y carnets (id: 900, 901, 902...)

];