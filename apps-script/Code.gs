/**
 * Code.gs — Punto de entrada web (doGet / include), manifest PWA y endpoints conectados al frontend.
 * El frontend llama SIEMPRE a api(token, accion, payload). El permiso por rol se valida aquí
 * (en el servidor) antes de ejecutar cada acción; nunca se confía solo en el frontend.
 */

var A = 'ADMIN', V = 'VENDEDOR';
var BOTH = [A, V];

var _ROUTES = null;
// Se construye de forma diferida para no depender del orden de carga de los archivos del proyecto.
function routes() {
  if (_ROUTES) return _ROUTES;
  _ROUTES = {
  // ---- públicas
  login: { roles: 'PUBLIC', fn: apiLogin },
  bootstrap: { roles: 'PUBLIC', fn: apiBootstrapHV },
  publicCatalog: { roles: 'PUBLIC', fn: apiPublicCatalog },
  publicClick: { roles: 'PUBLIC', fn: apiPublicClick },
  publicInquiry: { roles: 'PUBLIC', fn: apiPublicInquiry },
  publicPlan: { roles: 'PUBLIC', fn: apiPublicPlan },
  publicCalendar: { roles: 'PUBLIC', fn: apiPublicCalendar },
  publicCalendarSubmit: { roles: 'PUBLIC', fn: apiPublicCalendarSubmit },
  publicVisit: { roles: 'PUBLIC', fn: apiPublicVisit },
  // ---- sesión
  logout: { roles: BOTH, fn: apiLogout },
  me: { roles: BOTH, fn: apiMe },
  changePassword: { roles: BOTH, fn: apiChangePassword },
  // ---- usuarios y configuración (solo administrador)
  usersList: { roles: [A], fn: apiUsersList },
  sellersLite: { roles: [A], fn: apiSellersLite },
  userSave: { roles: [A], fn: apiUserSave },
  userToggle: { roles: [A], fn: apiUserToggle },
  userResetPassword: { roles: [A], fn: apiUserResetPassword },
  configGet: { roles: [A], fn: apiConfigGet },
  configSave: { roles: [A], fn: apiConfigSaveHV },
  secretSave: { roles: [A], fn: apiSecretSave },
  brandUpload: { roles: [A], fn: apiBrandUpload },
  banksList: { roles: BOTH, fn: apiBanksList },
  bankSave: { roles: [A], fn: apiBankSave },
  auditList: { roles: [A], fn: apiAuditList },
  notificationsList: { roles: [A], fn: apiNotificationsList },
  visitsStats: { roles: [A], fn: apiVisitsStats },
  mailTest: { roles: [A], fn: apiMailTest },
  exchangeRefresh: { roles: [A], fn: apiExchangeRefresh },
  // ---- proyectos, lotes, multimedia
  projectsList: { roles: BOTH, fn: apiProjectsList },
  projectsLite: { roles: BOTH, fn: apiProjectsLite },
  projectSave: { roles: [A], fn: apiProjectSave },
  projectToggle: { roles: [A], fn: apiProjectToggle },
  lotsList: { roles: BOTH, fn: apiLotsList },
  lotSave: { roles: [A], fn: apiLotSave },
  lotsBulk: { roles: [A], fn: apiLotsBulk },
  lotSetState: { roles: [A], fn: apiLotSetState },
  assignSeller: { roles: [A], fn: apiAssignSeller },
  mediaUpload: { roles: [A], fn: apiMediaUpload },
  mediaList: { roles: BOTH, fn: apiMediaList },
  mediaRemove: { roles: [A], fn: apiMediaRemove },
  sellerUpload: { roles: BOTH, fn: apiSellerUpload },
  fileGet: { roles: BOTH, fn: apiFileGet },
  // ---- WhatsApp
  waList: { roles: [A], fn: apiWaList },
  waSave: { roles: [A], fn: apiWaSave },
  waToggle: { roles: [A], fn: apiWaToggle },
  waInteractions: { roles: [A], fn: apiWaInteractions },
  // ---- gestión comercial
  clientsList: { roles: BOTH, fn: apiClientsList },
  clientsLite: { roles: BOTH, fn: apiClientsLite },
  clientSave: { roles: BOTH, fn: apiClientSave },
  activitySave: { roles: BOTH, fn: apiActivitySave },
  activitiesList: { roles: BOTH, fn: apiActivitiesList },
  sepCreate: { roles: BOTH, fn: apiSepCreate },
  sepConfirm: { roles: [A], fn: apiSepConfirm },
  sepCancel: { roles: BOTH, fn: apiSepCancel },
  sepList: { roles: BOTH, fn: apiSepList },
  saleCreate: { roles: BOTH, fn: apiSaleCreate },
  saleCancel: { roles: [A], fn: apiSaleCancel },
  saleList: { roles: BOTH, fn: apiSaleList },
  operationsLite: { roles: BOTH, fn: apiOperationsLite },
  // ---- vouchers, pagos, comisiones
  ocrVoucher: { roles: BOTH, fn: apiOcrVoucher },
  voucherSubmit: { roles: BOTH, fn: apiVoucherSubmit },
  voucherReview: { roles: [A], fn: apiVoucherReview },
  duplicatesScan: { roles: [A], fn: apiDuplicatesScan },
  paymentsList: { roles: BOTH, fn: apiPaymentsList },
  commissionsList: { roles: BOTH, fn: apiCommissionsList },
  liquidationCreate: { roles: [A], fn: apiLiquidationCreate },
  liquidationPay: { roles: [A], fn: apiLiquidationPay },
  liquidationCancel: { roles: [A], fn: apiLiquidationCancel },
  liquidationsList: { roles: BOTH, fn: apiLiquidationsList },
  contractUpload: { roles: BOTH, fn: apiContractUpload },
  contractsList: { roles: BOTH, fn: apiContractsList },
  // ---- dashboard e informes
  dashboard: { roles: BOTH, fn: apiDashboard },
  report: { roles: BOTH, fn: apiReport },
  reportPdf: { roles: BOTH, fn: apiReportPdf },
  reportXlsx: { roles: BOTH, fn: apiReportXlsx },
  reportNote: { roles: [A], fn: apiReportNote },
  reportSendNow: { roles: [A], fn: apiReportSendNow },
  // ---- Centro de IA (solo administrador)
  aiConfigGet: { roles: [A], fn: apiAiConfigGet },
  aiConfigSave: { roles: [A], fn: apiAiConfigSave },
  aiTest: { roles: [A], fn: apiAiTest },
  aiModels: { roles: [A], fn: apiAiModels },
  aiUsage: { roles: [A], fn: apiAiUsage },
  aiChat: { roles: [A], fn: apiAiChat },
  aiConfirm: { roles: [A], fn: apiAiConfirm },
  aiReject: { roles: [A], fn: apiAiReject },
  aiConversations: { roles: [A], fn: apiAiConversations },
  aiMessages: { roles: [A], fn: apiAiMessages },
  aiReportSave: { roles: [A], fn: apiAiReportSave },
  aiReportsList: { roles: [A], fn: apiAiReportsList },
  // ---- eliminación (cada función vuelve a validar propiedad y dependencias)
  projectDelete: { roles: [A], fn: apiProjectDelete },
  lotDelete: { roles: [A], fn: apiLotDelete },
  userDelete: { roles: [A], fn: apiUserDelete },
  clientDelete: { roles: BOTH, fn: apiClientDelete },
  clientDeletePreview: { roles: [A], fn: apiClientDeletePreview },
  clientPurge: { roles: [A], fn: apiClientPurge },
  sepDelete: { roles: [A], fn: apiSepDelete },
  saleDelete: { roles: [A], fn: apiSaleDelete },
  paymentDelete: { roles: BOTH, fn: apiPaymentDelete },
  contractDelete: { roles: [A], fn: apiContractDelete },
  mediaDelete: { roles: BOTH, fn: apiMediaDelete },
  waDelete: { roles: [A], fn: apiWaDelete },
  bankDelete: { roles: [A], fn: apiBankDelete },
  activityDelete: { roles: BOTH, fn: apiActivityDelete },
  liquidationDelete: { roles: [A], fn: apiLiquidationDelete },
  // ---- planos interactivos de lotes
  plansList: { roles: BOTH, fn: apiPlansList },
  planGet: { roles: BOTH, fn: apiPlanGet },
  planReport: { roles: BOTH, fn: apiPlanReport },
  saleTicket: { roles: BOTH, fn: apiSaleTicket },
  planImageUpload: { roles: [A], fn: apiPlanImageUpload },
  planSave: { roles: [A], fn: apiPlanSave },
  planDelete: { roles: [A], fn: apiPlanDelete },
  // ---- calendario de disponibilidad (el público solo ve libre/reservado; el administrador controla todo)
  calendarList: { roles: BOTH, fn: apiCalendarList },
  calendarSave: { roles: [A], fn: apiCalendarSave },
  calendarDelete: { roles: [A], fn: apiCalendarDelete },
  calendarConfirm: { roles: [A], fn: apiCalendarConfirm },
  calendarPending: { roles: [A], fn: apiCalendarPending }
  };
  return _ROUTES;
}

/** Único endpoint invocado por google.script.run desde el frontend. */
function api(token, action, payload) {
  try {
    var def = routes()[String(action)];
    if (!def) throw new Error('Acción no válida');
    var user = null;
    if (def.roles !== 'PUBLIC') {
      user = getSession(token);
      if (def.roles.indexOf(user.ROL) < 0) {
        audit(user, 'ACCESO_DENEGADO', 'API', String(action), '', 'ERROR');
        throw new Error('No tiene permiso para esta operación.');
      }
    }
    var data = def.fn(user, payload || {}, token);
    return { ok: true, data: JSON.parse(JSON.stringify(data === undefined ? null : data)) };
  } catch (e) {
    return { ok: false, error: String((e && e.message) || e) };
  }
}

function include(filename) { return HtmlService.createHtmlOutputFromFile(filename).getContent(); }

function appUrl() { try { return ScriptApp.getService().getUrl(); } catch (e) { return ''; } }
// Dirección pública de la página (Vercel u otro dominio). Vacío = la dirección de Apps Script.
function publicUrl() { var u = ''; try { u = String(cfg('URL_SITIO_WEB', '') || ''); } catch (e) {} return /^https:\/\/[^\s]+$/i.test(u) ? u : appUrl(); }

// API para la versión publicada en Vercel (u otro hosting): recibe {token, action, payload} y responde JSON.
// Usa el mismo despachador api() que google.script.run, así que permisos, validaciones y datos son idénticos.
// El navegador envía Content-Type text/plain para evitar la verificación CORS previa (Apps Script no la admite).
function doPost(e) {
  var out;
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    out = api(b.token || '', b.action, b.payload || {});
  } catch (x) { out = { ok: false, error: 'Solicitud no válida' }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var page = e && e.parameter && e.parameter.page;
  if (page === 'manifest') return manifestOutput();
  if (page === 'ping') return ContentService.createTextOutput('ok');
  var t = HtmlService.createTemplateFromFile('Index');
  t.manifestUrl = appUrl() + '?page=manifest';
  t.appUrl = appUrl();
  t.version = APP.VERSION;
  return t.evaluate()
    .setTitle(APP.NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function manifestOutput() {
  var name = 'Inmobiliaria';
  try { name = cfg('NOMBRE_EMPRESA', name); } catch (e) {}
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><rect width='512' height='512' rx='96' fill='#1f3a5f'/><path d='M96 280 256 140l160 140v120H96z' fill='#fff'/><rect x='224' y='300' width='64' height='100' fill='#1f3a5f'/></svg>";
  var icon = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  var m = {
    name: name, short_name: name.substr(0, 12), description: 'Sistema integral inmobiliario: catálogo de lotes, ventas, pagos y comisiones',
    start_url: appUrl(), scope: appUrl(), display: 'standalone', orientation: 'portrait-primary', background_color: '#f4f6f9', theme_color: '#1f3a5f', lang: 'es',
    icons: [{ src: icon, sizes: '192x192', type: 'image/svg+xml', purpose: 'any' }, { src: icon, sizes: '512x512', type: 'image/svg+xml', purpose: 'any' }]
  };
  return ContentService.createTextOutput(JSON.stringify(m)).setMimeType(ContentService.MimeType.JSON);
}
