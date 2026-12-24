/* ============================================================================
   PRODUCTOS — CoralPrint
   ----------------------------------------------------------------------------
   👋 ¡Hola! Este es el ÚNICO archivo que necesitas tocar para gestionar tu
   catálogo. No requiere saber programar: solo copia, pega y edita.

   📌 CÓMO AGREGAR UN PRODUCTO NUEVO:
   1. Copia el bloque de ejemplo de abajo (desde { hasta },)
   2. Pégalo al final de la lista, ANTES del ];
   3. Cambia los datos (nombre, precio, categoría, etc.)
   4. ¡Listo! La web se actualiza sola.

   📌 CÓMO EDITAR UN PRODUCTO:
   - nombre : lo que se muestra en la tarjeta
   - precio : número, usa punto para decimales (ej: 9.50)
   - cat    : categoría → 'pers' (Personalizados) | 'prod' (Productos) | 'imp' (Impresiones)
   - badge  : etiqueta  → 'nuevo' | 'vendido' | 'oferta' | 'exclusivo' | null (sin etiqueta)
   - emoji  : ícono que se muestra (puedes cambiarlo por cualquiera: 🎁 👑 ⚽ 🎂 ...)
   - desc   : descripción corta
   - imgs   : imágenes del carrusel. Cada imagen tiene un color de fondo y una
              etiqueta. Cuando tengas FOTOS REALES, reemplaza bg por la ruta:
              {img:"fotos/mug1.jpg", tag:"Frente"}

   ⚠️ IMPORTANTE:
   - No borres las comillas, comas ni llaves { }
   - El último producto NO lleva coma final
   - El id debe ser único (no repetir números)
============================================================================ */

/* ---------- EJEMPLO PARA COPIAR ----------
  {id:99, cat:'pers', nombre:"Nuevo Producto", desc:"Descripción corta aquí.",
   precio:9.99, emoji:"🎁", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#ffd9ec,#ff9ecb)",tag:"Frente"},
         {bg:"linear-gradient(135deg,#ffe9f4,#ffc2de)",tag:"Detalle"}]},
------------------------------------------ */

const WHATSAPP_NUMERO = "521234567890"; // ← TU NÚMERO (código país + número, sin + ni espacios)

const BADGES = {
  nuevo:     {texto:'✨ Nuevo',       cls:'nuevo'},
  vendido:   {texto:'🔥 Más vendido', cls:'vendido'},
  oferta:    {texto:'🏷️ Oferta',      cls:'oferta'},
  exclusivo: {texto:'💎 Exclusivo',   cls:'exclusivo'},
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

  /* ═══════════════ PERSONALIZADOS (cat:'pers') ═══════════════ */

 {id:99, cat:'pers', nombre:"Llavero MD3", desc:"Descripción corta aquí.",
   precio:9.99, emoji:"🎁", badge:'nuevo',
   imgs:[{img:"/img_productos/llavero1.jpg",tag:"Frente"},
         {bg:"linear-gradient(135deg,#ffe9f4,#ffc2de)",tag:"Detalle"}]},

  {id:1,  cat:'pers', nombre:"Taza personalizada 11 oz", desc:"Selecciona tu diseño favorito para personalizarla.", precio:10, emoji:"☕", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#ffd9ec,#ff9ecb)",tag:"Frente"},{bg:"linear-gradient(135deg,#ffe9f4,#ffc2de)",tag:"Lateral"},{bg:"linear-gradient(135deg,#fff0f8,#ffd6ea)",tag:"Detalle"}]},

   

  {id:2,  cat:'pers', nombre:"Camiseta Sublimada", desc:"100% poliéster, colores vibrantes que no se desgastan.", precio:9.50, emoji:"👕", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#dbe9ff,#9ec5ff)",tag:"Frente"},{bg:"linear-gradient(135deg,#e8f1ff,#bcd6ff)",tag:"Espalda"},{bg:"linear-gradient(135deg,#f0f6ff,#cfe2ff)",tag:"Detalle"}]},
  {id:3,  cat:'pers', nombre:"Termo Acero 750 ml", desc:"Acero inoxidable con sublimación de alta definición.", precio:12.00, emoji:"🥤", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#d2fff2,#8ce8cf)",tag:"Frente"},{bg:"linear-gradient(135deg,#e0fff6,#a8efd8)",tag:"Tapa"},{bg:"linear-gradient(135deg,#ecfffa,#c5f5e6)",tag:"Detalle"}]},
  {id:4,  cat:'pers', nombre:"Cojín Personalizado", desc:"Cojín suave 40x40 cm con tu foto o frase favorita.", precio:8.75, emoji:"🛋️", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#fff3c9,#ffe08a)",tag:"Frente"},{bg:"linear-gradient(135deg,#fff8e0,#ffedb3)",tag:"Reverso"},{bg:"linear-gradient(135deg,#fffbe9,#fff3cd)",tag:"Textura"}]},
  {id:6,  cat:'pers', nombre:"Case de Celular", desc:"Funda resistente con tu diseño, todos los modelos.", precio:4.99, emoji:"📱", badge:'oferta',
   imgs:[{bg:"linear-gradient(135deg,#ffe0d1,#ffb59e)",tag:"Frente"},{bg:"linear-gradient(135deg,#ffeade,#ffc9b5)",tag:"Perfil"},{bg:"linear-gradient(135deg,#fff1ea,#ffd9cc)",tag:"Cámara"}]},
  {id:7,  cat:'pers', nombre:"Llavero Acrílico", desc:"Llavero doble cara con forma personalizada.", precio:2.50, emoji:"🔑", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#d6f6ff,#9ee8ff)",tag:"Frente"},{bg:"linear-gradient(135deg,#e4f9ff,#b5edff)",tag:"Reverso"},{bg:"linear-gradient(135deg,#f0fcff,#cdf3ff)",tag:"Brillo"}]},
  {id:8,  cat:'pers', nombre:"Rompecabezas A4", desc:"Rompecabezas 120 piezas con tu foto favorita.", precio:7.25, emoji:"🧩", badge:'exclusivo',
   imgs:[{bg:"linear-gradient(135deg,#ffe3f0,#ffc2dd)",tag:"Completo"},{bg:"linear-gradient(135deg,#ffeef7,#ffd4e6)",tag:"Piezas"},{bg:"linear-gradient(135deg,#fff5fa,#ffe2ef)",tag:"Caja"}]},
  {id:10, cat:'pers', nombre:"Bolsa de Tela", desc:"Bolsa ecológica sublimada, resistente y lavable.", precio:5.50, emoji:"👜", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#fff0d6,#ffd9a3)",tag:"Frente"},{bg:"linear-gradient(135deg,#fff6e8,#ffe4bd)",tag:"Asas"},{bg:"linear-gradient(135deg,#fffaf0,#ffe9ca)",tag:"Interior"}]},
  {id:12, cat:'pers', nombre:"Placa Decorativa", desc:"Placa metálica 20x30 cm para pared, foto o arte.", precio:11.00, emoji:"🖼️", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#f3dcff,#ddaaff)",tag:"Frontal"},{bg:"linear-gradient(135deg,#f8ecff,#e6c8ff)",tag:"Lateral"},{bg:"linear-gradient(135deg,#fcf4ff,#eed7ff)",tag:"Acabado"}]},

  /* ═══════════════ PRODUCTOS DE CATÁLOGO (cat:'prod') ═══════════════ */
  {id:5,  cat:'prod', nombre:"Set Lápices Sublimados x12", desc:"Set escolar con diseños de temporada, listo para regalo.", precio:3.99, emoji:"✏️", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#e6dcff,#c0aaff)",tag:"Set"},{bg:"linear-gradient(135deg,#efe8ff,#d4c4ff)",tag:"Caja"},{bg:"linear-gradient(135deg,#f7f2ff,#e5d9ff)",tag:"Detalle"}]},
  {id:9,  cat:'prod', nombre:"Mouse Pad XL Gamer", desc:"Alfombrilla grande 80x30 cm con diseños gamer prediseñados.", precio:10.50, emoji:"🖱️", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#e2ffe8,#a9f5c0)",tag:"Vista"},{bg:"linear-gradient(135deg,#edfff2,#c2f7d4)",tag:"Base"},{bg:"linear-gradient(135deg,#f4fff7,#d5fae2)",tag:"Borde"}]},
  {id:11, cat:'prod', nombre:"Botella Deportiva Pro", desc:"Botella 600 ml con tapa deportiva, colores de catálogo.", precio:7.99, emoji:"🏺", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#dce7ff,#b3ccff)",tag:"Frente"},{bg:"linear-gradient(135deg,#e9efff,#c9d9ff)",tag:"Tapa"},{bg:"linear-gradient(135deg,#f2f6ff,#dbe6ff)",tag:"Base"}]},
  {id:13, cat:'prod', nombre:"Taza Blanca Clásica", desc:"Taza cerámica 11 oz con diseños de temporada.", precio:4.50, emoji:"🍵", badge:'oferta',
   imgs:[{bg:"linear-gradient(135deg,#ffe9e0,#ffc9b8)",tag:"Frente"},{bg:"linear-gradient(135deg,#fff1ea,#ffd9ce)",tag:"Asa"},{bg:"linear-gradient(135deg,#fff8f4,#ffe4db)",tag:"Base"}]},
  {id:14, cat:'prod', nombre:"Gorra Sublimada", desc:"Gorra con frente personalizado, ajuste universal.", precio:6.50, emoji:"🧢", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#e0f4ff,#a8dcff)",tag:"Frente"},{bg:"linear-gradient(135deg,#ecf8ff,#c3e6ff)",tag:"Perfil"},{bg:"linear-gradient(135deg,#f4fbff,#d6eeff)",tag:"Ajuste"}]},
  {id:15, cat:'prod', nombre:"Delantal de Cocina", desc:"Delantal poliéster con diseños divertidos de cocina.", precio:7.00, emoji:"🍳", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#fff0f0,#ffc9c9)",tag:"Frente"},{bg:"linear-gradient(135deg,#fff6f6,#ffdada)",tag:"Bolsillo"},{bg:"linear-gradient(135deg,#fffafa,#ffe7e7)",tag:"Correa"}]},

  /* ═══════════════ IMPRESIONES (cat:'imp') ═══════════════ */
  {id:20, cat:'imp', nombre:"Impresión 10×15 cm", desc:"Foto clásica brillante o mate, alta resolución.", precio:0.25, emoji:"🖼️", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#fdf3d7,#fbe6a9)",tag:"10×15"},{bg:"linear-gradient(135deg,#fef9e7,#fdf0c4)",tag:"Brillante"},{bg:"linear-gradient(135deg,#fffdf2,#fef6da)",tag:"Mate"}]},
  {id:21, cat:'imp', nombre:"Impresión 13×18 cm", desc:"Formato medio ideal para retratos y regalos.", precio:0.50, emoji:"🖼️", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#e8f4fd,#c2e2fa)",tag:"13×18"},{bg:"linear-gradient(135deg,#f0f8fe,#d5ebfc)",tag:"Papel"},{bg:"linear-gradient(135deg,#f7fbff,#e3f2fd)",tag:"Color"}]},
  {id:22, cat:'imp', nombre:"Impresión 15×21 cm", desc:"Formato A5, perfecto para álbumes y marcos.", precio:0.80, emoji:"🖼️", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#efe8ff,#d3c4ff)",tag:"15×21"},{bg:"linear-gradient(135deg,#f6f1ff,#e2d6ff)",tag:"A5"},{bg:"linear-gradient(135deg,#fbf8ff,#ece2ff)",tag:"Marco"}]},
  {id:23, cat:'imp', nombre:"Impresión 20×25 cm", desc:"Formato destacado para decoración y regalos.", precio:1.50, emoji:"🖼️", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#e0f7ef,#b8ecd9)",tag:"20×25"},{bg:"linear-gradient(135deg,#ebfaf4,#cbf1e4)",tag:"Detalle"},{bg:"linear-gradient(135deg,#f3fdf9,#ddf6ec)",tag:"Color"}]},
  {id:24, cat:'imp', nombre:"Impresión 30×40 cm", desc:"Gran formato para pared, calidad fotográfica.", precio:3.50, emoji:"🖼️", badge:null,
   imgs:[{bg:"linear-gradient(135deg,#ffe8f0,#ffc4da)",tag:"30×40"},{bg:"linear-gradient(135deg,#fff0f6,#ffd6e6)",tag:"Poster"},{bg:"linear-gradient(135deg,#fff7fb,#ffe3ef)",tag:"HD"}]},
  {id:25, cat:'imp', nombre:"Impresión A4", desc:"Formato carta completo, documentos o fotos grandes.", precio:2.00, emoji:"📄", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#e4ecff,#c3d4ff)",tag:"A4"},{bg:"linear-gradient(135deg,#eef3ff,#d5e1ff)",tag:"Foto"},{bg:"linear-gradient(135deg,#f5f8ff,#e2ebff)",tag:"Doc"}]},
  {id:26, cat:'imp', nombre:"Impresión A3", desc:"Máximo formato disponible, impacto visual total.", precio:5.00, emoji:"📄", badge:'exclusivo',
   imgs:[{bg:"linear-gradient(135deg,#f5e0ff,#e0b3ff)",tag:"A3"},{bg:"linear-gradient(135deg,#f9ecff,#ecd0ff)",tag:"Gran fmt."},{bg:"linear-gradient(135deg,#fdf5ff,#f3e2ff)",tag:"Calidad"}]},
  {id:27, cat:'imp', nombre:"Restauración de Fotos", desc:"Recuperamos tus fotos dañadas, viejas o borrosas.", precio:8.00, emoji:"🛠️", badge:'exclusivo',
   imgs:[{bg:"linear-gradient(135deg,#fdeacc,#fad79a)",tag:"Antes"},{bg:"linear-gradient(135deg,#fdf1d8,#fce7b8)",tag:"Después"},{bg:"linear-gradient(135deg,#fef8ec,#fdeecf)",tag:"Digital"}]},
  {id:28, cat:'imp', nombre:"Foto Carnet Pasaporte", desc:"Set de 4 fotos con especificaciones oficiales.", precio:3.00, emoji:"🪪", badge:'vendido',
   imgs:[{bg:"linear-gradient(135deg,#d7f0ff,#a5ddff)",tag:"Pasaporte"},{bg:"linear-gradient(135deg,#e5f5ff,#c4e7ff)",tag:"Set x4"},{bg:"linear-gradient(135deg,#f0f9ff,#d6efff)",tag:"Oficial"}]},
  {id:29, cat:'imp', nombre:"Foto Carnet Visado", desc:"Fotos para visa americana y trámites migratorios.", precio:3.50, emoji:"✈️", badge:'nuevo',
   imgs:[{bg:"linear-gradient(135deg,#dde8ff,#b3c8ff)",tag:"Visado"},{bg:"linear-gradient(135deg,#e9f0ff,#cbdaff)",tag:"Set x4"},{bg:"linear-gradient(135deg,#f2f6ff,#dde7ff)",tag:"50×50mm"}]},

  /* ← AGREGA TUS NUEVOS PRODUCTOS AQUÍ (copia el ejemplo del inicio del archivo) */
];