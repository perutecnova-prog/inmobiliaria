/**
 * Config.gs — Esquema de hojas, inicialización, Drive (carpetas por vendedor), seguridad,
 * sesiones, roles, LockService, auditoría y configuración general.
 * Sistema Integral Inmobiliario · Google Apps Script
 *
 * PRIMER USO: ejecutar setup() desde el editor (ver el log para credenciales del administrador),
 * luego installTriggers(), y desplegar como Aplicación web.
 */

var APP = {
  NAME: 'Sistema Integral Inmobiliario',
  VERSION: '1.0.0',
  SESSION_TTL: 21600,        // 6 h (máximo de CacheService)
  PBKDF_ITER: 1500,
  MAX_LOGIN_FAILS: 5,
  LOCK_MINUTES: 15,
  ROOT_FOLDER: 'INMOBILIARIA_SISTEMA',
  MAX_FILE_BYTES: 15 * 1024 * 1024,
  PAGE_SIZE: 50
};

var SELLER_SUBFOLDERS = ['VOUCHERS', 'IMAGENES', 'DOCUMENTOS', 'CONTRATOS', 'OTROS'];

var SCHEMA = {
  USUARIOS: ['ID_USUARIO', 'NOMBRE_COMPLETO', 'CORREO', 'TELEFONO', 'ROL', 'PASSWORD_HASH', 'SALT', 'PORCENTAJE_COMISION', 'ID_CARPETA_DRIVE', 'RECIBE_INFORMES', 'ESTADO', 'FECHA_REGISTRO', 'ULTIMO_ACCESO', 'DEBE_CAMBIAR_CLAVE'],
  PROYECTOS: ['ID_PROYECTO', 'NOMBRE', 'DESCRIPCION', 'DIRECCION', 'DEPARTAMENTO', 'PROVINCIA', 'DISTRITO', 'LATITUD', 'LONGITUD', 'IMAGEN_PRINCIPAL', 'GALERIA_FOTOGRAFICA', 'VIDEOS', 'AUDIOS', 'PLANO', 'DOCUMENTOS', 'ID_VENDEDOR_ASIGNADO', 'DESTACADO', 'ESTADO', 'FECHA_REGISTRO', 'SUNARP', 'TITULO_INDEPENDIZADO', 'PARTIDA_REGISTRAL'],
  LOTES: ['ID_LOTE', 'ID_PROYECTO', 'CODIGO_LOTE', 'MANZANA', 'NUMERO', 'AREA_M2', 'PRECIO', 'MONEDA', 'DESCRIPCION', 'LATITUD', 'LONGITUD', 'FOTOGRAFIAS', 'VIDEO', 'AUDIO', 'DOCUMENTOS', 'ID_VENDEDOR_ASIGNADO', 'ESTADO', 'MOTIVO_BLOQUEO', 'BLOQUEADO_POR', 'FECHA_ESTADO', 'FECHA_REGISTRO', 'PRECIO_CUOTAS', 'PRECIO_NEGOCIABLE', 'CUOTA_INICIAL', 'CUOTAS_MESES'],
  MULTIMEDIA: ['ID_MULTIMEDIA', 'TIPO_ENTIDAD', 'ID_ENTIDAD', 'TIPO', 'NOMBRE', 'ID_ARCHIVO_DRIVE', 'URL', 'MIME', 'ES_PUBLICO', 'ID_SUBIDO_POR', 'SUBCARPETA', 'ESTADO', 'FECHA'],
  CLIENTES: ['ID_CLIENTE', 'NOMBRE_COMPLETO', 'DNI', 'TELEFONO', 'CORREO', 'DIRECCION', 'ID_VENDEDOR', 'FECHA_REGISTRO', 'OBSERVACIONES', 'ESTADO'],
  SEPARACIONES: ['ID_SEPARACION', 'CODIGO_SEPARACION', 'ID_CLIENTE', 'ID_PROYECTO', 'ID_LOTE', 'ID_VENDEDOR', 'PRECIO', 'MONEDA', 'IMPORTE_SEPARACION', 'FECHA', 'VIGENCIA', 'CONDICIONES', 'ESTADO', 'FECHA_CAMBIO_ESTADO', 'MOTIVO_ESTADO'],
  VENTAS: ['ID_VENTA', 'CODIGO_VENTA', 'ID_CLIENTE', 'ID_PROYECTO', 'ID_LOTE', 'ID_VENDEDOR', 'ID_SEPARACION', 'PRECIO_TOTAL', 'MONEDA', 'MODALIDAD', 'NUMERO_CUOTAS', 'MONTO_INICIAL', 'FECHA_VENTA', 'TOTAL_PAGADO_APROBADO', 'SALDO_PENDIENTE', 'PORCENTAJE_COMISION_HIST', 'ESTADO_VENTA', 'FECHA_ANULACION', 'MOTIVO_ANULACION'],
  PAGOS: ['ID_PAGO', 'ID_VENTA', 'ID_SEPARACION', 'ID_CLIENTE', 'ID_PROYECTO', 'ID_LOTE', 'ID_VENDEDOR', 'BANCO', 'NUMERO_OPERACION', 'FECHA_OPERACION', 'MONTO', 'MONEDA', 'TIPO_PAGO', 'QR_CONTENIDO', 'QR_IDENTIFICADOR', 'ARCHIVO_VOUCHER', 'HASH_COMPROBANTE', 'ID_COMPROBANTE', 'REFERENCIA', 'ESTADO_VALIDACION', 'ADMIN_VALIDACION', 'FECHA_VALIDACION', 'OBSERVACIONES', 'FECHA_REGISTRO'],
  COMPROBANTES: ['ID_COMPROBANTE', 'ID_PAGO', 'ID_VENDEDOR', 'ID_ARCHIVO_DRIVE', 'NOMBRE_ARCHIVO', 'MIME', 'HASH_ARCHIVO', 'QR_CONTENIDO', 'QR_IDENTIFICADOR', 'OCR_TEXTO', 'ESTADO', 'DUPLICADO_DE', 'FECHA_REGISTRO', 'ID_ADMIN', 'FECHA_VALIDACION', 'OBSERVACIONES'],
  COMISIONES: ['ID_COMISION', 'ID_VENTA', 'ID_VENDEDOR', 'MONEDA', 'PRECIO_TOTAL', 'PORCENTAJE', 'MONTO_COMISION', 'ESTADO', 'FECHA_REGISTRO', 'FECHA_HABILITACION', 'ID_LIQUIDACION'],
  LIQUIDACIONES: ['ID_LIQUIDACION', 'ID_VENDEDOR', 'MONEDA', 'TOTAL', 'IDS_COMISIONES', 'ESTADO', 'ID_ADMIN', 'FECHA', 'FECHA_PAGO', 'REFERENCIA_PAGO', 'OBSERVACIONES'],
  BANCOS: ['ID_BANCO', 'NOMBRE', 'CODIGO', 'ESTADO'],
  CONTRATOS: ['ID_CONTRATO', 'ID_VENTA', 'ID_CLIENTE', 'ID_LOTE', 'ID_VENDEDOR', 'ID_ARCHIVO_DRIVE', 'NOMBRE_ARCHIVO', 'FECHA', 'ESTADO', 'OBSERVACIONES'],
  ACTIVIDADES_VENDEDORES: ['ID_ACTIVIDAD', 'ID_VENDEDOR', 'TIPO_ACTIVIDAD', 'DESCRIPCION', 'ID_CLIENTE', 'ID_PROYECTO', 'ID_LOTE', 'ID_OPERACION', 'FECHA_HORA', 'RESULTADO', 'ESTADO', 'OBSERVACIONES', 'ORIGEN_REGISTRO', 'CLAVE_UNICA'],
  CONTACTOS_WHATSAPP: ['ID_CONTACTO', 'ID_VENDEDOR', 'NOMBRE_VENDEDOR', 'CODIGO_PAIS', 'NUMERO_WHATSAPP', 'MENSAJE_PREDETERMINADO', 'ES_PUBLICO', 'ESTADO', 'FECHA_REGISTRO'],
  INTERACCIONES_WHATSAPP: ['ID_INTERACCION', 'FECHA_HORA', 'ID_PROYECTO', 'ID_LOTE', 'ID_VENDEDOR', 'ID_CONTACTO', 'TIPO_BOTON', 'DATOS'],
  NOTIFICACIONES: ['ID_NOTIFICACION', 'ID_OPERACION', 'TIPO_OPERACION', 'ID_DESTINATARIO', 'CORREO_DESTINATARIO', 'TIPO_DESTINATARIO', 'ASUNTO', 'FECHA_ENVIO', 'ESTADO_ENVIO', 'ERROR_ENVIO', 'ID_ARCHIVO_PDF', 'CLAVE_IDEMPOTENCIA', 'CUERPO', 'INTENTOS'],
  CONFIGURACION: ['CLAVE', 'VALOR', 'DESCRIPCION', 'FECHA_ACTUALIZACION'],
  AUDITORIA: ['ID_AUDITORIA', 'FECHA_HORA', 'ID_USUARIO', 'ROL', 'ACCION', 'ENTIDAD', 'ID_ENTIDAD', 'DETALLE', 'RESULTADO'],
  IA_CONFIG: ['CLAVE', 'VALOR', 'FECHA_ACTUALIZACION'],
  IA_CONVERSACIONES: ['ID_CONVERSACION', 'ID_USUARIO', 'TITULO', 'FECHA_CREACION', 'ESTADO'],
  IA_MENSAJES: ['ID_MENSAJE', 'ID_CONVERSACION', 'ROL', 'CONTENIDO', 'FECHA_HORA', 'TOKENS'],
  IA_ACCIONES: ['ID_ACCION', 'ID_CONVERSACION', 'TIPO_ACCION', 'PARAMETROS', 'RESUMEN', 'TOKEN_CONFIRMACION', 'EXPIRA', 'ESTADO', 'ID_ADMIN', 'FECHA_CREACION', 'FECHA_EJECUCION', 'RESULTADO'],
  IA_AUDITORIA: ['ID_IA_AUDITORIA', 'FECHA_HORA', 'ID_USUARIO', 'EVENTO', 'DETALLE'],
  IA_REPORTES: ['ID_REPORTE', 'ID_USUARIO', 'TIPO', 'PERIODO', 'CONTENIDO', 'FECHA'],
  IA_USO: ['ID_USO', 'FECHA_HORA', 'ID_USUARIO', 'MODELO', 'TOKENS_PROMPT', 'TOKENS_RESPUESTA', 'TOKENS_TOTAL', 'ESTADO'],
  PLANOS_INTERACTIVOS: ['ID_PLANO', 'ID_PROYECTO', 'ID_ARCHIVO_DRIVE', 'IMAGEN_URL', 'ANCHO', 'ALTO', 'POLIGONOS', 'ES_PUBLICO', 'ID_USUARIO', 'FECHA_ACTUALIZACION'],
  VISITAS: ['ID_VISITANTE', 'COD_PAIS', 'PAIS', 'DISPOSITIVO', 'PRIMERA_VISITA', 'ULTIMA_VISITA', 'N_VISITAS'],
  CALENDARIO: ['ID_EVENTO', 'TITULO', 'DESCRIPCION', 'NOTA_INTERNA', 'ID_PROYECTO', 'FECHA_INICIO', 'FECHA_FIN', 'TODO_EL_DIA', 'HORA_INICIO', 'HORA_FIN', 'TIPO', 'MOSTRAR_TITULO', 'COLOR', 'ID_USUARIO', 'FECHA_REGISTRO', 'FECHA_ACTUALIZACION', 'ESTADO', 'ORIGEN', 'CONTACTO']
};

// Columnas que deben conservar ceros a la izquierda / texto literal.
var TEXT_COLS = { DNI: 1, TELEFONO: 1, NUMERO_WHATSAPP: 1, CODIGO_PAIS: 1, NUMERO_OPERACION: 1, NUMERO: 1, MANZANA: 1, CODIGO_LOTE: 1, QR_IDENTIFICADOR: 1, REFERENCIA: 1, REFERENCIA_PAGO: 1, FECHA_INICIO: 1, FECHA_FIN: 1, HORA_INICIO: 1, HORA_FIN: 1 };

var DEFAULT_CONFIG = [
  ['NOMBRE_EMPRESA', 'Mi Inmobiliaria', 'Nombre comercial'],
  ['LOGO_URL', '', 'URL pública del logotipo (https)'],
  ['SLOGAN_SISTEMA', 'Gestión inmobiliaria', 'Subtítulo bajo el nombre del sistema (menú, cabecera y login)'],
  ['COLOR_PRINCIPAL', '#6c5ce7', 'Color principal del sistema (hex, ej. #6c5ce7)'],
  ['LOGIN_TITULO', 'Bienvenido', 'Título del formulario de inicio de sesión'],
  ['LOGIN_SUBTITULO', 'Ingresa con tu correo y contraseña', 'Subtítulo del formulario de inicio de sesión'],
  ['LOGIN_LEMA', 'Gestiona proyectos, ventas y comisiones en un solo lugar', 'Título grande del login'],
  ['LOGIN_DESCRIPCION', 'Plataforma para administradores y vendedores.', 'Texto bajo el título grande del login'],
  ['LOGIN_FONDO_URL', '', 'Imagen de fondo del login (https). Vacío = fondo animado por defecto'],
  ['LOGIN_DESENFOQUE', '12', 'Desenfoque del fondo del login en px (0 a 30)'],
  ['RAZON_SOCIAL', '', 'Razón social (se muestra en el pie de la página pública)'],
  ['RUC_EMPRESA', '', 'RUC de la empresa (11 dígitos)'],
  ['DIRECCION_EMPRESA', '', 'Dirección de la oficina'],
  ['TELEFONO_EMPRESA', '', 'Teléfono de contacto'],
  ['CORREO_EMPRESA', '', 'Correo de contacto'],
  ['ANIOS_EXPERIENCIA', '', 'Años de experiencia (opcional, se muestra en el inicio)'],
  ['URL_SITIO_WEB', '', 'Dirección pública de la página web (ej. https://tu-inmobiliaria.vercel.app). Se usa en el código QR del banner. Vacío = enlace de Apps Script'],
  ['URL_FACEBOOK', '', 'Enlace de Facebook (https)'],
  ['URL_INSTAGRAM', '', 'Enlace de Instagram (https)'],
  ['URL_TIKTOK', '', 'Enlace de TikTok (https)'],
  ['URL_YOUTUBE', '', 'Enlace de YouTube (https)'],
  ['URL_LIBRO_RECLAMACIONES', '', 'Enlace al Libro de Reclamaciones (https)'],
  ['FRASE_PIE', 'Documento generado por el Sistema Integral Inmobiliario', 'Pie institucional de PDFs y correos'],
  ['WHATSAPP_MENSAJE_GENERAL', 'Hola, estoy interesado en sus terrenos. ¿Podría brindarme más información?', 'Mensaje del WhatsApp general'],
  ['TIPO_CAMBIO_USD_PEN', '', 'Tipo de cambio USD→PEN. Vacío = no se muestran equivalentes. Con TIPO CAMBIO AUTO = SI se actualiza solo desde internet'],
  ['TIPO_CAMBIO_AUTO', 'SI', 'SI = el tipo de cambio USD→PEN se actualiza solo desde internet cada 6 horas (reemplaza el valor escrito a mano). NO = se usa el valor que usted escriba'],
  ['VIGENCIA_SEPARACION_DIAS', '7', 'Vigencia por defecto de separaciones (días)'],
  ['SEPARACION_CONFIRMACION', 'AUTOMATICA', 'AUTOMATICA o ADMIN (requiere confirmación del administrador)'],
  ['CONDICIONES_SEPARACION', 'La separación reserva el lote durante la vigencia indicada. Vencida la vigencia, el lote se libera.', 'Texto por defecto de condiciones'],
  ['CONSULTAS_LOTES_SEPARADOS', 'SI', 'Mostrar botones de WhatsApp en lotes SEPARADOS'],
  ['CONSULTAS_LOTES_VENDIDOS', 'NO', 'Mostrar botones de WhatsApp en lotes VENDIDOS'],
  ['CONSULTAS_LOTES_BLOQUEADOS', 'NO', 'Mostrar botones de WhatsApp en lotes BLOQUEADOS'],
  ['INFORMES_VENDEDORES_HABILITADOS', 'NO', 'SI permite enviar a cada vendedor SU propio informe (además requiere RECIBE_INFORMES=SI en su usuario)'],
  ['INFORME_DIARIO', 'SI', 'Enviar informe diario'],
  ['INFORME_SEMANAL', 'SI', 'Enviar informe semanal'],
  ['INFORME_MENSUAL', 'SI', 'Enviar informe mensual'],
  ['PUB_COLOR_PRINCIPAL', '#0f2a43', 'Página pública: color principal (portada, pie de página y logo)'],
  ['PUB_COLOR_ACENTO', '#f5a524', 'Página pública: color de acento (botones y textos resaltados)'],
  ['PUB_COLOR_FONDO', '#f6f7f9', 'Página pública: color de fondo (modo claro)'],
  ['PUB_CAL_LIBRE', '#16a34a', 'Calendario: color de las fechas libres'],
  ['PUB_CAL_RESERVADO', '#dc2626', 'Calendario: color de las fechas reservadas'],
  ['CALENDARIO_PUBLICO', 'SI', 'Mostrar el calendario de disponibilidad en la página pública'],
  ['CALENDARIO_SOLICITUDES', 'SI', 'Permitir que los visitantes elijan una fecha libre en el calendario público (queda «Por confirmar»)'],
  ['CALENDARIO_TITULO', 'Agenda tu visita', 'Título de la sección del calendario en la página pública'],
  ['CALENDARIO_TEXTO', 'Elige el día y la hora que prefieras. Un asesor te llamará para confirmar tu visita.', 'Texto bajo el título del calendario en la página pública'],
  ['BANNER_LINEA1', 'ENCUENTRA TU', 'Banner de portada: primera línea del título'],
  ['BANNER_LINEA2', 'TERRENO', 'Banner de portada: segunda línea (resaltada con el color de acento)'],
  ['BANNER_LINEA3', 'IDEAL', 'Banner de portada: tercera línea del título'],
  ['BANNER_TEXTO', 'Lotes con ubicación verificable, documentos a la vista y un asesor que te acompaña en cada paso de tu compra.', 'Banner de portada: texto bajo el título'],
  ['BANNER_FONDO_URL', '', 'Banner de portada: imagen de fondo (terreno, campo o proyecto, https). Vacío = paisaje natural con árboles'],
  ['BANNER_FONDOS', '', 'Banner de portada: más imágenes de fondo para el carrusel (una URL https por línea, máx. 12). La imagen de fondo principal va primero'],
  ['BANNER_TRANSICION', 'KENBURNS', 'Banner de portada: efecto del carrusel (KENBURNS, FUNDIDO, DESLIZAR o ZOOM)'],
  ['BANNER_INTERVALO', '6', 'Banner de portada: segundos que se muestra cada imagen del carrusel (3 a 20)'],
  ['HISTORIA_VIDEO_URL', '', 'Video vertical (formato TikTok) en una burbuja flotante tipo «historia»: MP4 de Dropbox u otro enlace directo, o YouTube Shorts. Vacío = no se muestra'],
  ['HISTORIA_TEXTO', 'Mira el terreno', 'Texto junto a la burbuja del video vertical'],
  ['HISTORIA_VIDEOS', '', 'Más videos verticales para la «historia» (uno por línea, máx. 8). Se reproducen uno tras otro después del video principal'],
  ['BANNER_VIDEO_URL', '', 'Banner de portada: video de fondo (MP4 de Dropbox u otro enlace directo, o YouTube). Se reproduce sin sonido y en bucle. Vacío = solo la imagen de fondo'],
  ['BANNER_PERSONA_URL', '', 'Banner de portada: foto del asesor en primer plano (PNG sin fondo recomendado, https)'],
  ['BANNER_PERSONA_ESTILO', 'MARCO', 'Banner de portada: MARCO (cualquier foto, dentro de un marco) o RECORTE (PNG sin fondo)'],
  ['BANNER_PERSONA_NOMBRE', '', 'Banner de portada: nombre y cargo del asesor (opcional, ej. Ana Torres · Asesora)'],
  ['BANNER_QR_TEXTO', 'ESCRÍBENOS AHORA', 'Banner de portada: texto junto al código QR'],
  ['BANNER_QR_URL', '', 'Banner de portada: enlace del código QR (https). Vacío = WhatsApp general de la inmobiliaria'],
  ['CALENDARIO_HORA_INICIO', '09:00', 'Calendario: hora de inicio de atención (HH:MM)'],
  ['CALENDARIO_HORA_FIN', '18:00', 'Calendario: hora de fin de atención (HH:MM)'],
  ['CALENDARIO_DURACION', '60', 'Calendario: duración de cada visita en minutos (15 a 240)'],
  ['CALENDARIO_DIAS', '1,2,3,4,5,6,0', 'Calendario: días de atención (0=domingo, 1=lunes … 6=sábado)'],
  ['UBIC1_IMG_URL', '', 'Tarjeta de ubicación 1: imagen (https). Vacío = imagen original'],
  ['UBIC1_ETIQUETA', 'Todo a la mano', 'Tarjeta de ubicación 1: etiqueta'],
  ['UBIC1_TITULO', 'Cerca de todo lo que necesitas', 'Tarjeta de ubicación 1: título'],
  ['UBIC1_TEXTO', 'BCP, BBVA, Interbank, Plaza Vea, MegaPlaza y el mercado a minutos de tu lote.', 'Tarjeta de ubicación 1: texto'],
  ['UBIC2_IMG_URL', '', 'Tarjeta de ubicación 2: imagen (https). Vacío = imagen original'],
  ['UBIC2_ETIQUETA', 'Alta revalorización', 'Tarjeta de ubicación 2: etiqueta'],
  ['UBIC2_TITULO', 'Cerca del Megapuerto de Chancay', 'Tarjeta de ubicación 2: título'],
  ['UBIC2_TEXTO', 'El gran puerto que está impulsando el crecimiento y la plusvalía de toda la zona.', 'Tarjeta de ubicación 2: texto'],
  ['AVISO_ACTIVO', 'NO', 'Aviso/anuncio: SI = se muestra'],
  ['AVISO_TEXTO', '', 'Aviso/anuncio: mensaje (ej. ¡Descuento de Navidad!)'],
  ['AVISO_PARA', 'PUBLICO', 'Aviso/anuncio: PUBLICO (página web), PERSONAL (vendedores y administradores) o TODOS'],
  ['AVISO_BOTON', '', 'Aviso/anuncio: texto del botón (opcional)'],
  ['AVISO_ENLACE', '', 'Aviso/anuncio: enlace del botón (https, opcional)'],
  ['AVISO_DESDE', '', 'Aviso/anuncio: mostrar desde (AAAA-MM-DD, opcional)'],
  ['AVISO_HASTA', '', 'Aviso/anuncio: mostrar hasta (AAAA-MM-DD, opcional)']
];

var DEFAULT_BANKS = ['BCP', 'BBVA', 'Interbank', 'Scotiabank', 'Banco de la Nación', 'Yape', 'Plin', 'BanBif', 'Mibanco', 'Banco Pichincha', 'Banco Falabella', 'Banco Ripley', 'Compartamos Banco', 'Crediscotia', 'Santander', 'Citibank', 'GNB', 'Agrobanco', 'Caja Huancayo', 'Caja Arequipa', 'Caja Piura', 'Caja Cusco', 'Caja Trujillo', 'Caja Sullana', 'Caja Ica', 'Caja Tacna', 'Caja Maynas', 'Caja Metropolitana', 'Otro'];

// ---------------------------------------------------------------- estado por ejecución
var _SS = null, _MEM = {}, _HDR = {}, _SHEETS = {}, _LOCK_DEPTH = 0;

function getSS() {
  if (_SS) return _SS;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SS_ID');
  if (id) { _SS = SpreadsheetApp.openById(id); return _SS; }
  var active = null;
  try { active = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (!active) active = SpreadsheetApp.create('INMOBILIARIA - Base de datos');
  props.setProperty('SS_ID', active.getId());
  _SS = active;
  return _SS;
}

var _TZ = null;
function tzName() { return _TZ || (_TZ = getSS().getSpreadsheetTimeZone()); }

function initSheets() {
  var ss = getSS();
  Object.keys(SCHEMA).forEach(function (name) {
    var s = ss.getSheetByName(name) || ss.insertSheet(name);
    var want = SCHEMA[name];
    var lc = s.getLastColumn();
    var cur = lc ? s.getRange(1, 1, 1, lc).getValues()[0] : [];
    if (!cur.length || cur[0] === '') {
      s.getRange(1, 1, 1, want.length).setValues([want]);
      cur = want.slice();
    } else {
      want.forEach(function (h) {
        if (cur.indexOf(h) < 0) { s.getRange(1, cur.length + 1).setValue(h); cur.push(h); }
      });
    }
    s.getRange(1, 1, 1, cur.length).setFontWeight('bold').setBackground('#1f3a5f').setFontColor('#ffffff');
    s.setFrozenRows(1);
    cur.forEach(function (h, i) { if (TEXT_COLS[h]) s.getRange(1, i + 1, s.getMaxRows(), 1).setNumberFormat('@'); });
  });
  ['Hoja 1', 'Sheet1', 'Hoja1'].forEach(function (n) {
    var d = ss.getSheetByName(n);
    if (d && ss.getSheets().length > 1 && d.getLastRow() <= 1) { try { ss.deleteSheet(d); } catch (e) {} }
  });
  _MEM = {}; _HDR = {}; _SHEETS = {};
}

function sh(name) {
  if (_SHEETS[name]) return _SHEETS[name];
  var s = getSS().getSheetByName(name);
  if (!s) { initSheets(); s = getSS().getSheetByName(name); }
  if (!s) throw new Error('Hoja no disponible: ' + name);
  _SHEETS[name] = s;
  return s;
}

function headers(name) {
  if (_HDR[name]) return _HDR[name];
  var s = sh(name);
  _HDR[name] = s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0];
  return _HDR[name];
}

// ---------------------------------------------------------------- caché persistente entre ejecuciones
// Cada hoja se guarda en CacheService (en trozos) bajo una "versión". appendObj/updateObj cambian la versión,
// por lo que la siguiente lectura vuelve a leer la hoja. Ediciones manuales directas en la hoja se ven al vencer el TTL.
var DB_CACHE_TTL = 300;
var NO_CACHE = { AUDITORIA: 1, NOTIFICACIONES: 1, INTERACCIONES_WHATSAPP: 1, IA_AUDITORIA: 1, IA_USO: 1, IA_MENSAJES: 1 };
function dbVer(name) {
  var c = CacheService.getScriptCache(), v = c.get('v:' + name);
  if (!v) { v = Date.now() + Math.random().toString(36).slice(2, 6); c.put('v:' + name, v, 21600); }
  return v;
}
function dbBump(name) {
  if (NO_CACHE[name]) return;
  try { CacheService.getScriptCache().put('v:' + name, Date.now() + Math.random().toString(36).slice(2, 6), 21600); } catch (e) {}
}
function dbCacheGet(name, ver) {
  try {
    var c = CacheService.getScriptCache(), base = 'd:' + name + ':' + ver, n = Number(c.get(base + ':n') || 0);
    if (!n) return null;
    var keys = [], i;
    for (i = 0; i < n; i++) keys.push(base + ':' + i);
    var got = c.getAll(keys), txt = '';
    for (i = 0; i < n; i++) { if (got[base + ':' + i] === undefined) return null; txt += got[base + ':' + i]; }
    return JSON.parse(txt);
  } catch (e) { return null; }
}
function dbCachePut(name, ver, rows) {
  try {
    var txt = JSON.stringify(rows), size = 30000, n = Math.ceil(txt.length / size);
    if (n > 40) return; // hoja demasiado grande para la caché: se lee siempre de la hoja
    var c = CacheService.getScriptCache(), base = 'd:' + name + ':' + ver, o = {};
    for (var i = 0; i < n; i++) o[base + ':' + i] = txt.substr(i * size, size);
    o[base + ':n'] = String(n);
    c.putAll(o, DB_CACHE_TTL);
  } catch (e) {}
}
/** Utilidad manual: ejecutar desde el editor si se editó una hoja a mano y se quiere ver el cambio ya. */
function clearCache() { Object.keys(SCHEMA).forEach(dbBump); Logger.log('Caché de datos reiniciada.'); }

function readAll(name) {
  if (_MEM[name]) return _MEM[name];
  var ver = null, cached;
  if (!NO_CACHE[name]) {
    ver = dbVer(name); // la versión se lee ANTES de leer la hoja
    cached = dbCacheGet(name, ver);
    if (cached) { _MEM[name] = cached; return cached; }
  }
  var s = sh(name), lr = s.getLastRow(), lc = s.getLastColumn(), out = [];
  if (lr >= 2) {
    var vals = s.getRange(1, 1, lr, lc).getValues(), h = vals[0], tz = tzName();
    for (var i = 1; i < vals.length; i++) {
      var r = vals[i];
      if (r[0] === '' || r[0] === null) continue;
      var o = { _row: i + 1 };
      for (var j = 0; j < h.length; j++) {
        var v = r[j];
        if (v instanceof Date) v = Utilities.formatDate(v, tz, 'yyyy-MM-dd HH:mm:ss');
        o[h[j]] = v;
      }
      out.push(o);
    }
  }
  _MEM[name] = out;
  if (ver) dbCachePut(name, ver, out);
  return out;
}

function findOne(name, field, val) {
  var rows = readAll(name), sv = String(val);
  for (var i = 0; i < rows.length; i++) if (String(rows[i][field]) === sv) return rows[i];
  return null;
}
function filterBy(name, field, val) {
  var sv = String(val);
  return readAll(name).filter(function (r) { return String(r[field]) === sv; });
}

function cellVal(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+\-@]/.test(v) && isNaN(Number(v))) return "'" + v; // anti inyección de fórmulas
  if (typeof v === 'object') return JSON.stringify(v);
  return v;
}

function appendObj(name, obj) {
  var h = headers(name);
  sh(name).appendRow(h.map(function (k) { return cellVal(obj[k]); }));
  delete _MEM[name]; dbBump(name);
  return obj;
}

function updateObj(name, idField, id, patch) {
  delete _MEM[name];
  var r = findOne(name, idField, id);
  if (!r) throw new Error('Registro no encontrado: ' + id);
  var h = headers(name), merged = {};
  Object.keys(r).forEach(function (k) { merged[k] = r[k]; });
  Object.keys(patch).forEach(function (k) { merged[k] = patch[k]; });
  sh(name).getRange(r._row, 1, 1, h.length).setValues([h.map(function (k) { return cellVal(merged[k]); })]);
  delete _MEM[name]; dbBump(name);
  return merged;
}

// Elimina físicamente las filas cuyo idField esté en ids. Busca los IDs leyendo la hoja directamente
// (no la caché), para no borrar nunca una fila equivocada. Debe llamarse dentro de withLock.
function deleteRows(name, idField, ids) {
  var want = {}, n = 0;
  (ids || []).forEach(function (x) { if (x !== '' && x !== null && x !== undefined) { want[String(x)] = 1; n++; } });
  if (!n) return 0;
  var s = sh(name), h = headers(name), col = h.indexOf(idField) + 1, lr = s.getLastRow();
  if (col < 1) throw new Error('Columna no encontrada: ' + idField);
  if (lr < 2) return 0;
  var vals = s.getRange(2, col, lr - 1, 1).getValues(), rows = [];
  for (var i = 0; i < vals.length; i++) if (want[String(vals[i][0])]) rows.push(i + 2);
  if (!rows.length) return 0;
  if (s.getMaxRows() <= lr) s.insertRowsAfter(s.getMaxRows(), 1); // Sheets no permite borrar todas las filas no congeladas
  for (var j = rows.length - 1; j >= 0; j--) {
    var end = rows[j], start = end;
    while (j - 1 >= 0 && rows[j - 1] === start - 1) { j--; start--; }
    s.deleteRows(start, end - start + 1);
  }
  delete _MEM[name]; dbBump(name);
  return rows.length;
}

function nowStr() { return Utilities.formatDate(new Date(), tzName(), 'yyyy-MM-dd HH:mm:ss'); }
function todayStr() { return Utilities.formatDate(new Date(), tzName(), 'yyyy-MM-dd'); }
function dateFromNow(days) { return Utilities.formatDate(new Date(Date.now() + days * 86400000), tzName(), 'yyyy-MM-dd HH:mm:ss'); }

function uid(prefix) { return prefix + '-' + Utilities.getUuid().replace(/-/g, '').substr(0, 10).toUpperCase(); }

function nextCode(prefix, key) {
  var p = PropertiesService.getScriptProperties();
  return withLock(function () {
    var n = Number(p.getProperty('SEQ_' + key) || 0) + 1;
    p.setProperty('SEQ_' + key, String(n));
    return prefix + '-' + ('000000' + n).slice(-6);
  });
}

// ---------------------------------------------------------------- LockService (re-entrante)
function withLock(fn, waitMs) {
  if (_LOCK_DEPTH > 0) return fn();
  var lock = LockService.getScriptLock();
  try { lock.waitLock(waitMs || 25000); }
  catch (e) { throw new Error('El sistema está ocupado procesando otra operación. Intente nuevamente en unos segundos.'); }
  _LOCK_DEPTH++;
  _MEM = {};
  try { return fn(); }
  finally { _LOCK_DEPTH--; try { lock.releaseLock(); } catch (e2) {} }
}

// Idempotencia: la misma clave devuelve el resultado ya obtenido sin repetir la operación.
function idempotent(key, fn) {
  return withLock(function () {
    if (!key) return fn();
    var c = CacheService.getScriptCache(), k = 'ID_' + sha256Hex(String(key)).substr(0, 40);
    var hit = c.get(k);
    if (hit) { var r0 = JSON.parse(hit); r0.repetido = true; return r0; }
    var r = fn();
    try { c.put(k, JSON.stringify(r), 21600); } catch (e) {}
    return r;
  });
}

// ---------------------------------------------------------------- criptografía y contraseñas
function toHex(bytes) {
  return bytes.map(function (b) { var v = (b < 0 ? b + 256 : b).toString(16); return v.length === 1 ? '0' + v : v; }).join('');
}
function sha256Hex(str) { return toHex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8)); }
function sha256Bytes(bytes) { return toHex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes)); }
function newSalt() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); }
function hashPwd(pw, salt) {
  var h = salt + pw;
  for (var i = 0; i < APP.PBKDF_ITER; i++) h = sha256Hex(h + salt);
  return h;
}
function safeEq(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  var d = 0;
  for (var i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function randomPassword() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', out = '';
  var u = Utilities.getUuid().replace(/-/g, '');
  for (var i = 0; i < 10; i++) out += chars.charAt(parseInt(u.substr(i * 2, 2), 16) % chars.length);
  return out + '7a';
}
function checkPasswordPolicy(pw) {
  if (!pw || pw.length < 8 || !/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw new Error('La contraseña debe tener mínimo 8 caracteres, con letras y números.');
}

// ---------------------------------------------------------------- sesiones
function createSession(user) {
  var token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  CacheService.getScriptCache().put('S_' + token, JSON.stringify({ id: user.ID_USUARIO, t: Date.now() }), APP.SESSION_TTL);
  return token;
}
function getSession(token) {
  if (!token || String(token).length < 40) throw new Error('Sesión no válida. Inicie sesión.');
  var cache = CacheService.getScriptCache(), raw = cache.get('S_' + token);
  if (!raw) throw new Error('Sesión expirada. Inicie sesión nuevamente.');
  var d = JSON.parse(raw);
  var u = findOne('USUARIOS', 'ID_USUARIO', d.id);
  if (!u || u.ESTADO !== 'ACTIVO') throw new Error('Usuario inactivo o inexistente.');
  if (Date.now() - d.t > 600000) cache.put('S_' + token, JSON.stringify({ id: d.id, t: Date.now() }), APP.SESSION_TTL);
  return u;
}
function destroySession(token) { if (token) CacheService.getScriptCache().remove('S_' + token); }

// ---------------------------------------------------------------- configuración
function cfg(key, def) {
  var rows = readAll('CONFIGURACION');
  for (var i = 0; i < rows.length; i++) if (rows[i].CLAVE === key) return (rows[i].VALOR === '' || rows[i].VALOR === null) ? (def === undefined ? '' : def) : String(rows[i].VALOR);
  return def === undefined ? '' : def;
}
function setCfg(key, val, desc) {
  return withLock(function () {
    var r = findOne('CONFIGURACION', 'CLAVE', key);
    if (r) updateObj('CONFIGURACION', 'CLAVE', key, { VALOR: val, FECHA_ACTUALIZACION: nowStr() });
    else appendObj('CONFIGURACION', { CLAVE: key, VALOR: val, DESCRIPCION: desc || '', FECHA_ACTUALIZACION: nowStr() });
  });
}
function secret(key) { return PropertiesService.getScriptProperties().getProperty(key) || ''; }

// ---------------------------------------------------------------- auditoría
function audit(user, action, entity, id, detail, result) {
  try {
    var d = typeof detail === 'string' ? detail : JSON.stringify(detail || '');
    appendObj('AUDITORIA', {
      ID_AUDITORIA: uid('AUD'), FECHA_HORA: nowStr(), ID_USUARIO: user ? user.ID_USUARIO : '', ROL: user ? user.ROL : '',
      ACCION: action, ENTIDAD: entity || '', ID_ENTIDAD: id || '', DETALLE: d.substr(0, 2000), RESULTADO: result || 'OK'
    });
  } catch (e) {}
}

// ---------------------------------------------------------------- Google Drive
function getNamedFolder(propKey, parent, name) {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty(propKey);
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  var it = parent.getFoldersByName(name);
  var folder = it.hasNext() ? it.next() : parent.createFolder(name);
  p.setProperty(propKey, folder.getId());
  return folder;
}
function ensureSub(parent, name) {
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function getAppRoot() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('ROOT_FOLDER_ID');
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  var it = DriveApp.getFoldersByName(APP.ROOT_FOLDER);
  var folder = it.hasNext() ? it.next() : DriveApp.createFolder(APP.ROOT_FOLDER);
  p.setProperty('ROOT_FOLDER_ID', folder.getId());
  return folder;
}
function sellersRoot() { return getNamedFolder('SELLERS_FOLDER_ID', getAppRoot(), 'VENDEDORES'); }
function publicFolder() { return getNamedFolder('PUBLIC_FOLDER_ID', getAppRoot(), 'PUBLICO'); }
function privateFolder() { return getNamedFolder('PRIVATE_FOLDER_ID', getAppRoot(), 'PRIVADO'); }
function reportsFolder() { return getNamedFolder('REPORTS_FOLDER_ID', getAppRoot(), 'INFORMES'); }

function safeName(s) { return String(s || '').replace(/[\\\/:*?"<>|\r\n]/g, ' ').replace(/\s+/g, ' ').trim().substr(0, 80) || 'archivo'; }

// Crea o localiza la carpeta del vendedor "[ID] - [NOMBRE]" y sus subcarpetas, sin duplicar.
function sellerFolder(sellerId) {
  return withLock(function () {
    var u = findOne('USUARIOS', 'ID_USUARIO', sellerId);
    if (!u) throw new Error('Vendedor no encontrado');
    var root = sellersRoot(), folder = null;
    if (u.ID_CARPETA_DRIVE) { try { var f = DriveApp.getFolderById(u.ID_CARPETA_DRIVE); if (!f.isTrashed()) folder = f; } catch (e) {} }
    if (!folder) {
      var it = root.searchFolders("title contains '" + sellerId + " - '");
      while (it.hasNext()) { var c = it.next(); if (c.getName().indexOf(sellerId + ' - ') === 0) { folder = c; break; } }
    }
    if (!folder) folder = root.createFolder(sellerId + ' - ' + safeName(u.NOMBRE_COMPLETO));
    SELLER_SUBFOLDERS.forEach(function (n) { ensureSub(folder, n); });
    if (u.ID_CARPETA_DRIVE !== folder.getId()) updateObj('USUARIOS', 'ID_USUARIO', sellerId, { ID_CARPETA_DRIVE: folder.getId() });
    return folder;
  });
}
function sellerSub(sellerId, sub) {
  if (SELLER_SUBFOLDERS.indexOf(sub) < 0) throw new Error('Subcarpeta no válida');
  return ensureSub(sellerFolder(sellerId), sub);
}

// Guarda un archivo en base64 dentro de una carpeta (privado por defecto: no se modifica el uso compartido).
function saveBase64(folder, b64, name, mime) {
  var bytes = Utilities.base64Decode(b64);
  if (bytes.length > APP.MAX_FILE_BYTES) throw new Error('Archivo demasiado grande (máx. ' + Math.round(APP.MAX_FILE_BYTES / 1048576) + ' MB)');
  var blob = Utilities.newBlob(bytes, mime, safeName(name));
  return { file: folder.createFile(blob), bytes: bytes };
}

// ---------------------------------------------------------------- inicialización
function setup() {
  initSheets();
  clearCache();
  DEFAULT_CONFIG.forEach(function (c) { if (!findOne('CONFIGURACION', 'CLAVE', c[0])) appendObj('CONFIGURACION', { CLAVE: c[0], VALOR: c[1], DESCRIPCION: c[2], FECHA_ACTUALIZACION: nowStr() }); });
  [['IA_MODELO', 'llama-3.3-70b-versatile'], ['IA_TEMPERATURA', '0.2'], ['IA_MAX_TOKENS', '1024']].forEach(function (c) {
    if (!findOne('IA_CONFIG', 'CLAVE', c[0])) appendObj('IA_CONFIG', { CLAVE: c[0], VALOR: c[1], FECHA_ACTUALIZACION: nowStr() });
  });
  DEFAULT_BANKS.forEach(function (b, i) { if (!findOne('BANCOS', 'NOMBRE', b)) appendObj('BANCOS', { ID_BANCO: 'BNK-' + ('00' + (readAll('BANCOS').length + 1)).slice(-3), NOMBRE: b, CODIGO: b.substr(0, 4).toUpperCase(), ESTADO: 'ACTIVO' }); });
  getAppRoot(); sellersRoot(); publicFolder(); privateFolder(); reportsFolder();
  var msg = 'Sistema inicializado. Base de datos: ' + getSS().getUrl();
  var hasAdmin = readAll('USUARIOS').some(function (u) { return u.ROL === 'ADMIN'; });
  if (!hasAdmin) {
    var email = (Session.getEffectiveUser().getEmail() || 'admin@inmobiliaria.local').toLowerCase();
    var pw = randomPassword(), salt = newSalt();
    appendObj('USUARIOS', { ID_USUARIO: uid('USR'), NOMBRE_COMPLETO: 'Administrador', CORREO: email, TELEFONO: '', ROL: 'ADMIN', PASSWORD_HASH: hashPwd(pw, salt), SALT: salt, PORCENTAJE_COMISION: 0, ID_CARPETA_DRIVE: '', RECIBE_INFORMES: 'SI', ESTADO: 'ACTIVO', FECHA_REGISTRO: nowStr(), ULTIMO_ACCESO: '', DEBE_CAMBIAR_CLAVE: 'SI' });
    msg += '\nADMIN CREADO -> correo: ' + email + ' | contraseña temporal: ' + pw + ' (se exigirá cambiarla al ingresar)';
  }
  Logger.log(msg);
  return msg;
}

function installTriggers() {
  var mine = { expireSeparationsJob: 1, dailyReportJob: 1, weeklyReportJob: 1, monthlyReportJob: 1, retryNotificationsJob: 1, updateExchangeRateJob: 1 };
  ScriptApp.getProjectTriggers().forEach(function (t) { if (mine[t.getHandlerFunction()]) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('expireSeparationsJob').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('retryNotificationsJob').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('dailyReportJob').timeBased().everyDays(1).atHour(20).create();
  ScriptApp.newTrigger('weeklyReportJob').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).create();
  ScriptApp.newTrigger('monthlyReportJob').timeBased().onMonthDay(1).atHour(7).create();
  ScriptApp.newTrigger('updateExchangeRateJob').timeBased().everyHours(6).create();
  updateExchangeRateJob(); // primera actualización inmediata del tipo de cambio
  Logger.log('Triggers instalados. Tipo de cambio USD→PEN: ' + cfg('TIPO_CAMBIO_USD_PEN', '(sin obtener)'));
}

/**
 * Restablece la contraseña del primer ADMIN a una temporal conocida.
 * Ejecutar desde el editor si no se vio o se perdió la contraseña de setup().
 * Se exigirá cambiarla al ingresar.
 */
function resetAdmin() {
  var TEMP = 'Inmo2026Admin';
  var adm = readAll('USUARIOS').filter(function (u) { return u.ROL === 'ADMIN'; })[0];
  if (!adm) return Logger.log('No hay ADMIN. Ejecute setup() primero.');
  var salt = newSalt();
  updateObj('USUARIOS', 'ID_USUARIO', adm.ID_USUARIO, { PASSWORD_HASH: hashPwd(TEMP, salt), SALT: salt, ESTADO: 'ACTIVO', DEBE_CAMBIAR_CLAVE: 'SI' });
  var msg = 'ADMIN -> usuario (correo): ' + adm.CORREO + ' | contraseña temporal: ' + TEMP;
  Logger.log(msg);
  return msg;
}
