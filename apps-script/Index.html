<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#6c5ce7">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="manifest" href="<?!= manifestUrl ?>">
<title>Sistema Inmobiliario</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"></script>
<script src="https://cdn.jsdelivr.net/npm/hls.js@1.5.8/dist/hls.min.js"></script>
<style>
:root{--bg:#f4f6f9;--card:#fff;--text:#1d2733;--muted:#6b7a8c;--primary:#1f3a5f;--primary-t:#fff;--accent:#2a9d8f;--danger:#d64545;--warn:#e9a23b;--ok:#2a9d5c;--info:#3b82c4;--border:#e1e6ed;--shadow:0 2px 10px rgba(20,40,70,.08);--r:12px;--side:248px}
[data-theme=dark]{--bg:#0e151e;--card:#17212e;--text:#e6ecf3;--muted:#93a1b3;--primary:#5b8dd6;--primary-t:#0b1320;--border:#273446;--shadow:0 2px 10px rgba(0,0,0,.4)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
button,input,select,textarea{font:inherit;color:inherit}
a{color:var(--primary)}
h1,h2,h3{margin:0 0 .5rem;line-height:1.2}
.hide{display:none!important}
.muted{color:var(--muted)}.small{font-size:12.5px}.right{text-align:right}.center{text-align:center}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.grow{flex:1}
.btn{border:1px solid var(--border);background:var(--card);padding:9px 14px;border-radius:10px;cursor:pointer;display:inline-flex;gap:6px;align-items:center;justify-content:center;text-decoration:none;min-height:40px;font-weight:600;color:var(--text)}
.btn:hover{filter:brightness(.97)}.btn:disabled{opacity:.55;cursor:not-allowed}
.btn-primary{background:var(--primary);color:var(--primary-t);border-color:var(--primary)}
.btn-ok{background:var(--ok);color:#fff;border-color:var(--ok)}.btn-danger{background:var(--danger);color:#fff;border-color:var(--danger)}
.btn-wa{background:#25d366;color:#fff;border-color:#25d366}.btn-ghost{background:transparent}
.btn-sm{padding:5px 9px;min-height:32px;font-size:13px;border-radius:8px}
.btn-lg{padding:13px 20px;font-size:16px;min-height:50px}
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);box-shadow:var(--shadow);padding:16px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.grid .full{grid-column:1/-1}
.kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px;margin-bottom:14px}
.kpi{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:12px 14px;box-shadow:var(--shadow)}
.kpi .l{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.kpi .v{font-size:22px;font-weight:700;margin-top:2px}.kpi .s{font-size:12px;color:var(--muted)}
.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}
.chartbox{position:relative;height:260px}
label.f{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted);font-weight:600}
label.f input,label.f select,label.f textarea,.inp{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--card);color:var(--text);min-height:42px;font-weight:400}
label.f textarea{min-height:80px;resize:vertical}
label.chk{display:flex;gap:8px;align-items:center;font-size:14px}
label.chk input{width:20px;height:20px}
input:focus,select:focus,textarea:focus{outline:2px solid var(--primary);outline-offset:0}
.err{color:var(--danger);font-size:13px;min-height:18px}
.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:700;background:var(--border);color:var(--text);white-space:nowrap}
.b-ok{background:#d9f2e3;color:#14703a}.b-warn{background:#fdecc8;color:#8a5a00}.b-danger{background:#fbdada;color:#9b2222}.b-info{background:#d9e9f9;color:#1b5a94}.b-muted{background:#e6e9ee;color:#556}
[data-theme=dark] .b-ok{background:#143a26;color:#7fe0a5}[data-theme=dark] .b-warn{background:#43310b;color:#f5c970}[data-theme=dark] .b-danger{background:#46191b;color:#f59a9a}[data-theme=dark] .b-info{background:#12304c;color:#8fc4f4}[data-theme=dark] .b-muted{background:#273446;color:#b6c2d1}
/* tablas */
.tw{overflow-x:auto;border:1px solid var(--border);border-radius:var(--r);background:var(--card)}
table.tbl{width:100%;border-collapse:collapse;font-size:14px}
table.tbl th{background:var(--bg);text-align:left;padding:9px 10px;font-size:12px;text-transform:uppercase;letter-spacing:.03em;color:var(--muted);white-space:nowrap}
table.tbl td{padding:9px 10px;border-top:1px solid var(--border);vertical-align:middle}
table.tbl tr:hover td{background:rgba(120,140,170,.06)}
.acts{display:flex;gap:6px;flex-wrap:wrap}
.pager{display:flex;justify-content:space-between;align-items:center;padding:10px 2px;gap:8px;flex-wrap:wrap}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;border-bottom:1px solid var(--border)}
.tab{padding:9px 14px;cursor:pointer;border-bottom:3px solid transparent;font-weight:600;color:var(--muted);background:none;border-top:0;border-left:0;border-right:0}
.tab.on{color:var(--primary);border-bottom-color:var(--primary)}
/* modal */
.ov{position:fixed;inset:0;background:rgba(10,20,35,.55);z-index:1000;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow:auto}
.md{background:var(--card);border-radius:16px;width:100%;max-width:560px;box-shadow:0 12px 40px rgba(0,0,0,.35);margin:auto}
.md.w{max-width:900px}.md.xl{max-width:1100px}
.md-h{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid var(--border);gap:10px}
.md-h h3{margin:0;font-size:18px}.md-b{padding:16px 18px}.md-f{padding:12px 18px;border-top:1px solid var(--border);display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.x{border:0;background:none;font-size:22px;cursor:pointer;color:var(--muted);line-height:1}
#toasts{position:fixed;right:14px;bottom:80px;z-index:2000;display:flex;flex-direction:column;gap:8px;max-width:92vw}
.toast{background:var(--text);color:var(--bg);padding:11px 15px;border-radius:10px;box-shadow:var(--shadow);font-size:14px;animation:tin .2s}
.toast.err{background:var(--danger);color:#fff}.toast.ok{background:var(--ok);color:#fff}
@keyframes tin{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
#bar{position:fixed;top:0;left:0;height:3px;background:var(--accent);width:0;z-index:3000;transition:width .3s}
/* shell */
.shell{display:flex;min-height:100vh}
.side{width:var(--side);background:var(--primary);color:var(--primary-t);position:fixed;top:0;bottom:0;left:0;display:flex;flex-direction:column;z-index:50;transition:width .2s,transform .2s;overflow:hidden}
[data-theme=dark] .side{background:#101a27;color:#e6ecf3;border-right:1px solid var(--border)}
.side .brand{padding:16px;font-weight:800;font-size:17px;display:flex;gap:10px;align-items:center;border-bottom:1px solid rgba(255,255,255,.12);white-space:nowrap}
.side .brand img{height:30px;border-radius:6px}
.side nav{flex:1;overflow-y:auto;padding:8px}
.nav-i{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:10px;cursor:pointer;color:inherit;text-decoration:none;white-space:nowrap;border:0;background:none;width:100%;text-align:left;font-weight:500;opacity:.88}
.nav-i:hover{background:rgba(255,255,255,.1);opacity:1}.nav-i.on{background:rgba(255,255,255,.2);opacity:1;font-weight:700}
.nav-i .ic{width:22px;text-align:center;font-size:17px}
.main{flex:1;margin-left:var(--side);min-width:0;transition:margin .2s}
.collapsed .side{width:64px}.collapsed .main{margin-left:64px}.collapsed .nav-i .tx,.collapsed .brand .tx{display:none}
.top{position:sticky;top:0;background:var(--card);border-bottom:1px solid var(--border);padding:10px 16px;display:flex;align-items:center;gap:10px;z-index:40}
.top h2{margin:0;font-size:18px;flex:1}
#content{padding:16px;max-width:1500px;margin:0 auto}
.bottom{display:none}
.drawer-bg{display:none}
@media(max-width:900px){
 .side{transform:translateX(-100%);width:270px}.show-drawer .side{transform:none}.show-drawer .drawer-bg{display:block;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:45}
 .main,.collapsed .main{margin-left:0}.collapsed .side{width:270px}.collapsed .nav-i .tx,.collapsed .brand .tx{display:inline}
 .bottom{display:flex;position:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--border);z-index:40;padding:4px 4px calc(4px + env(safe-area-inset-bottom));justify-content:space-around}
 .bn{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px;border:0;background:none;color:var(--muted);font-size:11px;cursor:pointer;min-height:50px}
 .bn .ic{font-size:21px}.bn.on{color:var(--primary);font-weight:700}
 .bn.cta .ic{background:var(--primary);color:var(--primary-t);width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:-18px;box-shadow:var(--shadow)}
 #content{padding:12px 12px 90px}.grid{grid-template-columns:1fr}
 /* tablas -> tarjetas */
 table.tbl thead{display:none}table.tbl,table.tbl tbody,table.tbl tr,table.tbl td{display:block;width:100%}
 table.tbl tr{border:1px solid var(--border);border-radius:12px;margin:10px 0;padding:6px 4px;background:var(--card)}
 table.tbl td{border:0;padding:5px 10px;display:flex;justify-content:space-between;gap:12px;text-align:right}
 table.tbl td::before{content:attr(data-label);color:var(--muted);font-size:12px;font-weight:600;text-align:left;flex-shrink:0}
 table.tbl td.noL::before{display:none}.tw{border:0;background:none}
 .md{border-radius:16px}.ov{padding:8px}
 #toasts{bottom:84px}
}
/* público */
.pub-h{position:sticky;top:0;z-index:40;background:var(--card);border-bottom:1px solid var(--border);padding:10px 16px;display:flex;align-items:center;gap:12px}
.pub-h .logo{font-weight:800;font-size:18px;color:var(--primary);display:flex;gap:8px;align-items:center}.pub-h img{height:34px}
.hero{background:linear-gradient(135deg,var(--primary),#2a6f97);color:#fff;padding:46px 18px;text-align:center}
[data-theme=dark] .hero{background:linear-gradient(135deg,#16314f,#1d4a63)}
.hero h1{font-size:clamp(26px,5vw,42px);margin-bottom:8px}.hero p{max-width:640px;margin:0 auto 18px;opacity:.92}
.wrap{max-width:1200px;margin:0 auto;padding:16px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}
.pc{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;box-shadow:var(--shadow);display:flex;flex-direction:column}
.pc .img{height:170px;background:linear-gradient(135deg,#cfe1ee,#e9f1e4) center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:44px;position:relative;cursor:pointer}
.pc .img .badge{position:absolute;top:10px;left:10px}
.pc .bd{padding:12px 14px;display:flex;flex-direction:column;gap:6px;flex:1}
.pc .price{font-size:20px;font-weight:800;color:var(--primary)}
.filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.gal{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px}
.gal img{height:120px;border-radius:10px;cursor:zoom-in;flex-shrink:0}
.lb{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:2500;display:flex;align-items:center;justify-content:center;overflow:auto;cursor:zoom-out}
.lb img{max-width:96vw;max-height:94vh;transition:transform .2s}.lb img.z{max-width:none;max-height:none;width:200vw;cursor:zoom-out}
.media video,.media iframe,.media audio{width:100%;border:0;border-radius:10px;background:#000}.media iframe{height:300px}.media audio{background:none;height:44px}
.map{width:100%;height:280px;border:0;border-radius:12px}
.pubf{padding:26px 16px;text-align:center;color:var(--muted);font-size:13px}
/* voucher */
.vprev{max-width:100%;max-height:340px;border-radius:10px;border:1px solid var(--border)}
.qrv{width:100%;max-height:60vh;border-radius:12px;background:#000;object-fit:cover}
.sug{border-color:var(--warn)!important;background:rgba(233,162,59,.08)!important}
/* IA */
.ai{display:grid;grid-template-columns:240px 1fr;gap:14px}
.chat{display:flex;flex-direction:column;height:calc(100vh - 230px);min-height:420px}
.msgs{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:6px}
.bub{max-width:88%;padding:10px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}
.bub.u{align-self:flex-end;background:var(--primary);color:var(--primary-t)}.bub.a{align-self:flex-start;background:var(--bg);border:1px solid var(--border)}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.chip{border:1px solid var(--border);background:var(--card);border-radius:99px;padding:5px 11px;font-size:12.5px;cursor:pointer}
.acc{border:2px dashed var(--warn);border-radius:12px;padding:10px 12px;margin-top:8px;background:rgba(233,162,59,.08)}
@media(max-width:900px){.ai{grid-template-columns:1fr}.chat{height:calc(100vh - 300px)}}
.login{max-width:410px;margin:8vh auto;padding:0 14px}
.sk{height:14px;background:linear-gradient(90deg,var(--border),var(--bg),var(--border));background-size:200% 100%;animation:sk 1.1s infinite;border-radius:6px;margin:10px 0}
@keyframes sk{from{background-position:200% 0}to{background-position:-200% 0}}
/* ===== DISEÑO V3: panel LMS (admin/vendedor) + sitio inmobiliario (público) + login ===== */
:root{--bg:#f4f5fb;--card:#fff;--text:#1f2347;--muted:#7a7f9a;--primary:#6c5ce7;--primary2:#8e7bff;--primary-t:#fff;--accent:#ff8a3d;--danger:#ef4565;--warn:#ffa94d;--ok:#20c997;--info:#4c8dff;--border:#eceef6;--soft:#f6f7fd;--shadow:0 1px 3px rgba(31,35,71,.05),0 12px 32px rgba(31,35,71,.07);--r:20px;--side:268px;--rail:#fff;--grad:linear-gradient(135deg,#6c5ce7,#8e7bff)}
[data-theme=dark]{--bg:#0e0f1e;--card:#171930;--text:#eceefc;--muted:#9a9fc2;--primary:#8b7cff;--primary2:#a99bff;--primary-t:#fff;--border:#262a47;--soft:#1e2140;--shadow:0 1px 3px rgba(0,0,0,.4),0 12px 32px rgba(0,0,0,.35);--rail:#12142a}
body.pub{--primary:#0f2a43;--primary2:#1d5a8a;--accent:#f5a524;--bg:#f6f7f9;--soft:#f1f3f6;--r:18px;--grad:linear-gradient(135deg,#ffbf3c,#f5a524)}
[data-theme=dark] body.pub{--bg:#0b1624;--card:#122338;--primary:#9cc9f3;--primary2:#5da3e0;--border:#223853;--soft:#17304a;--text:#e9f0f7;--muted:#9fb2c5}
html{scroll-behavior:smooth;scroll-padding-top:80px}
html,body{overflow-x:hidden;font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
img,video,iframe,canvas{max-width:100%}
*{scrollbar-width:thin;scrollbar-color:rgba(130,135,170,.5) transparent}
::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-thumb{background:rgba(130,135,170,.45);border-radius:8px}::-webkit-scrollbar-track{background:transparent}
.ov,.side nav,.tw,.msgs,.gal{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
h1,h2,h3{font-weight:700;letter-spacing:-.01em}
/* iconos SVG */
svg.i{width:1.2em;height:1.2em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-.22em}
.ei{display:inline-flex;align-items:center;margin-right:.3em;vertical-align:middle}.ei:last-child{margin-right:0}
.btn .ei{margin-right:0}
.nav-i .ic,.bn .ic{display:inline-flex;align-items:center;justify-content:center}.nav-i .ic .ei,.bn .ic .ei{margin:0}
.nav-i .ic svg{width:21px;height:21px}.bn .ic svg{width:22px;height:22px}
/* botones */
.btn{border-radius:14px;text-transform:none;font-weight:600;font-size:14px;letter-spacing:0;border:1px solid var(--border);background:var(--card);box-shadow:none;gap:8px;transition:transform .12s,box-shadow .2s,background .2s,border-color .2s,color .2s}
.btn:hover{border-color:var(--primary);color:var(--primary);box-shadow:none;filter:none}.btn:active{transform:scale(.97);box-shadow:none}
.btn-primary{background:var(--grad);color:#fff;border-color:transparent;box-shadow:0 8px 18px rgba(var(--prgb),.3)}
.btn-primary:hover{color:#fff;border-color:transparent;filter:brightness(1.06);box-shadow:0 10px 24px rgba(var(--prgb),.42)}
.btn-ok{background:var(--ok);color:#fff;border-color:transparent}.btn-danger{background:var(--danger);color:#fff;border-color:transparent}
.btn-ok:hover,.btn-danger:hover,.btn-wa:hover{color:#fff;border-color:transparent;filter:brightness(1.07)}
.btn-wa{background:#25d366;color:#fff;border-color:transparent}
.btn-ghost{background:transparent;border-color:transparent}.btn-sm{border-radius:12px;font-size:13px}.btn-lg{border-radius:16px;font-size:15px}
.pub .btn-primary{color:#1b1305;box-shadow:0 8px 18px rgba(245,165,36,.32)}.pub .btn-primary:hover{color:#1b1305;box-shadow:0 10px 24px rgba(245,165,36,.45)}
/* tarjetas y KPIs */
.card,.pc,.tw,.kpi{border:1px solid var(--border);border-radius:var(--r);box-shadow:var(--shadow)}
.card{padding:20px}.card>h3,.card>h2{font-size:17px;font-weight:700}
.kpis{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin:0 0 20px}
.kpi{padding:18px;display:flex;flex-direction:column;gap:2px;position:relative;overflow:hidden;transition:transform .2s,box-shadow .2s}
.kpi:hover{transform:translateY(-2px)}
.kico{width:46px;height:46px;border-radius:15px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;background:#efecff;color:#6c5ce7}.kico svg{width:23px;height:23px}
.kpis .kpi:nth-child(6n+2) .kico{background:#fff0e5;color:#ff8a3d}.kpis .kpi:nth-child(6n+3) .kico{background:#e2f8f1;color:#12a57a}
.kpis .kpi:nth-child(6n+4) .kico{background:#fde8ef;color:#e0457b}.kpis .kpi:nth-child(6n+5) .kico{background:#e5eeff;color:#2f6fe0}.kpis .kpi:nth-child(6n+6) .kico{background:#fff6dd;color:#d99100}
[data-theme=dark] .kico{background:rgba(var(--prgb),.22);color:#bdb3ff}[data-theme=dark] .kpis .kpi:nth-child(6n+2) .kico{background:rgba(255,138,61,.2);color:#ffb27d}[data-theme=dark] .kpis .kpi:nth-child(6n+3) .kico{background:rgba(32,201,151,.2);color:#6fe3bd}[data-theme=dark] .kpis .kpi:nth-child(6n+4) .kico{background:rgba(240,101,149,.2);color:#ff9bbd}[data-theme=dark] .kpis .kpi:nth-child(6n+5) .kico{background:rgba(76,141,255,.2);color:#9bbfff}[data-theme=dark] .kpis .kpi:nth-child(6n+6) .kico{background:rgba(255,177,0,.2);color:#ffd166}
.kpi .l{font-size:13px;color:var(--muted);text-transform:none;letter-spacing:0;font-weight:500}
.kpi .v{font-size:27px;font-weight:800;letter-spacing:-.02em;color:var(--text);line-height:1.2;margin-top:0}
.kpi .s{font-size:12.5px;color:var(--muted);margin-top:6px}
.welcome{background:linear-gradient(120deg,#5a49d6,#8e7bff);color:#fff;border-radius:24px;padding:24px 26px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden;box-shadow:0 18px 40px rgba(var(--prgb),.28)}
.welcome::before{content:"";position:absolute;right:90px;bottom:-80px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.1)}
.welcome::after{content:"";position:absolute;right:-50px;top:-70px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.12)}
.welcome h3{font-size:23px;font-weight:800;margin:0 0 4px;color:#fff}.welcome p{margin:0;opacity:.92}.welcome .row{position:relative;z-index:1}
.welcome .btn{background:#fff;color:#4a3cc2;border-color:transparent;box-shadow:0 8px 18px rgba(0,0,0,.14)}.welcome .btn:hover{color:#4a3cc2;filter:brightness(.97)}
/* formularios */
label.f{font-size:12.5px;font-weight:600}
label.f input,label.f select,label.f textarea,.inp{border-radius:14px;background:var(--soft);border:1px solid transparent;transition:box-shadow .15s,border-color .15s,background .15s}
label.f input:focus,label.f select:focus,label.f textarea:focus,.inp:focus{outline:0;border-color:var(--primary);background:var(--card);box-shadow:0 0 0 4px rgba(var(--prgb),.14)}
.pub label.f input:focus,.pub .inp:focus{box-shadow:0 0 0 4px rgba(245,165,36,.2);border-color:var(--accent)}
.badge{font-weight:600;border-radius:99px;padding:3px 11px}
.b-ok{background:#e2f8f1;color:#0b8a63}.b-warn{background:#fff3df;color:#a8620a}.b-danger{background:#fde8ec;color:#c52646}.b-info{background:#e5eeff;color:#2a63c9}.b-muted{background:#eef0f6;color:#5b6180}
/* tablas */
.tw{overflow-x:auto}
table.tbl th{background:var(--soft);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:13px 14px;border:0}
table.tbl td{padding:13px 14px;border-top:1px solid var(--border)}table.tbl tr:hover td{background:rgba(var(--prgb),.05)}
.tabs{border-bottom:0;gap:6px;background:var(--soft);padding:5px;border-radius:16px;width:max-content;max-width:100%;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}
.tab{border:0;border-radius:12px;padding:9px 16px;white-space:nowrap;font-weight:600;border-bottom:0!important}.tab.on{background:var(--card);color:var(--primary);box-shadow:0 2px 8px rgba(31,35,71,.1)}
/* modal */
.ov{background:rgba(20,18,50,.5);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:fin .15s}
.md{border-radius:26px;box-shadow:0 30px 70px rgba(20,18,50,.35);animation:mup .22s}
.md-h{padding:20px 24px 8px;border:0}.md-h h3{font-size:20px;font-weight:800}.md-b{padding:10px 24px 18px}.md-f{border:0;padding:8px 24px 22px}
.x{width:36px;height:36px;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}.x:hover{background:var(--border)}
@keyframes fin{from{opacity:0}to{opacity:1}}@keyframes mup{from{transform:translateY(14px) scale(.98);opacity:0}to{transform:none;opacity:1}}
/* alertas */
#toasts{right:22px;left:auto;top:calc(18px + env(safe-area-inset-top));bottom:auto;align-items:flex-end;max-width:min(92vw,400px)}
.toast,.toast.ok,.toast.err{background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:18px;padding:12px 18px 12px 12px;display:flex;align-items:center;gap:12px;font-weight:600;font-size:14px;box-shadow:0 16px 40px rgba(31,35,71,.2)}
.toast::before{content:"i";width:34px;height:34px;border-radius:12px;background:#efecff;color:#6c5ce7;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-style:italic;flex-shrink:0}
.toast.ok::before{content:"✓";background:#e2f8f1;color:#12a57a;font-style:normal}.toast.err::before{content:"!";background:#fde8ec;color:#e03355;font-style:normal}
#bar{background:var(--grad);height:3px}
.acc{border-radius:18px}.bub{border-radius:18px}.bub.u{border-bottom-right-radius:6px;background:var(--grad)}.bub.a{border-bottom-left-radius:6px;background:var(--soft);border-color:transparent}
/* barra lateral */
.side{background:var(--rail);color:var(--text);border-right:1px solid var(--border);box-shadow:none}
.side .brand{border:0;margin:0;padding:22px 20px 14px;font-size:19px;font-weight:800;color:var(--text)}
.side .brand>span:first-child{width:42px;height:42px;border-radius:14px;background:var(--grad);color:#fff;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 8px 18px rgba(var(--prgb),.35);font-size:20px}
.side .brand img{height:42px;border-radius:12px}
.side nav{padding:8px 14px}
.nav-i{border-radius:14px;padding:12px 14px;color:var(--muted);font-weight:600;font-size:14.5px;opacity:1;gap:14px;margin-bottom:2px;transition:background .15s,color .15s}
.nav-i:hover{background:var(--soft);color:var(--text)}
.nav-i.on{background:var(--grad);color:#fff;box-shadow:0 10px 22px rgba(var(--prgb),.35);font-weight:700}
.collapsed .nav-i{justify-content:center;padding:12px 0}.collapsed .side nav{padding:8px 10px}.collapsed .brand{justify-content:center;padding:20px 0 12px}
/* cabecera */
.top{background:rgba(244,245,251,.86);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:0;padding:14px 24px;padding-top:calc(14px + env(safe-area-inset-top));gap:12px;transition:box-shadow .2s}
[data-theme=dark] .top{background:rgba(14,15,30,.86)}body.sc .top{box-shadow:0 6px 20px rgba(31,35,71,.1)}
.top h2{font-size:22px;font-weight:800;letter-spacing:-.02em}
.top .btn{min-width:42px;height:42px;padding:0 12px;border-radius:14px}
.usrchip{display:flex;align-items:center;gap:10px;border:1px solid var(--border);background:var(--card);border-radius:99px;padding:4px 16px 4px 4px;cursor:pointer;color:var(--text);font-weight:700}
.usrchip:hover{border-color:var(--primary)}
.usrchip .av{width:34px;height:34px;border-radius:50%;background:var(--grad);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px}
.usrchip .un{display:flex;flex-direction:column;line-height:1.15;text-align:left;font-size:13.5px}.usrchip small{color:var(--muted);font-weight:500;font-size:11px}
#content{padding:8px 24px 32px}
/* ===== sitio público ===== */
.pub-h{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);padding:0;display:block}
[data-theme=dark] .pub-h{background:rgba(11,22,36,.92)}
.pub-in{max-width:1240px;margin:0 auto;padding:12px 20px;padding-top:calc(12px + env(safe-area-inset-top));display:flex;align-items:center;gap:14px}
.pub-h .logo{font-weight:800;font-size:19px;color:var(--text);display:flex;gap:10px;align-items:center;letter-spacing:-.01em}
.pub-h .logo .lg{width:42px;height:42px;border-radius:13px;background:linear-gradient(135deg,#0f2a43,#1d5a8a);color:#ffbf3c;display:inline-flex;align-items:center;justify-content:center;font-size:21px}
.pub-h img{height:42px;border-radius:10px}
.pnav{display:flex;gap:2px;margin-left:16px}.pnav button{border:0;background:none;padding:9px 14px;border-radius:12px;font-weight:600;color:var(--text);cursor:pointer;font-size:14.5px}.pnav button:hover{background:var(--soft);color:var(--primary)}
.hero,[data-theme=dark] .hero{position:relative;overflow:hidden;color:#fff;padding:86px 20px 130px;text-align:center;background:radial-gradient(900px 420px at 88% 0,rgba(245,165,36,.3),transparent 60%),radial-gradient(700px 420px at 0 100%,rgba(45,127,190,.38),transparent 60%),linear-gradient(135deg,#091b2d,#12395c)}
.hero::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 2px,transparent 2px 46px);pointer-events:none}
.hero::after{content:"";position:absolute;left:-5%;right:-5%;bottom:-1px;height:70px;background:var(--bg);border-radius:50% 50% 0 0/100% 100% 0 0}
.hero-in{max-width:900px;margin:0 auto;position:relative;z-index:1}
.hero h1{font-size:clamp(31px,5.6vw,58px);line-height:1.07;font-weight:800;letter-spacing:-.03em;margin:16px 0 14px;color:#fff}
.hero h1 em{font-style:normal;background:linear-gradient(90deg,#ffd98a,#f5a524);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{max-width:640px;margin:0 auto;font-size:clamp(15px,2vw,18px);opacity:.9;color:#e7eef6}
.eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);padding:7px 14px;border-radius:99px;font-size:13px;font-weight:600;color:#ffe3a8}
.eyebrow.dark{background:#fff4dc;border-color:#fde3ab;color:#9a6200}[data-theme=dark] .eyebrow.dark{background:rgba(245,165,36,.15);border-color:rgba(245,165,36,.3);color:#ffd27a}
.sbox{display:flex;align-items:center;gap:10px;background:#fff;border-radius:22px;padding:8px 8px 8px 20px;box-shadow:0 26px 60px rgba(0,0,0,.3);max-width:700px;margin:30px auto 0;color:#1d2733}
.sbox .sic{color:#7a8794;display:flex}.sbox .sic svg{width:22px;height:22px}
.sbox .inp{border:0!important;background:transparent!important;box-shadow:none!important;min-height:50px;font-size:16px;color:#1d2733;max-width:none!important}
.sbox .btn{flex-shrink:0}
.hstats{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:30px}
.hstat{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:18px;padding:12px 22px;min-width:150px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.hstat b{display:block;font-size:25px;font-weight:800}.hstat span{font-size:12.5px;opacity:.85}
.wrap{max-width:1240px;padding:30px 20px 44px}
.sec-h{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin:6px 0 20px}
.sec-h h2{font-size:clamp(24px,3.2vw,34px);font-weight:800;letter-spacing:-.025em;margin:10px 0 4px;color:var(--text)}.sec-h p{margin:0}
.fpanel{padding:16px;margin-bottom:22px;border-radius:20px}.filters{margin:0;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}
.cards{grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:22px}
.pc{border-radius:22px;overflow:hidden;transition:transform .25s,box-shadow .25s;background:var(--card)}
.pc:hover{transform:translateY(-4px);box-shadow:0 22px 46px rgba(15,42,67,.18)}
.pc .img{height:210px;background:linear-gradient(135deg,#d7e6f3,#eef3e6) center/cover no-repeat;position:relative;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#5d7a94}
.pc .img::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.3));pointer-events:none}
.pc .img .badge{position:absolute;top:14px;left:14px;z-index:1;box-shadow:0 4px 12px rgba(0,0,0,.15)}
.pc .img .ph svg{width:54px;height:54px;opacity:.5}
.pc .bd{padding:16px 18px 18px;gap:8px}
.pc .t{font-size:17px;font-weight:700;color:var(--text);letter-spacing:-.01em}
.pc .meta{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--muted);align-items:center}.pc .mi{display:inline-flex;align-items:center;gap:6px}
.pc .price{font-size:23px;font-weight:800;color:var(--text);letter-spacing:-.02em}.pc .price small{font-size:12px;color:var(--muted);font-weight:600;display:block;letter-spacing:0}
.pc .row{margin-top:auto;padding-top:12px;border-top:1px dashed var(--border)}
.why{background:var(--card);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.why-in{max-width:1240px;margin:0 auto;padding:46px 20px}
.feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:18px;margin-top:22px}
.feat>div{background:var(--soft);border-radius:20px;padding:22px}
.feat .fi{width:50px;height:50px;border-radius:16px;background:var(--grad);color:#1b1305;display:flex;align-items:center;justify-content:center;margin-bottom:14px}.feat .fi svg{width:24px;height:24px}
.feat b{display:block;font-size:16px;margin-bottom:6px;color:var(--text)}.feat p{margin:0;color:var(--muted);font-size:14px}
.cta{max-width:1240px;margin:38px auto;padding:0 20px}
.cta-in{border-radius:28px;background:radial-gradient(500px 260px at 100% 0,rgba(245,165,36,.3),transparent 60%),linear-gradient(135deg,#091b2d,#12395c);color:#fff;padding:46px 26px;text-align:center}
.cta-in h2{font-size:clamp(23px,3.4vw,34px);font-weight:800;margin:0 0 8px;color:#fff}.cta-in p{margin:0 auto 20px;max-width:560px;opacity:.88}
.cta-in .btn-wa{min-height:50px;padding:0 24px;font-size:15px}
.pubf{background:#091b2d;color:#c6d3e0;padding:30px 20px;text-align:left;font-size:14px}
.pubf-in{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center}.pubf b{color:#fff}
/* ===== login ===== */
body.auth{background:var(--bg)}
.auth{display:grid;grid-template-columns:1.05fr 1fr;min-height:100vh}
.auth-art{background:radial-gradient(600px 400px at 95% 0,rgba(255,255,255,.22),transparent 60%),linear-gradient(150deg,#5646d4,#8e7bff 62%,#b8a4ff);color:#fff;padding:48px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.auth-art::after{content:"";position:absolute;right:-90px;bottom:-90px;width:320px;height:320px;border-radius:50%;background:rgba(255,255,255,.1)}
.auth-art h2{font-size:clamp(26px,3vw,38px);font-weight:800;line-height:1.15;margin:0 0 10px;color:#fff;max-width:460px}.auth-art p{opacity:.9;max-width:440px;margin:0}
.auth-brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:20px}.auth-brand .lg{width:46px;height:46px;border-radius:15px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:22px}
.auth-li{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:12px;position:relative;z-index:1}.auth-li li{display:flex;gap:12px;align-items:center;font-weight:600}
.auth-li .ei{background:rgba(255,255,255,.2);width:32px;height:32px;border-radius:11px;justify-content:center;margin:0}
.auth-form{display:flex;align-items:center;justify-content:center;padding:28px 18px}
.auth-form .card{width:100%;max-width:430px;padding:32px;border-radius:28px}
/* móvil */
@media(max-width:900px){
 .top{padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top))}.top h2{font-size:19px}
 .usrchip{padding:3px}.usrchip .un{display:none}
 .side{width:min(300px,84vw);border-radius:0 26px 26px 0}
 .nav-i,.collapsed .nav-i{padding:13px 14px;min-height:48px;justify-content:flex-start}
 #content,.collapsed #content{padding:6px 14px 110px}
 .bottom{left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));border:1px solid var(--border);border-radius:26px;background:var(--card);padding:6px;box-shadow:0 14px 34px rgba(31,35,71,.18)}
 .bn{color:var(--muted);border-radius:20px;min-height:54px;font-size:10.5px;font-weight:600}
 .bn.on{color:var(--primary);background:rgba(var(--prgb),.12);font-weight:700}
 .bn.cta{background:none}.bn.cta .ic{background:var(--grad);color:#fff;width:50px;height:50px;margin-top:-26px;border:4px solid var(--bg);box-shadow:0 10px 22px rgba(var(--prgb),.45)}
 #toasts{left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));align-items:stretch;max-width:none}
 .kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.kpi{padding:14px}.kico{width:40px;height:40px;border-radius:13px;margin-bottom:10px}.kico svg{width:20px;height:20px}.kpi .v{font-size:21px}.kpi .l{font-size:12px}
 .welcome{padding:20px;border-radius:22px}.welcome h3{font-size:20px}
 .chartbox{height:230px}
 table.tbl tr{border:1px solid var(--border);border-radius:18px;box-shadow:var(--shadow);padding:8px 4px;margin:12px 0}table.tbl td{padding:6px 12px;border:0}
 .ov{align-items:flex-end;padding:0}
 .md,.md.w,.md.xl{max-width:none;width:100%;border-radius:26px 26px 0 0;max-height:92vh;max-height:92dvh;overflow-y:auto;margin:0;animation:sheet .26s ease-out;padding-bottom:env(safe-area-inset-bottom)}
 .md::before{content:"";display:block;width:44px;height:5px;border-radius:9px;background:var(--border);margin:10px auto 0}
 .md-h{position:sticky;top:0;background:var(--card);z-index:2}.md-f{position:sticky;bottom:0;background:var(--card);z-index:2;flex-wrap:nowrap}.md-f .btn{flex:1}
 @keyframes sheet{from{transform:translateY(100%)}to{transform:none}}
 input,select,textarea,label.f input,label.f select,label.f textarea,.inp{font-size:16px!important}
 .btn{min-height:44px}.btn-sm{min-height:38px}.grid{grid-template-columns:1fr}
 .pnav{display:none}.pub-in{padding-left:14px;padding-right:14px}
 .hero,[data-theme=dark] .hero{padding:52px 16px 100px}.sbox{flex-wrap:wrap;padding:10px;border-radius:20px}.sbox .sic{display:none}.sbox .inp{flex:1 1 100%;padding-left:8px}.sbox .btn{flex:1 1 100%}
 .hstat{min-width:0;flex:1 1 30%;padding:10px 12px}.hstat b{font-size:20px}
 .wrap{padding:22px 14px 36px}.cards{gap:16px}.pc .img{height:190px}.filters{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cta-in{padding:34px 18px;border-radius:24px}.why-in{padding:34px 16px}
 .auth{grid-template-columns:1fr}.auth-art{padding:26px 22px 30px}.auth-art .auth-li{display:none}.auth-art h2{font-size:23px}.auth-form{padding:18px 14px 40px}.auth-form .card{padding:24px;margin-top:-22px;position:relative}
 .lb img.z{width:260vw}.media iframe{height:220px}.map{height:230px}
}
@media(max-width:380px){.kpi .v{font-size:19px}.btn{padding:9px 11px}.tab{padding:8px 12px}.bn{font-size:10px}}
@media(hover:none){.btn:hover{border-color:var(--border);color:inherit}.btn-primary:hover{color:#fff}table.tbl tr:hover td{background:none}.pc:hover,.kpi:hover{transform:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
/* ===== V4: marca, login con fondo difuminado y escala compacta ===== */
:root{--prgb:108,92,231}
.lgm{width:40px;height:40px;flex-shrink:0;display:block;filter:drop-shadow(0 6px 12px rgba(var(--prgb),.35))}
.lgimg{height:40px;max-width:150px;object-fit:contain;background:#fff;padding:4px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.14);flex-shrink:0}
.brand .tx,.logo .tx,.a-brand .tx{display:flex;flex-direction:column;line-height:1.15;min-width:0}
.brand .tx b,.logo .tx b,.a-brand .tx b{font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}
.brand small,.logo small,.a-brand small{font-size:10.5px;font-weight:500;color:var(--muted);letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}
.side .brand{gap:11px}.side .brand img{height:40px}
.pub-h .logo{gap:11px}.pub-h .logo img{height:40px}
/* login */
body.auth{background:#0d0b24;display:block;grid-template-columns:none;min-height:0}
.auth2{position:relative;min-height:100vh;min-height:100dvh;overflow:hidden;display:flex;flex-direction:column;color:#fff;background:#0d0b24}
.a-bg{position:absolute;inset:-50px;background:center/cover no-repeat;filter:blur(var(--blur,12px)) saturate(1.15);transform:scale(1.04)}
.a-mesh{position:absolute;inset:0;overflow:hidden;background:radial-gradient(1200px 700px at 15% 8%,#241d63,transparent 60%),#0d0b24}
.a-mesh i{position:absolute;border-radius:50%;filter:blur(72px);animation:drift 18s ease-in-out infinite alternate}
.a-mesh i:nth-child(1){width:520px;height:520px;left:-120px;top:-110px;background:var(--primary);opacity:.8}
.a-mesh i:nth-child(2){width:460px;height:460px;right:-90px;top:18%;background:#ff8a3d;opacity:.42;animation-duration:23s;animation-delay:-6s}
.a-mesh i:nth-child(3){width:560px;height:560px;left:30%;bottom:-240px;background:var(--primary2);opacity:.55;animation-duration:27s;animation-delay:-12s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(70px,46px) scale(1.18)}}
.a-veil{position:absolute;inset:0;background:linear-gradient(120deg,rgba(10,8,34,.74),rgba(10,8,34,.34) 55%,rgba(10,8,34,.62))}
.a-in{position:relative;z-index:2;flex:1;display:grid;grid-template-columns:1.1fr 440px;gap:56px;align-items:center;max-width:1120px;width:100%;margin:0 auto;padding:40px 26px}
.a-brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:17px;margin-bottom:34px}.a-brand small{color:rgba(255,255,255,.72)}.a-brand .lgimg{height:44px}
.a-info h2{font-size:clamp(24px,3.2vw,38px);line-height:1.12;font-weight:800;letter-spacing:-.03em;margin:0 0 10px;color:#fff;max-width:520px}
.a-info p{margin:0;font-size:14px;opacity:.86;max-width:460px}
.a-li{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:11px}.a-li li{display:flex;gap:11px;align-items:center;font-weight:600;font-size:13px}
.a-li .ei{background:rgba(255,255,255,.16);width:30px;height:30px;border-radius:10px;justify-content:center;margin:0;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.a-card{background:rgba(255,255,255,.86);color:#1f2347;-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border:1px solid rgba(255,255,255,.6);border-radius:26px;padding:30px;box-shadow:0 30px 80px rgba(5,4,25,.45)}
[data-theme=dark] .a-card{background:rgba(23,25,48,.8);color:#eceefc;border-color:rgba(255,255,255,.12)}
.a-card h3{font-size:22px;font-weight:800;margin:0 0 3px}.a-card .sub{color:var(--muted);margin:0 0 18px;font-size:13px}
.a-card .a-mark{display:flex;margin-bottom:16px}
.a-foot{position:relative;z-index:2;text-align:center;font-size:11.5px;opacity:.7;padding:0 0 16px}
.a-theme{position:absolute;top:calc(14px + env(safe-area-inset-top));right:16px;z-index:3;background:rgba(255,255,255,.16)!important;border-color:rgba(255,255,255,.3)!important;color:#fff!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.pw{position:relative;display:block}.pw input{padding-right:44px!important}
.pwb{position:absolute;right:5px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;background:none;color:var(--muted);cursor:pointer;border-radius:10px;display:flex;align-items:center;justify-content:center}.pwb:hover{background:var(--soft);color:var(--text)}
/* configuración de marca */
.bk{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px;margin-bottom:16px}
.bk-box{background:var(--soft);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
.bk-box h4{margin:0;font-size:13px;font-weight:700}
.bk-prev{height:92px;border-radius:14px;background:repeating-conic-gradient(#e9ebf3 0 25%,#fff 0 50%) 0 0/16px 16px;display:flex;align-items:center;justify-content:center;overflow:hidden}
[data-theme=dark] .bk-prev{background:repeating-conic-gradient(#242846 0 25%,#1b1e38 0 50%) 0 0/16px 16px}
.bk-prev img{max-height:70px;max-width:80%;object-fit:contain}
.bk-bg{height:120px;border-radius:14px;overflow:hidden;position:relative;background:linear-gradient(135deg,var(--primary),var(--primary2))}
.bk-bg>div{position:absolute;inset:-20px;background:center/cover no-repeat}
.bk-bg span{position:absolute;inset:0;background:rgba(10,8,34,.35);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:12px}
input[type=range]{width:100%;accent-color:var(--primary);min-height:0!important;padding:0!important;background:none!important;border:0!important}
label.f input[type=color],input[type=color]{padding:3px!important;min-height:36px!important;width:84px;cursor:pointer}
/* ===== escala compacta (letra, iconos y espacios pequeños) ===== */
html,body{font-size:13px;line-height:1.42}
.small{font-size:11.5px}
svg.i{width:1.08em;height:1.08em;stroke-width:1.8}
.btn{font-size:12.5px;min-height:34px;padding:6px 12px;gap:6px;border-radius:12px}.btn-sm{font-size:11.5px;min-height:28px;padding:4px 9px;border-radius:10px}.btn-lg{font-size:13.5px;min-height:42px;padding:9px 18px;border-radius:14px}
label.f{font-size:11.5px;gap:3px}label.f input,label.f select,label.f textarea,.inp{font-size:13px;min-height:36px;padding:7px 11px;border-radius:12px}label.f textarea{min-height:64px}
label.chk{font-size:12.5px}label.chk input{width:16px;height:16px}
.card{padding:16px}.card>h3,.card>h2{font-size:15px}h2{font-size:18px}h3{font-size:15px}
.badge{font-size:10.5px;padding:2px 9px}
.kpis{grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:12px;margin-bottom:16px}
.kpi{padding:14px}.kico{width:36px;height:36px;border-radius:12px;margin-bottom:9px}.kico svg{width:18px;height:18px}
.kpi .l{font-size:11.5px}.kpi .v{font-size:20px}.kpi .s{font-size:11px;margin-top:4px}
.welcome{padding:18px 20px;border-radius:20px;background:linear-gradient(120deg,var(--primary),var(--primary2))}.welcome h3{font-size:18px}.welcome p{font-size:12.5px}
.nav-i{font-size:13px;padding:9px 12px;gap:11px;border-radius:12px}.nav-i .ic svg{width:18px;height:18px}.nav-i .ic{width:20px}
.side .brand{padding:18px 16px 10px;font-size:15.5px}.side nav{padding:6px 12px}.lgm{width:36px;height:36px}.lgimg{height:36px}
.top{padding:10px 20px}.top h2{font-size:17px}.top .btn{min-width:36px;height:36px;padding:0 10px}
.usrchip{padding:3px 13px 3px 3px;gap:8px}.usrchip .av{width:30px;height:30px;font-size:12.5px}.usrchip .un{font-size:12px}.usrchip small{font-size:10px}
#content{padding:6px 20px 28px}
table.tbl{font-size:12.5px}table.tbl th{font-size:10.5px;padding:10px 12px}table.tbl td{padding:9px 12px}
.tab{font-size:12.5px;padding:7px 13px}.chip{font-size:11.5px;padding:4px 10px}
.md-h{padding:16px 20px 6px}.md-h h3{font-size:17px}.md-b{padding:8px 20px 14px;font-size:13px}.md-f{padding:6px 20px 18px}.x{width:30px;height:30px;font-size:18px}
.toast,.toast.ok,.toast.err{font-size:12.5px;padding:10px 15px 10px 10px}.toast::before{width:28px;height:28px;border-radius:10px}
.bub{font-size:13px;padding:9px 12px}
/* público */
.pub-in{padding-top:10px;padding-bottom:10px}.pnav button{font-size:13px;padding:7px 12px}
.hero,[data-theme=dark] .hero{padding:68px 20px 112px}.hero h1{font-size:clamp(26px,4.6vw,46px)}.hero p{font-size:clamp(13.5px,1.7vw,16px)}
.eyebrow{font-size:11.5px;padding:6px 12px}.sbox .inp{font-size:14px;min-height:44px}.hstat b{font-size:21px}.hstat span{font-size:11.5px}.hstat{padding:10px 18px;min-width:130px}
.sec-h h2{font-size:clamp(21px,2.6vw,28px)}
.cards{gap:18px;grid-template-columns:repeat(auto-fill,minmax(min(272px,100%),1fr))}.pc .img{height:178px}.pc .t{font-size:15px}.pc .price{font-size:20px}.pc .meta{font-size:12px}.pc .bd{padding:14px 16px 16px}
.feat b{font-size:14px}.feat p{font-size:12.5px}.feat .fi{width:42px;height:42px}.feat .fi svg{width:20px;height:20px}
.cta-in h2{font-size:clamp(20px,3vw,28px)}.pubf{font-size:12.5px}
/* móvil */
@media(max-width:900px){
 .top{padding:8px 12px}.top h2{font-size:16px}
 #content,.collapsed #content{padding:4px 12px 104px}
 .bn{font-size:9.5px;min-height:50px}.bn .ic svg{width:20px;height:20px}.bn.cta .ic{width:46px;height:46px}
 .nav-i,.collapsed .nav-i{padding:11px 13px;min-height:42px}
 .kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.kpi{padding:12px}.kico{width:32px;height:32px;margin-bottom:8px}.kico svg{width:16px;height:16px}.kpi .v{font-size:18px}.kpi .l{font-size:11px}
 .welcome{padding:16px}.welcome h3{font-size:16.5px}
 input,select,textarea,label.f input,label.f select,label.f textarea,.inp{font-size:16px!important}
 .btn{min-height:40px}.btn-sm{min-height:34px}
 .hero,[data-theme=dark] .hero{padding:44px 16px 92px}.hero h1{font-size:26px}
 .cards{grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr))}
 .a-in{grid-template-columns:1fr;gap:20px;padding:64px 16px 20px;align-items:start}.a-brand{margin-bottom:16px}.a-info h2{font-size:21px}.a-li{display:none}.a-card{padding:22px;border-radius:22px}
}
@media(max-width:380px){.kpi .v{font-size:17px}.bn{font-size:9px}}
/* ===== V5: tablas compactas, barra de filtros, estado vacío y fondo con más color ===== */
:root{--bg:#e9ecf8;--border:#dfe3f2;--soft:#f1f3fc;--shadow:0 1px 2px rgba(31,35,71,.06),0 8px 24px rgba(31,35,71,.07)}
[data-theme=dark]{--bg:#0b0c1a;--border:#262a4a;--soft:#1d2040}
html{background:var(--bg)}
body:not(.pub):not(.auth){background:radial-gradient(1000px 420px at 85% -120px,rgba(var(--prgb),.2),transparent 70%),radial-gradient(700px 360px at -5% 110%,rgba(var(--prgb),.1),transparent 70%),var(--bg);background-attachment:fixed}
body:not(.pub):not(.auth) .side{background:linear-gradient(180deg,#ffffff,#eef0fc)}
[data-theme=dark] body:not(.pub):not(.auth) .side{background:linear-gradient(180deg,#14162e,#0f1126)}
.top{background:rgba(233,236,248,.82);border-bottom:1px solid rgba(var(--prgb),.1)}[data-theme=dark] .top{background:rgba(11,12,26,.82)}
.card,.tw,.kpi{border-color:var(--border)}
/* tamaños aún más compactos */
html,body{font-size:12.5px}.btn{font-size:12px;min-height:32px;padding:5px 11px}.btn-sm{font-size:11px;min-height:26px;padding:3px 8px}
label.f input,label.f select,label.f textarea,.inp{font-size:12.5px;min-height:34px}
.nav-i{font-size:12.5px;padding:8px 12px}.nav-i .ic svg{width:17px;height:17px}.top h2{font-size:16px}
/* barra de búsqueda y filtros */
.lv-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:9px 10px;margin-bottom:12px;box-shadow:var(--shadow)}
.lv-bar .inp{background:var(--soft);min-height:34px;font-size:12px;border-radius:11px;width:auto}
.lv-bar select.inp{padding-right:26px;max-width:190px}
.lv-s{position:relative;display:flex;align-items:center;flex:1 1 220px;max-width:380px}
.lv-s svg{position:absolute;left:11px;width:15px;height:15px;color:var(--muted);pointer-events:none}
.lv-s .inp{width:100%;padding-left:33px;max-width:none!important}
.lv-bar .grow{flex:1}
/* tabla */
.tw{border-radius:16px;background:var(--card)}
table.tbl{font-size:11.5px}
table.tbl th{background:rgba(var(--prgb),.09);color:var(--text);font-size:10px;letter-spacing:.06em;padding:9px 12px;border-bottom:1px solid rgba(var(--prgb),.14);white-space:nowrap}
[data-theme=dark] table.tbl th{background:rgba(var(--prgb),.22)}
table.tbl td{padding:8px 12px;border-top:1px solid var(--border);color:var(--text)}
table.tbl tbody tr:nth-child(even) td{background:rgba(var(--prgb),.035)}
table.tbl tbody tr:hover td{background:rgba(var(--prgb),.09)}
table.tbl td b{font-weight:700}
table.tbl .badge{font-size:9.5px;padding:2px 8px}
table.tbl .btn-sm{font-size:10.5px;min-height:24px;padding:2px 8px;border-radius:9px}
.acts{gap:5px}
.pager{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:7px 12px;margin-top:10px;box-shadow:var(--shadow)}
/* estado vacío */
.lv-empty{background:var(--card);border:1.5px dashed rgba(var(--prgb),.38);border-radius:20px;padding:40px 20px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:var(--muted);font-size:12px}
.lv-ei{width:58px;height:58px;border-radius:20px;background:rgba(var(--prgb),.12);color:var(--primary);display:flex;align-items:center;justify-content:center;margin-bottom:8px}.lv-ei svg{width:27px;height:27px}
.lv-empty b{font-size:14px;color:var(--text);font-weight:700}
@media(max-width:900px){
 .tw{background:none;border:0;box-shadow:none;overflow:visible}
 .lv-bar{padding:8px}.lv-s{flex:1 1 100%;max-width:none}.lv-bar select.inp{flex:1 1 40%;max-width:none}
 table.tbl tr{border:1px solid var(--border);background:var(--card)}table.tbl tbody tr:nth-child(even) td,table.tbl tbody tr:hover td{background:none}
 table.tbl td{font-size:12px;padding:5px 12px}table.tbl td::before{font-size:10.5px}
 .btn{min-height:38px}.btn-sm{min-height:32px}
}
/* ===== V6: menú lateral de color (degradado de la marca) con texto claro ===== */
:root{--side1:#4a3fb8;--side2:#1d1946}
body:not(.pub):not(.auth) .side,[data-theme=dark] body:not(.pub):not(.auth) .side{background:radial-gradient(260px 220px at 100% 0,rgba(255,255,255,.16),transparent 70%),radial-gradient(240px 240px at 0 100%,rgba(var(--prgb),.55),transparent 70%),linear-gradient(180deg,var(--side1),var(--side2));color:#fff;border-right:0;box-shadow:8px 0 32px rgba(20,16,60,.28)}
.side>*{position:relative;z-index:1}
.side .brand,.side .brand b{color:#fff}
.side .brand small{color:rgba(255,255,255,.68)}
.side .brand .lgm{filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}
/* nombres largos de empresa: hasta 2 líneas en vez de cortarse con «…» */
.brand .tx.long b,.logo .tx.long b,.a-brand .tx.long b{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.86em;line-height:1.12;max-width:190px;overflow-wrap:normal}
.brand .tx.long small,.logo .tx.long small,.a-brand .tx.long small{max-width:190px;margin-top:2px}
@media(max-width:560px){.logo .tx.long b{font-size:.8em;max-width:150px}.logo .tx.long small{max-width:150px}}
.side nav{scrollbar-color:rgba(255,255,255,.28) transparent}.side nav::-webkit-scrollbar-thumb{background:rgba(255,255,255,.28)}
.side .nav-i{color:rgba(255,255,255,.8);transition:background .18s,color .18s,transform .18s,box-shadow .18s}
.side .nav-i:hover{background:rgba(255,255,255,.13);color:#fff;transform:translateX(3px)}
.side .nav-i.on{background:#fff;color:var(--side1);font-weight:700;box-shadow:0 10px 26px rgba(8,6,30,.35);transform:none}
.side .nav-i.on .ic{color:var(--primary)}
.side .nav-i.on::after{content:"";margin-left:auto;width:6px;height:6px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 4px rgba(var(--prgb),.18)}
.collapsed .side .nav-i.on::after{display:none}.collapsed .side .nav-i:hover{transform:none}
.side>div:last-child{border-top:1px solid rgba(255,255,255,.12);margin:4px 12px 0;padding:8px 0!important}
.side>div:last-child .nav-i{color:rgba(255,255,255,.7)}
@media(max-width:900px){.side{border-radius:0 26px 26px 0}}
/* ===== V7: formularios y ventanas legibles (claro/oscuro/celular) ===== */
:root{--bd2:#c9cfe8;color-scheme:light}
[data-theme=dark]{--bd2:#3b4172;color-scheme:dark}
label.f{color:var(--text);font-weight:600;font-size:12px;letter-spacing:.005em}
label.f .small.muted{color:var(--muted)}
.rq{color:#e03355;font-weight:800;margin-left:2px}
label.f input,label.f select,label.f textarea,select.inp,.md .inp{background:var(--card);border:1.5px solid var(--bd2);color:var(--text);border-radius:12px;font-weight:500}
label.f input:hover,label.f select:hover,label.f textarea:hover{border-color:rgba(var(--prgb),.55)}
label.f input:focus,label.f select:focus,label.f textarea:focus,.md .inp:focus{border-color:var(--primary);background:var(--card);box-shadow:0 0 0 4px rgba(var(--prgb),.16)}
label.f input[type=range],label.f input[type=color]{border:0;box-shadow:none}
::placeholder{color:var(--muted);opacity:.75}
input[readonly],textarea[readonly],input:disabled,select:disabled,textarea:disabled{background:var(--soft)!important;color:var(--muted)!important;border-style:dashed!important;cursor:not-allowed}
select,select.inp,label.f select{-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a90b0' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 11px center;padding-right:32px!important}
select option{background:var(--card);color:var(--text)}
input[type=file]{padding:5px!important;cursor:pointer}
input[type=file]::file-selector-button{margin-right:10px;border:0;border-radius:9px;background:var(--grad);color:#fff;font:inherit;font-weight:600;font-size:12px;padding:6px 12px;cursor:pointer}
input[type=date]::-webkit-calendar-picker-indicator,input[type=datetime-local]::-webkit-calendar-picker-indicator{cursor:pointer;opacity:.75}
input[type=checkbox],input[type=radio]{accent-color:var(--primary)}
label.chk{background:var(--soft);padding:9px 12px;border-radius:12px;font-size:12.5px;font-weight:600;cursor:pointer}
.err:empty{display:none;min-height:0}
.err:not(:empty){background:rgba(239,69,101,.1);border:1px solid rgba(239,69,101,.32);color:#c5223f;padding:9px 12px;border-radius:12px;font-weight:600;font-size:12px;min-height:0}
[data-theme=dark] .err:not(:empty){color:#ff9bb0}
/* ventanas */
.md{background:linear-gradient(90deg,var(--primary),var(--primary2)) top/100% 4px no-repeat,var(--card);color:var(--text)}
.md-h{padding:18px 22px 12px;border-bottom:1px solid var(--border)}.md-h h3{font-size:16px;font-weight:800;color:var(--text)}
.md-b{padding:16px 22px 12px;font-size:13px;color:var(--text)}
.md-b p{margin:0 0 10px;line-height:1.5}
.md-b form.grid{gap:12px 14px}
.md-f{padding:12px 22px 16px;border-top:1px solid var(--border);background:var(--soft);border-radius:0 0 26px 26px}
.x{background:var(--soft);color:var(--text)}.x:hover{background:var(--border)}
@media(max-width:900px){
 .md,.md.w,.md.xl{border-radius:24px 24px 0 0}
 .md-h{padding:14px 18px 10px}.md-b{padding:14px 18px 10px}.md-f{padding:10px 18px calc(12px + env(safe-area-inset-bottom));border-radius:0}
 .md-b form.grid{grid-template-columns:1fr}
}
.sw{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:7px}
.sw button{width:30px;height:30px;border-radius:50%;border:3px solid var(--card);box-shadow:0 0 0 1.5px var(--bd2);cursor:pointer;transition:transform .15s,box-shadow .15s;padding:0}
.sw button:hover{transform:scale(1.12)}.sw button.on{box-shadow:0 0 0 2.5px var(--text)}
.sw input[type=color]{width:34px!important;height:34px;min-height:34px!important;padding:0!important;border-radius:50%!important;border:0!important;overflow:hidden;cursor:pointer;background:conic-gradient(red,yellow,lime,aqua,blue,magenta,red)!important}
.sw input[type=color]::-webkit-color-swatch-wrapper{padding:0;opacity:0}.sw input[type=color]::-moz-color-swatch{opacity:0}
/* ===== GPS */
.geo{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:12px;background:rgba(var(--prgb),.05)}
.geo-row{display:flex;gap:8px;flex-wrap:wrap}.geo-row .btn{display:inline-flex;align-items:center;gap:6px;text-decoration:none}
.geo-row [hidden]{display:none!important}
.geo-ll{display:grid;grid-template-columns:1fr 1fr;gap:10px}.geo-st{min-height:16px}
@media(max-width:480px){.geo-row .btn{flex:1 1 100%;justify-content:center}}
/* ===== Reproductor */
.pl{position:relative;border-radius:14px;overflow:hidden;background:#0b1020;color:#fff;font-size:12px;-webkit-user-select:none;user-select:none;outline:0;margin:6px 0;box-shadow:0 8px 24px rgba(8,12,30,.22)}
.pl:focus-visible{box-shadow:0 0 0 2px var(--primary)}
.pl-v{aspect-ratio:16/9}.pl-v video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
.pl-a{min-height:140px}.pl-a audio{display:none}
.pl-cover{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:12px 16px 56px;background:radial-gradient(120% 120% at 15% 0%,rgba(var(--prgb),.6),transparent 60%),linear-gradient(160deg,#10162e,#070a18)}
.pl-cover>img,.pl-cover>.lgm{width:54px;height:54px;border-radius:14px;object-fit:contain;flex-shrink:0}
.pl-ct{display:flex;flex-direction:column;gap:3px;align-items:center;max-width:90%}.pl-ct b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pl-ct small{opacity:.7;font-size:11px}
.pl-v.started .pl-cover{display:none}
.pl-a .pl-cover{position:relative;inset:auto;flex-direction:row;justify-content:flex-start;text-align:left;padding:16px 16px 62px}.pl-a .pl-ct{align-items:flex-start}
.pl-eq{display:flex;gap:3px;height:16px;align-items:flex-end}.pl-eq i{width:3px;height:4px;border-radius:2px;background:#fff;opacity:.85}
.pl.playing .pl-eq i{animation:pleq 1s ease-in-out infinite}.pl-eq i:nth-child(2){animation-delay:.15s!important}.pl-eq i:nth-child(3){animation-delay:.3s!important}.pl-eq i:nth-child(4){animation-delay:.45s!important}.pl-eq i:nth-child(5){animation-delay:.6s!important}
@keyframes pleq{0%,100%{height:4px}50%{height:16px}}
.pl-logo{position:absolute;top:10px;right:10px;width:30px;height:30px;opacity:.85;pointer-events:none;z-index:3;filter:drop-shadow(0 1px 3px rgba(0,0,0,.55));transition:opacity .25s}
.pl-logo img,.pl-logo svg{width:100%;height:100%;object-fit:contain;border-radius:8px;display:block}
.pl-big{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2;cursor:pointer}.pl-a .pl-big{display:none}
.pl-big button{width:58px;height:58px;border-radius:50%;border:0;padding:0;color:#fff;background:linear-gradient(135deg,var(--primary),var(--primary2));box-shadow:0 8px 24px rgba(0,0,0,.4);display:grid;place-items:center;pointer-events:none;transition:opacity .2s,transform .2s}
.pl-big svg{width:24px;height:24px;margin-left:3px}.pl.playing .pl-big button{opacity:0;transform:scale(.8)}
.pl-spin{display:none;position:absolute;top:50%;left:50%;width:34px;height:34px;margin:-17px;border:3px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:plsp .8s linear infinite;z-index:3;pointer-events:none}.pl.wait .pl-spin{display:block}.pl-a .pl-spin{top:34px;left:auto;right:18px;margin:0;width:22px;height:22px}
@keyframes plsp{to{transform:rotate(360deg)}}
.pl-fl{position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.62);padding:6px 14px;border-radius:20px;font-weight:700;opacity:0;pointer-events:none;transition:opacity .2s;z-index:5}.pl-fl.on{opacity:1}
.pl-msg{display:none;position:absolute;inset:0;z-index:6;background:rgba(7,10,24,.94);align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center;padding:16px;line-height:1.5}.pl.bad .pl-msg{display:flex}
.pl-bar{position:absolute;left:0;right:0;bottom:0;z-index:4;padding:24px 10px 6px;background:linear-gradient(transparent,rgba(0,0,0,.8));transition:opacity .25s}
.pl.idle.playing .pl-bar,.pl.idle.playing .pl-logo{opacity:0}.pl.idle.playing{cursor:none}
.pl-row{display:flex;align-items:center;gap:2px}
.pl-row button{all:unset;box-sizing:border-box;width:34px;height:34px;display:grid;place-items:center;border-radius:8px;cursor:pointer;color:#fff;flex-shrink:0}
.pl-row button:hover{background:rgba(255,255,255,.18)}.pl-row button:focus-visible{outline:2px solid #fff}.pl-row button[hidden]{display:none}
.pl-row svg{width:18px;height:18px}
.pl-row .pl-sp{width:auto;padding:0 8px;font-size:11px;font-weight:700}
.pl-t{font-variant-numeric:tabular-nums;font-size:11px;margin:0 6px;opacity:.92;white-space:nowrap}
.pl-live{display:none;align-items:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:.04em;background:#dc2626;border-radius:5px;padding:2px 6px;margin-left:2px}.pl-live i{width:6px;height:6px;border-radius:50%;background:#fff}.pl.live .pl-live{display:inline-flex}.pl.live .pl-seek{opacity:.35;pointer-events:none}
.pl-q{all:unset;box-sizing:border-box;height:26px;padding:0 6px;border-radius:6px;font-size:11px;font-weight:700;color:#fff;background:rgba(255,255,255,.14);cursor:pointer}.pl-q[hidden]{display:none}.pl-q option{color:#111}
.pl input[type=range]{-webkit-appearance:none;appearance:none;background:transparent!important;height:16px;margin:0;cursor:pointer;border:0!important;padding:0!important;min-height:0!important;box-shadow:none!important;width:100%;display:block}
.pl input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(to right,#fff var(--p,0%),rgba(255,255,255,.28) var(--p,0%))}
.pl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:#fff;margin-top:-4px;box-shadow:0 1px 4px rgba(0,0,0,.5)}
.pl input[type=range]::-moz-range-track{height:4px;border-radius:4px;background:rgba(255,255,255,.28)}.pl input[type=range]::-moz-range-progress{height:4px;border-radius:4px;background:#fff}
.pl input[type=range]::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:#fff}
.pl input.pl-vol{width:64px;flex:none}.pl-seek{margin-bottom:2px}
.pl.fake{position:fixed;inset:0;z-index:3000;border-radius:0;margin:0;aspect-ratio:auto}
.pl:fullscreen{border-radius:0;aspect-ratio:auto;width:100%;height:100%;margin:0}.pl:-webkit-full-screen{border-radius:0;aspect-ratio:auto;width:100%;height:100%;margin:0}
.pl-embed{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;margin:6px 0}.pl-embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.pl-fa{width:100%;height:80px;border:0;border-radius:12px;margin:6px 0}
.pl-item{margin:10px 0}.pl-nm{font-size:12px;font-weight:600;margin:0;color:var(--muted)}
@media(max-width:560px){.pl input.pl-vol{display:none}.pl-row button{width:32px}.pl-t{margin:0 3px}}
/* visor de imágenes */
.lb{flex-direction:column}.lb-top{position:fixed;top:0;left:0;right:0;display:flex;align-items:center;gap:10px;padding:10px 14px;color:#fff;background:linear-gradient(rgba(0,0,0,.65),transparent);z-index:2;font-size:12px}
.lb-top .lb-lg{width:28px;height:28px;border-radius:8px;overflow:hidden;display:block}.lb-top .lb-lg img,.lb-top .lb-lg svg{width:100%;height:100%;object-fit:contain;display:block}.lb-top b{font-size:12px}.lb-top .grow{flex:1}
.lb-btn{all:unset;box-sizing:border-box;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;font-size:20px;line-height:1}.lb-btn:hover{background:rgba(255,255,255,.28)}
.lb-nav{position:fixed;top:50%;transform:translateY(-50%);z-index:2}.lb-prev{left:10px}.lb-next{right:10px}
.lb .lb-im{margin:auto}
[hidden]{display:none!important}
.pc .img{position:relative}.pc-star{position:absolute;top:10px;right:10px;background:linear-gradient(135deg,#ffc94d,#f59e0b);color:#3b2a00;font-size:10px;font-weight:800;padding:3px 9px;border-radius:999px;box-shadow:0 4px 12px rgba(245,158,11,.4)}
.cards.one{grid-template-columns:1fr}.cards.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.pc.wide{flex-direction:row;min-height:270px}.pc.wide .img{width:46%;height:auto;min-height:250px;flex-shrink:0}
.pc.wide .bd{padding:26px 30px;justify-content:center;gap:10px}.pc.wide .t{font-size:24px;line-height:1.2}.pc.wide .price{font-size:30px}.pc.wide .meta{font-size:13px}
.pc-d{margin:2px 0 4px;font-size:13px;line-height:1.6;color:var(--muted)}
@media(max-width:860px){.cards.two{grid-template-columns:1fr}.pc.wide{flex-direction:column;min-height:0}.pc.wide .img{width:100%;height:200px;min-height:0}.pc.wide .bd{padding:16px 18px 18px}.pc.wide .t{font-size:19px}.pc.wide .price{font-size:24px}}
.nav-g{display:flex;flex-direction:column;gap:2px;margin-bottom:6px}
.nav-h{padding:10px 12px 4px;font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.52)}
.collapsed .nav-h{height:1px;padding:0;margin:8px 14px;font-size:0;background:rgba(255,255,255,.16)}
/* ===== Vista pública: confianza y evidencia */
.hero-tr{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:16px}
.hero-tr span{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#e7eef6;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);padding:6px 12px;border-radius:999px}
.hero-tr svg{width:14px;height:14px;color:#ffd98a}
.tbar{position:relative;z-index:3;margin:-58px auto 0;padding:0 20px;max-width:1240px}
.tbar-in{display:grid;grid-template-columns:repeat(4,1fr);background:var(--card);border:1px solid var(--border);border-radius:20px;box-shadow:0 18px 44px rgba(9,27,45,.18);overflow:hidden}
.tbar-in>div{display:flex;align-items:center;gap:12px;padding:18px 20px;border-right:1px solid var(--border)}.tbar-in>div:last-child{border-right:0}
.tbar .ti{width:42px;height:42px;border-radius:14px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ffd98a,#f5a524);color:#1b1305}.tbar .ti svg{width:20px;height:20px}
.tbar b{display:block;font-size:13.5px;color:var(--text)}.tbar small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
.evc{display:flex;flex-wrap:wrap;gap:5px;margin:2px 0}
.evc span{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;color:#0d6b3e;background:rgba(22,163,74,.12)}
.evc svg{width:11px;height:11px}.evc.big span{font-size:12px;padding:5px 11px}.evc.big svg{width:13px;height:13px}
.evp{margin:10px 0 12px;padding:12px 14px;border-radius:14px;background:rgba(22,163,74,.07);border:1px solid rgba(22,163,74,.22)}.evp>b{display:flex;align-items:center;gap:6px;font-size:13px;margin-bottom:8px;color:var(--text)}.evp>b svg{width:16px;height:16px;color:#16a34a}
.how{background:var(--bg)}.how-in{max-width:1240px;margin:0 auto;padding:50px 20px 24px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;position:relative}
.st{position:relative;background:var(--card);border:1px solid var(--border);border-radius:20px;padding:22px 20px;box-shadow:var(--shadow)}
.st .n{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:#1b1305;background:linear-gradient(135deg,#ffd98a,#f5a524);margin-bottom:12px;box-shadow:0 8px 18px rgba(245,165,36,.4)}
.st b{display:block;font-size:15.5px;color:var(--text);margin-bottom:6px}.st p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.55}
.faq-in{max-width:860px;margin:0 auto;padding:12px 20px 46px}
.faq details{background:var(--card);border:1px solid var(--border);border-radius:16px;margin-bottom:10px;padding:0 18px;box-shadow:var(--shadow)}
.faq summary{cursor:pointer;list-style:none;padding:15px 0;font-weight:700;font-size:14.5px;color:var(--text);display:flex;justify-content:space-between;gap:10px;align-items:center}
.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";font-size:20px;color:#f5a524;font-weight:800;transition:transform .2s}.faq details[open] summary::after{transform:rotate(45deg)}
.faq details p{margin:0 0 16px;color:var(--muted);font-size:14px;line-height:1.65}
@media(max-width:900px){.tbar-in{grid-template-columns:repeat(2,1fr)}.tbar-in>div:nth-child(2){border-right:0}.tbar-in>div:nth-child(-n+2){border-bottom:1px solid var(--border)}.steps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.tbar{margin-top:-40px;padding:0 14px}.tbar-in>div{padding:13px 12px;gap:9px}.tbar .ti{width:34px;height:34px;border-radius:11px}.tbar b{font-size:12px}.tbar small{font-size:10.5px}.steps{grid-template-columns:1fr}.hero-tr span{font-size:11px;padding:5px 10px}}
/* ===== Portada con formulario de contacto */
.hero-grid{max-width:1180px;display:grid;grid-template-columns:1.15fr .85fr;gap:34px;align-items:center;text-align:left}
.hero-l{text-align:left}.hero-l p{margin:0 0 20px;max-width:520px}.hero-l .sbox{margin:0}.hero-l .hstats{justify-content:flex-start}
.lead{background:var(--card);color:var(--text);border-radius:22px;padding:22px 22px 20px;box-shadow:0 24px 60px rgba(0,0,0,.35);display:grid;gap:10px;text-align:left}
.lead h3{margin:0;font-size:19px;color:var(--text)}.lead .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lead .f{margin:0}.lead .err{min-height:0}.lead .err:empty{display:none}
.lead .chk{font-size:12px;color:var(--muted);background:none;padding:0;min-height:0}
.lead-ok{text-align:center;padding:26px 6px}.lead-ok span{width:54px;height:54px;border-radius:50%;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;background:rgba(22,163,74,.14);color:#16a34a}.lead-ok span svg{width:26px;height:26px}.lead-ok p{margin:6px 0 0;color:var(--muted)}
.pf-grid{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:26px;margin-bottom:18px}.pf-c b{display:block;margin-bottom:6px}.pf-c .small{opacity:.85;line-height:1.7}.pf-c a{color:inherit;text-decoration:none;opacity:.9}.pf-c a:hover{text-decoration:underline}
.pf-l{display:flex;flex-direction:column;gap:2px}.pf-cp{opacity:.7;border-top:1px solid rgba(255,255,255,.14);padding-top:14px}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr;text-align:center;gap:26px}.hero-l,.hero-l p{text-align:center;margin-left:auto;margin-right:auto}.hero-l .hstats{justify-content:center}.pf-grid{grid-template-columns:1fr;gap:16px}}
@media(max-width:480px){.lead .two{grid-template-columns:1fr}.lead{padding:18px 16px}}
.pubf-in{display:block}
.hero .lead p,.lead p.small{color:var(--muted);opacity:1;max-width:none;margin:0;font-size:12.5px}
/* ===== Plano interactivo de lotes */
.plv{display:grid;gap:10px}
.plv-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.plv-bar .grow{flex:1}
.plv-zm{display:flex;gap:6px;flex-wrap:wrap}
.plv-lg{display:flex;flex-wrap:wrap;gap:6px}
.plv-lg button{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--bd2);background:var(--card);color:var(--text);border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;cursor:pointer}
.plv-lg button i{width:11px;height:11px;border-radius:3px;display:inline-block}
.plv-lg button.off{opacity:.45;text-decoration:line-through}
.plv-wrap{position:relative;overflow:auto;border-radius:16px;background:var(--soft);border:1px solid var(--bd2);max-height:78vh;max-height:78dvh;perspective:1800px;-webkit-overflow-scrolling:touch}
.plv-svg{display:block;width:100%;max-width:none;height:auto;margin:0 auto;transition:transform .6s;transform-origin:50% 60%}
.plv-wrap.d3 .plv-svg{transform:rotateX(46deg) rotateZ(-6deg) scale(.9)}
.plv-svg .lt{cursor:pointer;transition:fill-opacity .15s}.plv-svg .lt:hover{fill-opacity:.7}
.plv-svg .lt.off{fill-opacity:0;stroke-opacity:.3;pointer-events:none}.plv-svg .lc.off{display:none}
.plv-svg text{pointer-events:none;font-family:inherit;font-weight:800;paint-order:stroke;stroke:#fff;stroke-linejoin:round}
.plv-tip{position:absolute;pointer-events:none;background:var(--card);color:var(--text);border-radius:12px;padding:8px 10px;font-size:12px;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.2);z-index:3;white-space:nowrap}
.plv-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.plv-tabs button{border:1.5px solid var(--bd2);background:var(--card);color:var(--text);border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer}
.plv-tabs button.on{background:var(--grad);color:#fff;border-color:transparent}
#pplan{margin-bottom:34px}
.plv-ed{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:12px}
.plv-main{display:grid;gap:8px;align-content:start;min-width:0}
.plv-wrap.pe{max-height:66vh;max-height:66dvh}.plv-wrap.pe.drawing,.plv-wrap.pe.drawing .lt{cursor:crosshair}
.plv-side{display:grid;gap:8px;align-content:start}
.plv-list{display:grid;gap:6px;max-height:60vh;overflow:auto;padding-right:2px}
.plv-li{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--bd2);border-radius:12px;font-size:12.5px;cursor:pointer;background:var(--card)}
.plv-li i{width:10px;height:10px;border-radius:3px;flex-shrink:0}.plv-li .grow{flex:1;min-width:0}
.plv-li.on{border-color:var(--primary);background:rgba(var(--prgb),.08)}
.plv-draw{padding:10px 12px;border-radius:12px;background:rgba(var(--prgb),.1);font-size:12.5px;line-height:1.5}
@media(max-width:900px){.plv-ed{grid-template-columns:1fr}.plv-list{max-height:40vh}}
/* ===== Visor de PDF */
.pdfv{max-height:72vh;max-height:72dvh;overflow:auto;background:var(--soft);border-radius:14px;padding:12px;display:grid;gap:12px;align-content:start}
.pdfv canvas{width:100%;height:auto;display:block;background:#fff;border-radius:4px;box-shadow:0 2px 10px rgba(31,35,71,.15)}
/* ===== Registro rápido (vendedor) */
.rr{max-width:760px;margin:0 auto;display:grid;gap:12px}
.rr-st{display:flex;align-items:center;gap:10px;margin-top:6px}.rr-st span{width:26px;height:26px;border-radius:50%;background:var(--grad);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;flex-shrink:0}.rr-st b{font-size:14px}
.rr-ch{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.rr-ch.two{grid-template-columns:1fr 1fr}
.rr-ch button{border:1.5px solid var(--bd2);background:var(--card);color:var(--text);border-radius:14px;padding:10px 8px;min-height:46px;font-weight:600;font-size:12.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;text-align:center}
.rr-ch button:hover{border-color:var(--primary)}.rr-ch button.on{background:var(--grad);color:#fff;border-color:transparent;box-shadow:0 6px 16px rgba(var(--prgb),.3)}
.rr-ch button:disabled{opacity:.45;cursor:not-allowed}
.rr-hint{font-size:12px;padding:8px 12px;border-radius:12px;background:rgba(var(--prgb),.08)}
.rr-ok{text-align:center;padding:26px 16px}.rr-ok .ic{width:56px;height:56px;border-radius:50%;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:rgba(22,163,74,.14);color:#16a34a}.rr-ok .ic svg{width:28px;height:28px}
@media(max-width:560px){.rr-ch{grid-template-columns:1fr 1fr}}
/* ===== Calendario de disponibilidad (público y panel) */
:root{--cal-free:#16a34a;--cal-res:#dc2626;--cal-part:#f59e0b;--cal-blk:#64748b;--cal-pend:#8b5cf6}
#pcal{margin-bottom:34px}
.cal{display:grid;gap:10px}
.cal-h{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.cal-nv{display:flex;gap:4px}
.cal-t{font-size:16px;font-weight:800;min-width:150px}
.cal-h .cal-p{max-width:220px;width:auto}
.cal-vw{display:flex;background:var(--soft);border-radius:12px;padding:3px;gap:2px}
.cal-vw button{border:0;background:none;padding:6px 12px;border-radius:9px;font-weight:600;cursor:pointer;color:var(--muted);font-size:12px}
.cal-vw button.on{background:var(--card);color:var(--primary);box-shadow:0 2px 6px rgba(31,35,71,.1)}
.cal-lg{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:var(--muted)}
.cal-lg span{display:inline-flex;align-items:center;gap:6px}.cal-lg i{width:11px;height:11px;border-radius:4px;display:inline-block}
.cal-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--border);border-radius:16px;overflow:hidden;background:var(--border);gap:1px}
.cal-w{background:var(--soft);text-align:center;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding:8px 2px}
.cal-d{all:unset;box-sizing:border-box;background:var(--card);min-height:96px;padding:6px;display:flex;flex-direction:column;gap:3px;cursor:pointer;position:relative;min-width:0;transition:background .15s}
.cal-d:hover{background:var(--soft)}.cal-d:focus-visible{outline:2px solid var(--primary);outline-offset:-2px}
.cal-d.out{background:var(--soft);opacity:.55}
.cal-n{font-size:12px;font-weight:700;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--text);flex-shrink:0}
.cal-d.tod .cal-n{background:var(--primary);color:#fff}
.cal-d.past .cal-n{color:var(--muted)}
.cal-s{margin-top:auto;border-radius:8px;padding:3px 6px;font-size:10.5px;font-weight:700;color:#fff;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.st-free .cal-s{background:var(--cal-free)}.st-res .cal-s{background:var(--cal-res)}.st-part .cal-s{background:var(--cal-part)}.st-blk .cal-s{background:var(--cal-blk)}.st-pend .cal-s{background:var(--cal-pend)}
.cal-req{margin-top:12px;padding:14px;border-radius:14px;background:rgba(var(--prgb),.06);border:1px dashed rgba(var(--prgb),.35)}.cal-req h4{margin:0 0 4px}
.cal-pq{display:grid;gap:8px;margin-bottom:12px}.cal-pq .cal-it{border:1px solid var(--border);border-radius:12px;padding:10px;background:var(--card)}
.cal-ev{display:block;font-size:10.5px;font-weight:600;padding:2px 6px;border-radius:6px;background:var(--c);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cal-more{font-size:10.5px;color:var(--muted);font-weight:600;padding-left:4px}
.cal-dot{position:absolute;top:10px;right:8px;width:8px;height:8px;border-radius:50%}
.cal-list{display:grid;gap:8px}
.cal-li{all:unset;box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border:1px solid var(--border);border-radius:14px;background:var(--card);cursor:pointer}
.cal-li:hover{border-color:var(--primary)}.cal-li.past{opacity:.6}
.cal-ld{width:46px;flex-shrink:0;text-align:center;line-height:1.1}.cal-ld b{display:block;font-size:20px}.cal-ld small{color:var(--muted);font-size:11px}
.cal-le{display:flex;gap:8px;align-items:center;font-size:12.5px;flex-wrap:wrap;padding:2px 0}
.cal-le i,.cal-it i{width:10px;height:10px;border-radius:3px;flex-shrink:0;display:inline-block}
.cal-it{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--border)}.cal-it i{margin-top:5px}
.cal-bd{display:inline-block;color:#fff;font-weight:700;font-size:11px;padding:3px 10px;border-radius:99px;white-space:nowrap}
@media(max-width:700px){.cal-d{min-height:56px;padding:4px}.cal-s{font-size:0;padding:0;height:6px;border-radius:4px}.cal-ev{font-size:0;padding:0;height:5px;border-radius:3px}.cal-more{font-size:9px;padding:0}.cal-t{min-width:0;font-size:14px}.cal-w{font-size:9.5px;padding:6px 0}.cal-n{width:22px;height:22px;font-size:11px}.cal-h .grow{display:none}.cal-dot{top:6px;right:5px}}
/* ===== Agenda pública de visitas */
.cal-d.closed{background:repeating-linear-gradient(135deg,var(--card) 0 8px,var(--soft) 8px 16px)}
.bkw{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(320px,1fr);background:var(--card);border:1px solid var(--border);border-radius:26px;overflow:hidden;box-shadow:0 1px 2px rgba(15,42,67,.05),0 18px 44px rgba(15,42,67,.1)}
.bkw-cal{padding:26px 26px 20px;border-right:1px solid var(--border)}
.bkw-side{padding:26px;background:var(--soft);display:flex;flex-direction:column;gap:14px;min-width:0;min-height:420px}
.bkw-h{display:flex;align-items:center;gap:8px;margin-bottom:16px}
.bkw-t{flex:1;font-size:19px;font-weight:800;letter-spacing:-.01em;color:var(--text)}
.bkw-nav{width:38px;height:38px;border-radius:50%;border:1px solid var(--border);background:var(--card);color:var(--text);display:grid;place-items:center;cursor:pointer;transition:border-color .15s,background .15s}
.bkw-nav:hover:not(:disabled){border-color:var(--accent);background:var(--soft)}.bkw-nav:disabled{opacity:.35;cursor:not-allowed}
.bkw-hoy{border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:99px;padding:7px 14px;font-weight:700;font-size:12px;cursor:pointer}.bkw-hoy:hover{border-color:var(--accent)}
.bkw-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.bkw-w{text-align:center;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:2px 0 8px}
.bkw-d{all:unset;box-sizing:border-box;height:58px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer;font-weight:700;font-size:15px;color:var(--text);position:relative;transition:background .15s,transform .15s,box-shadow .15s}
.bkw-d i{width:6px;height:6px;border-radius:50%;background:transparent}
.bkw-d.s-free{background:color-mix(in srgb,var(--cal-free) 9%,transparent)}.bkw-d.s-free i{background:var(--cal-free)}
.bkw-d.s-part{background:color-mix(in srgb,var(--cal-part) 11%,transparent)}.bkw-d.s-part i{background:var(--cal-part)}
.bkw-d.s-pend{background:color-mix(in srgb,var(--cal-pend) 10%,transparent);color:var(--muted)}.bkw-d.s-pend i{background:var(--cal-pend)}
.bkw-d.s-res,.bkw-d.s-full{color:var(--muted)}.bkw-d.s-res i,.bkw-d.s-full i{background:var(--cal-res)}.bkw-d.s-res span,.bkw-d.s-full span{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--cal-res) 60%,transparent)}
.bkw-d.s-blk,.bkw-d.s-late{color:var(--muted)}.bkw-d.s-blk i{background:var(--cal-blk)}
.bkw-d.s-past,.bkw-d.s-closed,.bkw-d.s-load{color:var(--muted);opacity:.45;cursor:default}
.bkw-d:hover:not(:disabled):not(.sel){transform:translateY(-1px);box-shadow:0 6px 16px rgba(15,42,67,.12);background:var(--card)}
.bkw-d.tod span{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.bkw-d.sel{background:var(--primary);color:#fff;box-shadow:0 10px 22px rgba(15,42,67,.28)}.bkw-d.sel i{background:#fff}
[data-theme=dark] .bkw-d.sel{color:#0b1624}[data-theme=dark] .bkw-d.sel i{background:#0b1624}
.bkw-d:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bkw-lg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:16px;padding-top:14px;border-top:1px dashed var(--border);font-size:12px;color:var(--muted)}
.bkw-lg span{display:inline-flex;align-items:center;gap:6px}.bkw-lg i{width:8px;height:8px;border-radius:50%;display:inline-block}
.dt-free{background:var(--cal-free)}.dt-part{background:var(--cal-part)}.dt-pend{background:var(--cal-pend)}.dt-res{background:var(--cal-res)}.dt-closed{background:var(--border);box-shadow:inset 0 0 0 1px var(--muted)}
.bkw-k{font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:8px}
.bkw-n{text-transform:none;letter-spacing:0;font-weight:700;color:var(--cal-free);background:color-mix(in srgb,var(--cal-free) 12%,transparent);padding:2px 9px;border-radius:99px;font-size:11px}
.bkw-date{font-size:18px;font-weight:800;color:var(--text);letter-spacing:-.01em;margin-top:2px}
.bkw-pf{margin:0}.bkw-pf select{background:var(--card)!important}
.bkw-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:8px}
.bkw-slot{all:unset;box-sizing:border-box;text-align:center;padding:11px 6px;border-radius:13px;border:1.5px solid var(--border);background:var(--card);font-weight:700;font-size:14px;color:var(--text);cursor:pointer;transition:border-color .15s,background .15s,transform .12s}
.bkw-slot:hover:not(:disabled){border-color:var(--accent);transform:translateY(-1px)}
.bkw-slot.on{background:var(--grad);border-color:transparent;color:var(--pub-at,#1b1305);box-shadow:0 8px 18px rgba(0,0,0,.12)}
.bkw-slot.x{opacity:.45;text-decoration:line-through;background:transparent;cursor:not-allowed;border-style:dashed}
.bkw-slot:disabled:not(.x){cursor:default}
.bkw-hint{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}
.bkw-go{width:100%;margin-top:auto}.bkw-go:disabled{opacity:.6}
.bkw-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;color:var(--muted);padding:20px 6px}.bkw-empty b{color:var(--text);font-size:15px}
.bkw-empty .ic,.bkw-done .ic{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--card);color:var(--muted)}.bkw-empty .ic svg,.bkw-done .ic svg{width:26px;height:26px}
.bkw-sum{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:12px 14px}.bkw-sum svg{width:22px;height:22px;color:var(--accent);flex-shrink:0}
.bkw-sum b{display:block;font-size:15px;color:var(--text)}.bkw-sum span{font-size:12px;color:var(--muted)}
.bkw-chg{border:0;background:none;color:var(--primary);font-weight:700;cursor:pointer;font-size:12.5px;text-decoration:underline}
.bkw-form{display:grid;gap:10px}.bkw-form label.f input,.bkw-form label.f textarea{background:var(--card)}.bkw-form .chk{background:none;padding:0}
.bkw-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bkw-note{display:flex;gap:10px;align-items:flex-start;font-size:12.5px;line-height:1.5;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--cal-pend) 9%,var(--card));color:var(--text);text-align:left}.bkw-note svg{flex-shrink:0;margin-top:2px;color:var(--cal-pend)}
.bkw-done{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}
.bkw-done .ic{background:color-mix(in srgb,var(--cal-free) 15%,transparent);color:var(--cal-free)}.bkw-done h3{margin:0;font-size:20px}.bkw-done p{margin:0;color:var(--muted);line-height:1.6}.bkw-done p b{color:var(--text)}
.bkw-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:var(--card);border:1px solid var(--border)}
.bkw-tabs button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:none;padding:9px 8px;border-radius:11px;font:inherit;font-size:12.5px;font-weight:700;color:var(--muted);cursor:pointer;transition:background .15s,color .15s}
.bkw-tabs button svg{width:15px;height:15px}.bkw-tabs button:hover{color:var(--text)}
.bkw-tabs button.on{background:var(--grad);color:var(--pub-at,#1b1305);box-shadow:0 6px 14px rgba(0,0,0,.12)}
.cta-lk{display:inline-flex;align-items:center;gap:7px;margin-top:16px;border:0;background:none;color:#fff;opacity:.85;font:inherit;font-weight:600;font-size:13.5px;cursor:pointer;text-decoration:underline;text-underline-offset:4px}.cta-lk:hover{opacity:1}
@media(max-width:420px){.bkw-tabs button{font-size:11.5px;padding:8px 4px}}
.lead-lk{border:0;background:none;padding:2px 0;margin-top:6px;color:var(--primary);font-weight:700;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
#leadvt .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:900px){.bkw{grid-template-columns:1fr;border-radius:22px}.bkw-cal{border-right:0;border-bottom:1px solid var(--border);padding:18px 14px 14px}.bkw-side{padding:18px 16px;min-height:0}.bkw-d{height:46px;border-radius:13px;font-size:14px}.bkw-g{gap:4px}.bkw-t{font-size:17px}.bkw-two{grid-template-columns:1fr}}
@media(max-width:380px){.bkw-d{height:40px;font-size:13px}.bkw-hoy{display:none}}
/* ===== Página pública ordenada: menú, pasos y filtros */
.pnav button.on{color:var(--primary);background:var(--soft)}
.pmb{display:none;width:38px;min-width:38px;font-size:16px}
.pmn{display:none}
.hero-qk{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.hero-qk button{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;border-radius:99px;padding:7px 14px;font-weight:600;font-size:12.5px;cursor:pointer;transition:background .15s}
.hero-qk button:hover{background:rgba(255,255,255,.2)}
.how-in{padding-top:44px}
.st-l{font:inherit;text-align:left;cursor:pointer;width:100%;display:flex;flex-direction:column;align-items:flex-start;transition:transform .2s,box-shadow .2s,border-color .2s}
.st-l:hover{transform:translateY(-3px);border-color:var(--accent);box-shadow:0 16px 34px rgba(15,42,67,.14)}
.st-l:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.st-go{margin-top:auto;padding-top:12px;font-weight:700;font-size:12.5px;color:var(--primary)}
#pfeat,#pcat,#pplan{scroll-margin-top:76px}#pcat{margin-bottom:34px}
.filters{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 12px}
.pfl{margin:0}.pfl .lt{font-size:11px}
.pres{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:-8px 2px 14px;font-size:13px;color:var(--muted)}.pres b{color:var(--text)}
.cta-in .eyebrow{margin-bottom:12px}.cta-2{background:rgba(255,255,255,.12)!important;color:#fff!important;border-color:rgba(255,255,255,.3)!important}
@media(max-width:1100px){.pnav button{padding:7px 9px;font-size:12.5px}}
@media(max-width:900px){
 .pmb{display:inline-flex}
 .pmn{display:grid;gap:2px;padding:8px 14px 14px;border-top:1px solid var(--border);background:var(--card);max-height:70vh;overflow:auto}
 .pmn.hide{display:none!important}
 .pmn button{border:0;background:none;text-align:left;padding:12px 14px;border-radius:12px;font-weight:600;font-size:15px;color:var(--text);cursor:pointer}
 .pmn button.on{background:var(--soft);color:var(--primary)}
 .pub-h .logo .tx small{display:none}
 .hero-qk{justify-content:center}
 .steps .st-l{padding:16px}
}
/* ===== Banner de portada (estilo campaña inmobiliaria) */
.bnr{padding:20px 20px 0;background:var(--bg)}
.bnr-in{position:relative;isolation:isolate;max-width:1240px;margin:0 auto;min-height:540px;border-radius:30px;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.85fr) 250px;background:radial-gradient(700px 420px at 80% 0,rgba(255,255,255,.08),transparent 60%),linear-gradient(135deg,var(--bnr-d),var(--bnr-m));box-shadow:0 30px 70px rgba(var(--bnr-rgb),.35);color:#fff}
.bnr-in::after{content:"";position:absolute;inset:14px;border:1.5px solid rgba(255,255,255,.28);border-radius:22px;pointer-events:none;z-index:3}
.bnr-bg{position:absolute;inset:0;z-index:-2;background:center/cover no-repeat}
.bnr-sky{position:absolute;right:0;bottom:0;width:72%;height:100%;z-index:-2}
.bnr-sl{position:absolute;inset:0;z-index:-2;overflow:hidden;background:var(--bnr-d)}
/* Carrusel de imágenes del banner: 4 efectos (Ken Burns, fundido, deslizar y zoom) */
.bnr-s{position:absolute;inset:0;background:center/cover no-repeat;opacity:0;will-change:opacity,transform;transition:opacity 1.6s ease}
.bnr-s.on{opacity:1;z-index:2}.bnr-s.out{z-index:1}
.fx-kb .bnr-s.mv{animation:bnrkb calc(var(--dur) + 1.8s) linear forwards}
.fx-kb .bnr-s.mv:nth-child(even){animation-name:bnrkb2}
@keyframes bnrkb{from{transform:scale(1.04) translate(0,0)}to{transform:scale(1.16) translate(-2.5%,-1.5%)}}
@keyframes bnrkb2{from{transform:scale(1.16) translate(2%,1%)}to{transform:scale(1.04) translate(0,0)}}
.fx-fd .bnr-s{transition-duration:1.2s}
.fx-sl .bnr-s{opacity:1;transform:translateX(100%);transition:transform 1.1s cubic-bezier(.77,0,.18,1),filter 1.1s}
.fx-sl.rev .bnr-s{transform:translateX(-100%)}
.fx-sl .bnr-s:not(.on):not(.out){transition:none}
.fx-sl .bnr-s.on{transform:none}
.fx-sl .bnr-s.out{transform:translateX(-28%);filter:brightness(.55)}
.fx-sl.rev .bnr-s.out{transform:translateX(28%)}
.fx-zm .bnr-s{transform:scale(1.22);filter:blur(10px);transition:opacity 1.3s ease,transform 1.8s cubic-bezier(.2,.75,.2,1),filter 1.3s}
.fx-zm .bnr-s.on{transform:scale(1);filter:none}
.fx-zm .bnr-s.out{transform:scale(.94);filter:blur(4px)}
.bnr-sl.paused .bnr-s{animation-play-state:paused!important}
.bnr-nav{position:absolute;z-index:4;top:26px;right:26px;display:flex;align-items:center;gap:6px;padding:5px;border-radius:99px;background:rgba(10,15,25,.38);border:1px solid rgba(255,255,255,.22);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.bnr-nav[hidden]{display:none}
.bnr-nav>button{width:30px;height:30px;border-radius:50%;border:0;background:transparent;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s}
.bnr-nav>button:hover,.bnr-nav>button:focus-visible{background:rgba(255,255,255,.18)}
.bnr-nav>button svg{width:15px;height:15px}
.bnr-pg{display:flex;gap:5px;padding:0 4px}
.bnr-pg button{width:24px;height:4px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.3);overflow:hidden;cursor:pointer;position:relative}
.bnr-pg button::before{content:"";position:absolute;inset:-8px 0}
.bnr-pg button i{display:block;height:100%;width:0;border-radius:inherit;background:var(--bnr-acc,#fff)}
.bnr-pg button.done i{width:100%}
.bnr-pg button.on i{animation:bnrbar var(--dur) linear forwards}
.bnr-nav.paused .bnr-pg button.on i{animation:none;width:100%;opacity:.55}
@keyframes bnrbar{from{width:0}to{width:100%}}
@media(max-width:900px){.bnr-nav{top:20px;right:20px}.bnr-nav>button{width:26px;height:26px}.bnr-pg button{width:16px}}
@media(max-width:560px){ /* celular: control del carrusel compacto (se desliza con el dedo, por eso se ocultan las flechas) */
 .bnr-nav{top:14px;right:14px;gap:2px;padding:3px 4px 3px 8px;max-width:calc(100% - 28px);background:rgba(10,15,25,.32)}
 .bnr-nav>button[data-bd]{display:none}
 .bnr-nav>button{width:22px;height:22px}.bnr-nav>button svg{width:11px;height:11px}
 .bnr-pg{gap:3px;padding:0 2px}.bnr-pg button{width:9px;height:3px}.bnr-pg button.on{width:16px}
}
@media(prefers-reduced-motion:reduce){.fx-kb .bnr-s.mv{animation:none}}
.bk-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.bk-gi{position:relative;aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#0b1220 center/cover no-repeat;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.bk-gi.gmain{box-shadow:inset 0 0 0 2px var(--primary)}
.bk-gi.bad{background:repeating-linear-gradient(45deg,#fee2e2 0 8px,#fecaca 8px 16px)}
.bk-gi>span{position:absolute;left:6px;top:6px;padding:2px 8px;border-radius:99px;background:rgba(10,15,25,.6);color:#fff;font-size:10.5px;font-weight:700}
.bk-gi.bad>span{background:var(--danger)}
.bk-gi>div{position:absolute;right:6px;bottom:6px;display:flex;gap:4px}
.bk-gi>div button{width:26px;height:26px;border-radius:8px;border:0;background:rgba(255,255,255,.92);color:#111827;cursor:pointer;font-weight:800;font-size:13px;display:grid;place-items:center}
.bk-gi>div button:hover{background:#fff}.bk-gi>div button[disabled]{opacity:.35;cursor:default}
.bk-gi>div button svg{width:14px;height:14px}
.bk-gadd{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}.bk-gadd .f{flex:1 1 280px;margin:0}
/* Video de fondo del banner (aparece suave cuando ya se está reproduciendo; mientras tanto se ve la imagen) */
.bnr-vid{position:absolute;inset:0;z-index:-2;overflow:hidden;opacity:0;transition:opacity 1.2s ease;pointer-events:none;background:#000}
.bnr-vid.on{opacity:1}
.bnr-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bnr-vid iframe{position:absolute;top:50%;left:50%;border:0;transform:translate(-50%,-50%)}
.bnr-vp{position:absolute;z-index:4;top:26px;right:26px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(10,15,25,.4);color:#fff;display:grid;place-items:center;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:.75;transition:opacity .2s,background .2s}
.bnr-vp:hover,.bnr-vp:focus-visible{opacity:1;background:rgba(10,15,25,.65)}
.bnr-vp svg{width:15px;height:15px}
@media(max-width:900px){.bnr-vp{top:20px;right:20px;width:32px;height:32px}}
.bk-vid{grid-column:1/-1}.bk-vid .bk-prev{height:150px;background:#0b1220}.bk-vid .bk-prev video,.bk-vid .bk-prev img{max-height:150px;max-width:100%;width:auto;object-fit:contain}
.bnr-veil{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(var(--bnr-rgb),.92) 0,rgba(var(--bnr-rgb),.55) 42%,rgba(var(--bnr-rgb),.12) 68%,rgba(var(--bnr-rgb),.5) 100%)}
.bnr-txt{position:relative;z-index:2;margin:34px 0 34px 34px;padding:30px 32px;border-radius:24px;background:linear-gradient(160deg,color-mix(in srgb,var(--bnr-a) 92%,transparent),color-mix(in srgb,var(--bnr-m) 95%,transparent));box-shadow:0 24px 50px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:14px;align-self:center}
.bnr-logo{align-self:flex-start;background:#fff;color:#1f2347;border-radius:14px;padding:8px 14px 8px 8px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 20px rgba(0,0,0,.18)}
.bnr-logo .tx{display:flex;flex-direction:column;line-height:1.15;min-width:0}.bnr-logo .tx b{color:#1f2347;font-size:14px}.bnr-logo .tx small{font-size:10.5px}.bnr-logo .tx small{color:#6b7280}.bnr-logo .lgimg{box-shadow:none;padding:0}
.bnr h1{margin:4px 0 0;display:flex;flex-direction:column;line-height:.95;letter-spacing:-.02em;text-transform:uppercase}
.bnr h1 .l1{font-size:clamp(20px,2.4vw,30px);font-weight:700;opacity:.95;letter-spacing:.01em;margin-bottom:6px}
.bnr h1 .l2{font-size:clamp(40px,5.6vw,72px);font-weight:900;color:var(--bnr-acc2)}
.bnr h1 .l3{font-size:clamp(40px,5.6vw,72px);font-weight:900;color:#fff}
.bnr-txt p{margin:0;font-size:14px;line-height:1.6;opacity:.9;max-width:440px}
.bnr-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.bnr-b2{background:rgba(255,255,255,.12)!important;color:#fff!important;border-color:rgba(255,255,255,.35)!important}.bnr-b2:hover{background:rgba(255,255,255,.22)!important}
.bnr-soc{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:12.5px;font-weight:600;opacity:.92}
.bnr-soc a{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;transition:background .15s}.bnr-soc a:hover{background:rgba(255,255,255,.28)}
.bnr-soc span{margin-left:4px}
.bnr-per{position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:center;min-width:0}
.bnr-per img.bnr-cut{display:block;max-height:520px;max-width:115%;width:auto;object-fit:contain;filter:drop-shadow(0 20px 40px rgba(0,0,0,.35))}
.bnr-per.frame,.bnr-per.nop{align-items:center}
.bnr-fr{position:relative;z-index:1;margin:0 0 0 18%;width:min(74%,290px);aspect-ratio:4/5;border-radius:26px;overflow:hidden;border:6px solid rgba(255,255,255,.95);box-shadow:0 30px 60px rgba(0,0,0,.42);transform:rotate(2.5deg);transition:transform .4s}
.bnr-in:hover .bnr-fr{transform:rotate(0)}
.bnr-fr img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 25%}
.bnr-fr figcaption,.bnr-tag{position:absolute;left:10px;right:10px;top:10px;background:rgba(255,255,255,.94);color:#1f2347;border-radius:12px;padding:7px 10px;font-size:12px;font-weight:700;text-align:center;box-shadow:0 6px 16px rgba(0,0,0,.18)}
.bnr-tag{left:50%;right:auto;top:auto;transform:translateX(-50%);bottom:18px;white-space:nowrap;z-index:2}
.bnr-qr{position:relative;z-index:2;margin:34px 34px 34px 0;align-self:stretch;border-radius:22px;background:rgba(var(--bnr-rgb),.88);border:1px solid rgba(255,255,255,.16);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:24px 18px}
.bnr-code{display:block;width:150px;height:150px;padding:10px;background:#fff;border-radius:16px;box-shadow:0 14px 30px rgba(0,0,0,.3)}.bnr-code svg{display:block;width:100%;height:100%}
.bnr-qt{display:flex;flex-direction:column;line-height:1;text-transform:uppercase}.bnr-qt span{font-size:20px;font-weight:800}.bnr-qt b{font-size:38px;font-weight:900;color:var(--bnr-acc2)}
.bnr-qr small{font-size:11.5px;opacity:.8}
.bnr-qbtn{background:rgba(255,255,255,.12)!important;color:#fff!important;border-color:rgba(255,255,255,.3)!important}
.bnr-qr.noqr .bnr-code{display:none}
.bnr-bar{position:relative;z-index:4;max-width:1100px;margin:-34px auto 0;background:var(--card);border:1px solid var(--border);border-radius:22px;padding:12px;display:flex;gap:14px;align-items:center;box-shadow:0 18px 44px rgba(9,27,45,.16)}
.bnr-bar .sbox{flex:1;margin:0;box-shadow:none;background:var(--soft);max-width:none}.bnr-bar .sbox .inp{color:var(--text)}
.bnr-bar .hstats{margin:0;flex-wrap:nowrap;gap:8px}
.bnr-bar .hstat{background:var(--soft);border:0;color:var(--text);padding:8px 14px;min-width:0;border-radius:14px;-webkit-backdrop-filter:none;backdrop-filter:none}.bnr-bar .hstat b{font-size:18px}.bnr-bar .hstat span{color:var(--muted);opacity:1;font-size:11px}
.bnr ~ .tbar{margin-top:22px}
.cta-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,440px);gap:34px;align-items:center;text-align:left}
.cta-g .cta-l p{margin:0 0 20px}.cta-g .lead{box-shadow:0 24px 60px rgba(0,0,0,.35)}
.bk-st{min-height:16px;font-weight:600;line-height:1.4}
.bk-prev.bk-per{background:linear-gradient(135deg,var(--primary),var(--primary2))}
@media(max-width:1100px){.bnr-in{grid-template-columns:minmax(0,1.2fr) minmax(0,.7fr) 220px}.bnr-txt{margin-left:24px;padding:24px}.bnr-qr{margin-right:24px}.bnr-code{width:130px;height:130px}}
@media(max-width:900px){
 .bnr{padding:12px 12px 0}
 .bnr-in{grid-template-columns:1fr;min-height:0;border-radius:24px}.bnr-in::after{inset:8px;border-radius:18px}
 .bnr-txt{margin:20px 20px 0;padding:22px 20px;align-self:auto}
 .bnr-per{flex-direction:column;align-items:center!important;padding:18px 20px 0;gap:0}
 .bnr-per img.bnr-cut{max-height:240px}.bnr-tag{bottom:auto;top:200px}
 .bnr-fr{margin:0;width:200px;transform:rotate(0)}

 .bnr-qr{margin:16px 20px 22px;flex-direction:row;flex-wrap:wrap;justify-content:center;text-align:left;padding:16px}
 .bnr-code{width:96px;height:96px;padding:6px;border-radius:12px}.bnr-qt span{font-size:15px}.bnr-qt b{font-size:26px}
 .bnr-qr small{width:100%;text-align:center}
 .bnr-bar{margin:-20px 10px 0;flex-direction:column;align-items:stretch;padding:10px}.bnr-bar .hstats{justify-content:space-between}.bnr-bar .hstat{flex:1;text-align:center}
 .cta-g{grid-template-columns:1fr;text-align:center}.cta-g #pcta{justify-content:center}
}
/* ===== Banner V2: estilo de marca grande (título limpio, personas, insignias y QR compacto) */
.bnr-in{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);min-height:580px}
.bnr-veil{background:linear-gradient(90deg,rgba(var(--bnr-rgb),.96) 0,rgba(var(--bnr-rgb),.8) 38%,rgba(var(--bnr-rgb),.25) 72%,rgba(var(--bnr-rgb),.4) 100%),linear-gradient(0deg,rgba(var(--bnr-rgb),.55),transparent 35%)}
.bnr-txt{background:none;box-shadow:none;border-radius:0;margin:0;padding:64px 16px 92px 64px;gap:18px;align-self:center}
.bnr-kick{align-self:flex-start;display:inline-flex;align-items:center;gap:9px;padding:6px 15px 6px 6px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);font-size:12.5px;font-weight:600;letter-spacing:.01em;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.bnr-kick i{width:24px;height:24px;border-radius:50%;background:var(--bnr-acc);color:var(--pub-at,#1b1305);display:grid;place-items:center}.bnr-kick svg{width:14px;height:14px}
.bnr h1 .l1{font-size:clamp(20px,2.3vw,28px);letter-spacing:.06em;opacity:.9}
.bnr h1 .l2{font-size:clamp(46px,6.4vw,86px);background:linear-gradient(90deg,var(--bnr-acc2),var(--bnr-acc));-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:4px}
.bnr h1 .l3{font-size:clamp(46px,6.4vw,86px);position:relative;align-self:flex-start}
.bnr h1 .l3::after{content:"";display:block;height:8px;width:62%;margin-top:6px;border-radius:99px;background:linear-gradient(90deg,var(--bnr-acc),transparent)}
.bnr-txt p{font-size:15px;max-width:470px}
.bnr-cta .btn{min-height:48px;padding:0 22px;font-size:14px;border-radius:14px}
.bnr-per{position:relative;min-height:100%;display:block}
.bnr-glow{position:absolute;left:50%;bottom:-18%;width:min(96%,560px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;z-index:0;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--bnr-acc) 55%,transparent) 0,color-mix(in srgb,var(--bnr-acc) 16%,transparent) 55%,transparent 70%)}
.bnr-glow::after{content:"";position:absolute;inset:6%;border-radius:50%;border:2px dashed rgba(255,255,255,.22);animation:bspin 80s linear infinite}
@keyframes bspin{to{transform:rotate(360deg)}}
.bnr-per img.bnr-cut{position:absolute;z-index:1;left:50%;bottom:0;transform:translateX(-50%);height:94%;width:auto;max-width:100%;max-height:none;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 26px 40px rgba(0,0,0,.45))}
.bnr-per.frame .bnr-fr{position:absolute;z-index:1;left:50%;top:50%;margin:0;transform:translate(-50%,-50%) rotate(2.5deg);width:min(66%,300px)}
.bnr-in:hover .bnr-per.frame .bnr-fr{transform:translate(-50%,-50%) rotate(0)}
.bnr-tag{bottom:26px;z-index:3}
.bnr-chip{position:absolute;z-index:3;display:inline-flex;align-items:center;gap:9px;padding:9px 15px 9px 9px;border-radius:16px;background:rgba(255,255,255,.96);color:#1f2347;font-size:12.5px;font-weight:700;white-space:nowrap;box-shadow:0 16px 34px rgba(0,0,0,.28);animation:bfloat 6s ease-in-out infinite}
.bnr-chip i{width:28px;height:28px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--bnr-acc) 22%,#fff);color:color-mix(in srgb,var(--bnr-acc) 70%,#000)}.bnr-chip svg{width:15px;height:15px}
.bnr-chip.c1{top:16%;left:2%}.bnr-chip.c2{top:42%;right:4%;animation-delay:-2s}.bnr-chip.c3{bottom:26%;left:0;animation-delay:-4s}
@keyframes bfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
.bnr-qr{position:absolute;z-index:4;right:30px;bottom:30px;margin:0;width:auto;align-self:auto;flex-direction:row;justify-content:flex-start;text-align:left;gap:12px;padding:9px 18px 9px 9px;border-radius:18px;background:rgba(255,255,255,.97);border:0;color:#1f2347;text-decoration:none;box-shadow:0 18px 40px rgba(0,0,0,.32);-webkit-backdrop-filter:none;backdrop-filter:none;transition:transform .2s}
.bnr-qr:hover{transform:translateY(-3px)}
.bnr-qr .bnr-code{width:78px;height:78px;padding:4px;border-radius:12px;box-shadow:none;border:1px solid #e5e7eb}
.bnr-qr .bnr-qt span{font-size:12px;font-weight:800;color:#1f2347}.bnr-qr .bnr-qt b{font-size:24px;color:color-mix(in srgb,var(--bnr-acc) 75%,#000)}
.bnr-qr .bnr-qt small{display:block;font-size:10.5px;color:#6b7280;font-weight:600;text-transform:none;margin-bottom:3px}
.bnr-per.nop{min-height:200px}
@media(prefers-reduced-motion:reduce){.bnr-chip,.bnr-glow::after{animation:none}}
@media(max-width:1100px){.bnr-txt{padding:48px 10px 92px 40px}.bnr-chip.c3{display:none}}
@media(max-width:900px){
 .bnr-in{grid-template-columns:1fr;min-height:0}
 .bnr-txt{padding:34px 24px 10px}
 .bnr-per,.bnr-per.cut,.bnr-per.frame{display:block;height:360px;padding:0;margin:0}
 .bnr-per.frame .bnr-fr{width:210px}
 .bnr-per.nop{display:none}
 .bnr-chip{font-size:11px;padding:7px 11px 7px 7px}.bnr-chip i{width:24px;height:24px}.bnr-chip.c1{top:8%;left:12px}.bnr-chip.c2{top:auto;bottom:16%;right:12px}.bnr-chip.c3{display:none}
 .bnr-tag{bottom:14px}
 .bnr-qr{position:relative;right:auto;bottom:auto;margin:14px 16px 22px;justify-content:center}
 .bnr h1 .l2,.bnr h1 .l3{font-size:46px}
}
/* Flecha que señala los proyectos desde las personas */
.bnr-point{position:absolute;z-index:3;left:-2%;top:52%;display:inline-flex;align-items:center;gap:10px;padding:8px 18px 8px 8px;border:0;border-radius:99px;cursor:pointer;background:var(--grad);color:var(--pub-at,#1b1305);font:inherit;font-size:14px;font-weight:800;text-align:left;line-height:1.1;box-shadow:0 16px 36px rgba(0,0,0,.35);transition:transform .2s}
.bnr-point small{display:block;font-size:10.5px;font-weight:700;opacity:.75}
.bnr-point:hover{transform:scale(1.05)}
.bp-ar{width:38px;height:38px;border-radius:50%;background:#fff;color:#1f2347;display:grid;place-items:center;animation:bpoint 1.4s ease-in-out infinite}.bp-ar svg{width:20px;height:20px}
@keyframes bpoint{0%,100%{transform:translateX(0)}50%{transform:translateX(-7px)}}
.bnr-point::before{content:"";position:absolute;inset:-6px;border-radius:99px;border:2px solid color-mix(in srgb,var(--bnr-acc) 60%,transparent);animation:bpulse 2.2s ease-out infinite}
@keyframes bpulse{0%{opacity:.9;transform:scale(.96)}100%{opacity:0;transform:scale(1.12)}}
@media(prefers-reduced-motion:reduce){.bp-ar,.bnr-point::before{animation:none}}
@media(max-width:900px){.bnr-point{left:12px;top:auto;bottom:44%;font-size:12.5px;padding:6px 14px 6px 6px}.bp-ar{width:30px;height:30px;animation-name:bpointup}@keyframes bpointup{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}.bp-ar svg{transform:rotate(90deg)}}
/* ===== Carrusel de fotos de proyectos y lotes */
.pc .img.car,.pc .img.car1{background:#d7e2ea;cursor:default}
.car1{cursor:pointer!important}.car1>i,.car-s>i{position:absolute;inset:0;background:center/cover no-repeat;transform:scale(1.001);transition:transform 7s ease-out}
.pc:hover .car1>i,.car-s.on>i{transform:scale(1.03)}
/* Foto completa: la imagen se ve entera (sin recorte) y los espacios libres se rellenan con la misma foto difuminada */
.pc .img.car,.pc .img.car1{height:auto;aspect-ratio:16/10;overflow:hidden}
.car1>i,.car-s>i{background-size:0 0!important}
.car1>i::before,.car-s>i::before{content:"";position:absolute;inset:-30px;background:inherit;background-size:cover!important;background-position:center;filter:blur(22px) saturate(1.15) brightness(.78)}
.car1>i.fill::after,.car-s>i.fill::after,.pd-s>i.fill::after{background-size:cover!important}
.car1>i::after,.car-s>i::after{content:"";position:absolute;inset:0;background:inherit;background-size:contain!important;background-position:center;background-repeat:no-repeat}
.car-tr{position:absolute;inset:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.car-tr::-webkit-scrollbar{display:none}
.car-s{position:relative;flex:0 0 100%;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;cursor:pointer}
.car .badge,.car .pc-star,.car1 .badge,.car1 .pc-star{z-index:3}
.car-b{position:absolute;top:50%;z-index:3;width:38px;height:38px;margin-top:-19px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.92);color:#111827;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;transform:scale(.85);transition:opacity .2s,transform .2s,background .2s}
.car-b svg{width:18px;height:18px}.car-b:hover{background:#fff;transform:scale(1.06)}
.car-p{left:12px}.car-n{right:12px}
.pc:hover .car-b,.car:focus-within .car-b{opacity:1;transform:scale(1)}
.car-d{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:3;display:flex;gap:6px;align-items:center;padding:6px 9px;border-radius:99px;background:rgba(10,15,25,.32);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.car-d button{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.55);cursor:pointer;transition:width .3s,background .3s}
.car-d button.on{width:22px;background:#fff}
.car-c{position:absolute;right:12px;bottom:12px;z-index:3;display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:99px;background:rgba(10,15,25,.45);color:#fff;font-size:11px;font-weight:600;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.car-c svg{width:13px;height:13px}.car-c b{font-weight:800}
@media(hover:none){.car-b{display:none}}
@media(max-width:560px){.car-c{display:none}}
/* ===== Configuración: colores de la página pública */
.pcc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:14px}
.pcc-i{background:var(--soft);border-radius:16px;padding:12px 14px}
.pcc-i .lt{font-size:12px;font-weight:700}
.pcp{margin:14px 0}
/* ====================== Ventanas (modales) — diseño profesional para todo el sistema ====================== */
.ov{background:rgba(8,14,28,.58);-webkit-backdrop-filter:blur(8px) saturate(1.2);backdrop-filter:blur(8px) saturate(1.2);animation:ovin .22s ease both}
.ov.bye{animation:ovout .18s ease both}.ov.bye .md{animation:mdout .18s ease both}
@keyframes ovin{from{opacity:0}to{opacity:1}}@keyframes ovout{to{opacity:0}}
.md{animation:mdin .32s cubic-bezier(.2,.9,.25,1.05) both;box-shadow:0 40px 90px -20px rgba(8,14,28,.55),0 0 0 1px rgba(255,255,255,.04)}
@keyframes mdin{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
@keyframes mdout{to{opacity:0;transform:translateY(10px) scale(.98)}}
.md-h{gap:12px}
.md-h .md-ic{width:42px;height:42px;border-radius:14px;flex-shrink:0;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--primary),var(--primary2));box-shadow:0 10px 22px -8px rgba(var(--prgb,60,60,140),.6)}
.md-h .md-ic svg{width:20px;height:20px}
.md-h .md-tt{flex:1;min-width:0}.md-h .md-tt small{display:block;font-size:12px;font-weight:500;color:var(--muted);margin-top:2px}
.md-h .x{border-radius:50%;transition:background .2s,transform .2s}.md-h .x:hover{transform:rotate(90deg)}
.md-f .btn{min-height:42px;padding-left:20px;padding-right:20px}
.md.md-ask{max-width:430px;text-align:center}
.md-ask .md-h{flex-direction:column;padding-top:28px;border-bottom:0}.md-ask .md-f{border-top:0;background:transparent}.md-ask .md-h .x{position:absolute;top:14px;right:14px}.md-ask .md-h{position:relative}
.md-ask .md-h .md-ic{width:60px;height:60px;border-radius:50%}.md-ask .md-h .md-ic svg{width:28px;height:28px}
.md-ask .md-ic.dz{background:linear-gradient(135deg,#f87171,#dc2626);box-shadow:0 12px 26px -8px rgba(220,38,38,.55)}
.md-ask .md-b p{font-size:14px;color:var(--muted)}.md-ask .md-f{justify-content:center}.md-ask .md-f .btn{flex:1;max-width:180px}
body.modal-open{overflow:hidden}
/* ---- Ficha pública (lote / proyecto) ---- */
.md.md-pub{max-width:1120px;padding:0;overflow:hidden;background:var(--card);position:relative}
.md-pub>.md-h{display:none}.md-pub>.md-b{padding:0}
.pd-x{position:absolute;z-index:6;top:16px;right:16px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.94);color:#111827;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.25);transition:transform .2s}
.pd-x:hover{transform:rotate(90deg) scale(1.05)}.pd-x svg{width:18px;height:18px}
.pd-hero{position:relative;height:min(58vh,520px);background:#0b1220;overflow:hidden;cursor:zoom-in}
.pd-hero.none{cursor:default;display:grid;place-items:center;background:linear-gradient(135deg,var(--primary),var(--primary2));color:rgba(255,255,255,.5)}.pd-hero.none{height:min(40vh,320px)}.pd-hero.none>svg{width:64px;height:64px;margin-top:-60px}
.pd-s{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}.pd-s.on{opacity:1}
.pd-s>i{position:absolute;inset:0;background-size:0 0!important}
.pd-s>i::before{content:"";position:absolute;inset:-40px;background:inherit;background-size:cover!important;background-position:center;filter:blur(28px) brightness(.6) saturate(1.2)}
.pd-s>i::after{content:"";position:absolute;inset:0;background:inherit;background-size:contain!important;background-position:center;background-repeat:no-repeat;transform:scale(1.001);transition:transform 6s ease-out}
.pd-s.on>i::after{transform:scale(1.035)}
.pd-shade{position:absolute;inset:auto 0 0 0;height:62%;background:linear-gradient(180deg,transparent,rgba(5,10,20,.55) 45%,rgba(5,10,20,.88));pointer-events:none;z-index:2}
.pd-cap{position:absolute;z-index:3;left:32px;right:32px;bottom:26px;color:#fff;pointer-events:none}
.pd-cap .pd-tags{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.pd-cap .pd-tags span{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-size:12px;font-weight:800;letter-spacing:.02em;background:rgba(255,255,255,.16);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25)}
.pd-cap .pd-tags span.ok{background:#16a34a;border-color:#16a34a}.pd-cap .pd-tags span.warn{background:#f59e0b;border-color:#f59e0b;color:#3b2a00}.pd-cap .pd-tags span.info{background:#2563eb;border-color:#2563eb}.pd-cap .pd-tags span.danger{background:#dc2626;border-color:#dc2626}
.pd-cap .pd-tags span.star{background:var(--grad);border:0;color:var(--pub-at,#1b1305)}
.pd-cap .pd-tags svg{width:13px;height:13px}
.pd-cap small{display:block;font-size:13px;font-weight:600;opacity:.85;margin-bottom:2px}
.pd-cap h2{margin:0;font-size:clamp(26px,3.4vw,40px);font-weight:900;line-height:1.05;letter-spacing:-.02em;text-shadow:0 2px 18px rgba(0,0,0,.35)}
.pd-cap p{margin:8px 0 0;display:flex;align-items:center;gap:6px;font-size:14px;opacity:.92}.pd-cap p svg{width:16px;height:16px}
.pd-nav{position:absolute;z-index:4;top:50%;margin-top:-23px;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#111827;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.28);transition:transform .2s,background .2s}
.pd-nav:hover{transform:scale(1.08);background:#fff}.pd-nav svg{width:20px;height:20px}.pd-prev{left:18px}.pd-next{right:18px}
.pd-cnt{position:absolute;z-index:4;top:18px;left:18px;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:rgba(5,10,20,.55);color:#fff;font-size:12px;font-weight:700;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.pd-cnt svg{width:14px;height:14px}
.pd-zb{position:absolute;z-index:4;top:18px;right:70px;height:32px;padding:0 12px;border-radius:99px;border:0;background:rgba(5,10,20,.55);color:#fff;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.pd-zb svg{width:14px;height:14px}
.pd-th{display:flex;gap:8px;padding:12px 32px;overflow-x:auto;background:var(--soft);scrollbar-width:thin}
.pd-th button{flex:0 0 auto;width:92px;height:62px;padding:0;border:2px solid transparent;border-radius:12px;overflow:hidden;cursor:pointer;background:#0b1220;opacity:.6;transition:opacity .2s,border-color .2s,transform .2s}
.pd-th button img{width:100%;height:100%;object-fit:cover;display:block}
.pd-th button:hover{opacity:.9}.pd-th button.on{opacity:1;border-color:var(--accent,#f5a524);transform:translateY(-2px)}
.pd-zl{display:none}
.pd-grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:28px;padding:28px 32px 32px;align-items:start}
.pd-main{display:flex;flex-direction:column;gap:22px;min-width:0}
.pd-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px}
.pd-st{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:14px 16px;border-radius:16px;background:var(--soft);border:1px solid var(--border);min-width:0}.pd-st>div{min-width:0;max-width:100%}
.pd-st i{width:40px;height:40px;border-radius:12px;flex-shrink:0;display:grid;place-items:center;background:var(--card);color:var(--primary);box-shadow:0 4px 12px rgba(0,0,0,.06)}
.pd-st i svg{width:19px;height:19px}
.pd-st small{display:block;font-size:11.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.pd-st b{display:block;font-size:17px;font-weight:800;color:var(--text);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pd-st small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pd-sec h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:17px;font-weight:800;color:var(--text)}
.pd-sec h4 svg{width:19px;height:19px;color:var(--primary)}
.pd-sec>p{margin:0;font-size:14.5px;line-height:1.7;color:var(--text);opacity:.9}
.pd-sec .evp{margin:0}
.pd-sec .map{height:300px;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.08)}
.pd-sec .pd-gm{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:13px;font-weight:700;color:var(--primary);text-decoration:none}.pd-sec .pd-gm svg{width:15px;height:15px}
.pd-docs{display:flex;flex-wrap:wrap;gap:8px}.pd-docs .btn{border-radius:12px}
.pd-side{position:sticky;top:20px}
.pd-card{border-radius:22px;background:var(--card);border:1px solid var(--border);box-shadow:0 18px 44px -18px rgba(15,23,42,.28);overflow:hidden}
.pd-price{padding:22px 22px 18px;background:linear-gradient(135deg,var(--primary),var(--primary2));color:#fff;position:relative;overflow:hidden}
.pd-price::after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.08)}
.pd-price small{display:block;font-size:12px;font-weight:700;opacity:.8;text-transform:uppercase;letter-spacing:.06em}
.pd-price b{display:block;font-size:32px;font-weight:900;letter-spacing:-.02em;line-height:1.15;margin-top:4px}
.pd-price span{display:block;font-size:13px;opacity:.85;margin-top:4px}
.pd-cta{display:flex;flex-direction:column;gap:10px;padding:18px 22px}
.pd-cta .btn{width:100%;min-height:48px;justify-content:center;border-radius:14px;font-size:14.5px;font-weight:800}
.pd-cta .btn-wa{box-shadow:0 12px 26px -10px rgba(37,211,102,.7)}
.pd-cta .pd-sub{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pd-cta .pd-sub .btn{min-height:42px;font-size:12.5px;font-weight:700;padding:0 8px;background:var(--soft);color:var(--text);border:1px solid var(--border)}
.pd-cta .pd-sub .btn-wa{box-shadow:none;background:var(--soft);color:var(--text);border:1px solid var(--border)}
.pd-adv{display:flex;align-items:center;gap:12px;padding:14px 22px;border-top:1px solid var(--border)}
.pd-adv .av{width:44px;height:44px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-weight:800;color:#fff;background:linear-gradient(135deg,#22c55e,#15803d);position:relative}
.pd-adv .av::after{content:"";position:absolute;right:1px;bottom:1px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid var(--card)}
.pd-adv small{display:block;font-size:11.5px;color:var(--muted)}.pd-adv b{font-size:14px;color:var(--text)}
.pd-trust{display:flex;flex-direction:column;gap:7px;padding:14px 22px;border-top:1px solid var(--border);background:var(--soft)}
.pd-trust span{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;color:var(--text)}.pd-trust svg{width:16px;height:16px;color:#16a34a;flex-shrink:0}
.pd-form{padding:16px 22px 20px;border-top:1px solid var(--border)}
.pd-form summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;font-size:14px;color:var(--text)}
.pd-form summary::-webkit-details-marker{display:none}
.pd-form summary::after{content:"+";width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-size:17px;transition:transform .2s}
.pd-form[open] summary::after{transform:rotate(45deg)}
.pd-form form{display:grid;gap:10px;margin-top:12px}.pd-form .btn{min-height:44px;border-radius:12px}
.pd-form .ok{padding:14px;border-radius:14px;background:rgba(22,163,74,.1);color:#15803d;font-weight:700;font-size:13px;text-align:center}
.pd-bar{display:none}
/* Cabecera pública en celulares: el nombre del sistema siempre visible (2 líneas completas) y botones solo con icono */
@media(max-width:560px){
 .pub-in{gap:8px}
 .pub-h .logo{flex:1 1 auto;min-width:0;gap:9px}
 .pub-h .logo .lg,.pub-h .logo img{width:38px;height:38px;flex-shrink:0}
 .pub-h .logo .tx{min-width:0}
 .pub-h .logo .tx b,.pub-h .logo .tx.long b{max-width:none;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15px;line-height:1.15;overflow-wrap:anywhere}
 .pub-h .logo .tx small{display:none}
 .pub-h .grow{display:none}
 .pub-h .ph-btn .lbl{display:none}.pub-h .ph-btn svg{width:18px;height:18px}
 .pub-h .ph-btn,.pub-h [data-act=theme],.pub-h .pmb{width:38px;height:38px;min-height:38px;padding:0;justify-content:center;flex-shrink:0}
}
@media(max-width:340px){.pub-h .logo .tx b,.pub-h .logo .tx.long b{font-size:13.5px}.pub-h [data-act=theme]{display:none}}
/* Historia (video vertical) */
.story{position:fixed;z-index:900;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));display:flex;align-items:flex-start}
.st-open{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;border:0;background:none;cursor:pointer;font:inherit}
.st-ring{position:relative;width:78px;height:78px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,#f59e0b,#ef4444,#ec4899,#8b5cf6,#f59e0b);box-shadow:0 12px 30px rgba(0,0,0,.35);animation:stpulse 2.4s ease-in-out infinite}
.st-in{display:block;width:100%;height:100%;border-radius:50%;overflow:hidden;border:3px solid #fff;background:#0b1220}
.st-in video,.st-in img{width:100%;height:100%;object-fit:cover;display:block}
.st-play{position:absolute;right:-2px;bottom:-2px;width:26px;height:26px;border-radius:50%;background:#fff;color:#111827;display:grid;place-items:center;box-shadow:0 4px 10px rgba(0,0,0,.3)}.st-play svg{width:12px;height:12px;margin-left:2px}
.st-tx{padding:4px 10px;border-radius:99px;background:rgba(10,15,25,.85);color:#fff;font-size:12px;font-weight:800;white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.st-x{width:24px;height:24px;margin-left:-14px;border-radius:50%;border:0;background:rgba(10,15,25,.75);color:#fff;display:grid;place-items:center;cursor:pointer;z-index:1}.st-x svg{width:12px;height:12px}
@keyframes stpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
body.modal-open .story{display:none}
.stv{position:fixed;inset:0;z-index:2200;background:rgba(0,0,0,.9);display:grid;place-items:center;animation:ovin .2s ease both}
.stv-box{position:relative;height:min(92vh,92dvh,860px);aspect-ratio:9/16;max-width:100vw;border-radius:22px;overflow:hidden;background:#000;box-shadow:0 30px 80px rgba(0,0,0,.6)}
.stv-media,.stv-media video,.stv-media iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.stv-media video{object-fit:cover}
.stv-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:16px 14px 30px;background:linear-gradient(rgba(0,0,0,.6),transparent);color:#fff;pointer-events:none}
.stv-top b{font-size:14px}.stv-top span{font-size:12.5px;opacity:.85;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stv-x{pointer-events:auto;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer}.stv-x svg{width:18px;height:18px}
.stv-bar{position:absolute;left:14px;right:14px;top:8px;height:3px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}.stv-bar i{display:block;height:100%;width:0;background:#fff}
.stv-snd{position:absolute;right:14px;top:62px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer}.stv-snd svg{width:18px;height:18px}.stv-snd.off{background:rgba(239,68,68,.75)}
.stv-cta{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:8px;padding:40px 16px calc(16px + env(safe-area-inset-bottom));background:linear-gradient(transparent,rgba(0,0,0,.75))}
.stv-cta .btn{width:100%;min-height:46px;justify-content:center;border-radius:14px;font-weight:800}
.stv-err{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-weight:700}
@media(max-width:560px){.stv-box{height:100dvh;height:100vh;border-radius:0}.story{left:12px}.st-ring{width:66px;height:66px}}
@media(prefers-reduced-motion:reduce){.st-ring{animation:none}}
.bk-prev.bk-st9{height:200px;background:#0b1220}.bk-prev.bk-st9 video,.bk-prev.bk-st9 img{max-height:200px;height:200px;width:auto;object-fit:contain}
/* Insignia «Inscrito en SUNARP» arriba en el banner */
.bnr-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px}
.bnr-sun{display:inline-flex;align-items:center;gap:8px;height:40px;padding:4px 12px 4px 12px;border-radius:12px;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,.22)}
.bnr-sun small{font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.06em;line-height:1}
.bnr-sun img{height:32px;width:auto;display:block}
.bnr-tit i{width:28px;height:28px;border-radius:8px;background:#dcfce7;color:#15803d;display:grid;place-items:center;flex-shrink:0}.bnr-tit i svg{width:17px;height:17px}
.bnr-tit>span{display:flex;flex-direction:column;line-height:1.05}.bnr-tit b{font-size:13.5px;font-weight:900;color:#14532d}.bnr-tit small{color:#15803d}
@media(max-width:560px){.bnr-sun{height:34px;padding:3px 10px;gap:6px}.bnr-sun img{height:26px}.bnr-sun small{font-size:9.5px}.bnr-tit i{width:24px;height:24px}.bnr-tit b{font-size:12px}}
/* Sección de garantía (sellos dibujados) */
.gar{max-width:1240px;margin:26px auto 0;padding:0 20px}
.gar-in{display:flex;align-items:center;gap:30px;padding:28px 34px;border-radius:26px;background:radial-gradient(500px 220px at 85% 50%,rgba(245,158,11,.12),transparent 70%),var(--card);border:1px solid var(--border);box-shadow:var(--shadow)}
.gar-tx{flex:1;min-width:0}.gar-tx h2{margin:8px 0 6px;font-size:clamp(22px,3vw,30px);letter-spacing:-.02em}.gar-tx p{margin:0;color:var(--muted);font-size:15px;line-height:1.6;max-width:520px}.gar-tx p b{color:var(--text)}
.gar-seals{display:flex;gap:22px;flex-shrink:0}
.gar-seals figure{margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;width:170px}
.seal{width:150px;height:auto;filter:drop-shadow(0 12px 18px rgba(0,0,0,.22));transition:transform .3s}
.gar-seals figure:hover .seal{transform:rotate(-6deg) scale(1.04)}
.gar-seals figcaption{margin-top:4px}.gar-seals figcaption b{display:block;font-size:14.5px;color:var(--text)}.gar-seals figcaption span{font-size:12.5px;color:var(--muted)}
@media(max-width:900px){.gar-in{flex-direction:column;text-align:center;padding:24px 18px;gap:16px}.gar-tx p{margin:0 auto}}
@media(max-width:560px){.gar{padding:0 14px;margin-top:18px}.gar-seals{gap:10px}.gar-seals figure{width:46vw;max-width:170px}.seal{width:min(130px,38vw)}}
/* Sellos legales */
.sellos{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}
.sello{display:inline-flex;align-items:center;gap:6px;padding:5px 11px 5px 8px;border-radius:99px;font-size:12px;font-weight:800;line-height:1.15}
.sello svg{width:15px;height:15px;flex-shrink:0}.sello small{display:block;font-size:11px;font-weight:600;opacity:.8}
.s-sun{background:linear-gradient(135deg,#fef3c7,#fde68a);color:#78350f;box-shadow:inset 0 0 0 1px rgba(180,83,9,.25)}.s-sun svg{color:#b45309}
.s-tit{background:#dcfce7;color:#14532d;box-shadow:inset 0 0 0 1px rgba(21,128,61,.25)}.s-tit svg{color:#15803d}
.sellos.big{gap:12px;margin:0}.sellos.big .sello{flex:1 1 220px;padding:14px 16px;border-radius:16px;font-size:15px;gap:12px}
.sellos.big .sello svg{width:30px;height:30px;padding:6px;border-radius:12px;background:rgba(255,255,255,.7)}
.sello-help{margin-top:6px;padding:8px 12px;border-radius:10px;background:var(--soft);font-size:12.5px;color:var(--muted)}.sello-help b{color:var(--text)}
[data-theme=dark] .s-sun{background:rgba(245,158,11,.18);color:#fde68a}[data-theme=dark] .s-tit{background:rgba(34,197,94,.16);color:#bbf7d0}
/* Precio al contado / en cuotas / a tratar y lotes vendidos */
.pc .price .pq{display:block;margin-top:4px;font-size:13px;font-weight:600;color:var(--muted);letter-spacing:0}.pc .price .pq b{color:var(--text);font-weight:800}
.pc .price .neg{display:inline-flex;align-items:center;gap:5px;width:max-content;margin-top:6px;padding:3px 10px;border-radius:99px;background:rgba(37,99,235,.1);color:#1d4ed8;font-size:12px;font-weight:800;letter-spacing:0}.pc .price .neg svg{width:13px;height:13px}
.pc.sold .img{filter:grayscale(.85) brightness(.85)}.pc.sold{opacity:.92}
.sold-rb{position:absolute;z-index:4;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg);padding:8px 26px;border:3px solid #dc2626;border-radius:10px;color:#dc2626;background:rgba(255,255,255,.88);font-size:22px;font-weight:900;letter-spacing:.12em;box-shadow:0 8px 22px rgba(0,0,0,.25)}
.sold-note{display:flex;align-items:center;gap:8px;margin:6px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(220,38,38,.08);color:#b91c1c;font-weight:700;font-size:13.5px}.sold-note svg{width:16px;height:16px}
.pd-alert{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:16px;background:rgba(220,38,38,.08);border:1px solid rgba(220,38,38,.25);color:#7f1d1d}
.pd-alert>svg{width:26px;height:26px;flex-shrink:0;color:#dc2626}.pd-alert>div{flex:1}.pd-alert b{display:block;font-size:16px;color:#b91c1c}.pd-alert span{display:block;font-size:13.5px;margin-top:2px}
.pd-alert.warn{background:rgba(245,158,11,.1);border-color:rgba(245,158,11,.35);color:#78350f}.pd-alert.warn>svg{color:#d97706}.pd-alert.warn b{color:#b45309}
.pd-card.sold .pd-price{background:linear-gradient(135deg,#7f1d1d,#b91c1c)}
.pd-price em.pd-q{background:rgba(255,255,255,.16);color:#fff;margin-right:6px}
.pd-price em.pd-neg{display:inline-flex;align-items:center;gap:5px;margin-top:8px;padding:4px 12px;border-radius:99px;background:#fff;color:#1d4ed8;font-style:normal;font-size:12.5px;font-weight:800;position:relative;z-index:1}.pd-price em.pd-neg svg{width:13px;height:13px}
@media(max-width:560px){.pd-alert{flex-wrap:wrap}.pd-alert .btn{width:100%}}
/* Lotes plegables: se muestran solo al pulsar «Ver todos los lotes» */
.pcat-tg{display:flex;align-items:center;gap:14px;width:100%;padding:18px 22px;border-radius:20px;border:1.5px dashed color-mix(in srgb,var(--primary) 35%,transparent);background:var(--card);color:var(--text);font:inherit;text-align:left;cursor:pointer;box-shadow:var(--shadow);transition:border-color .2s,transform .2s,box-shadow .2s}
.pcat-tg:hover{border-color:var(--accent,#f5a524);transform:translateY(-1px)}
.pcat-tg .pcat-ic{width:48px;height:48px;border-radius:14px;flex-shrink:0;display:grid;place-items:center;background:var(--grad);color:var(--pub-at,#1b1305)}.pcat-tg .pcat-ic svg{width:22px;height:22px}
.pcat-tg .pcat-tx{flex:1;min-width:0}.pcat-tg .pcat-tx b{display:block;font-size:17px;font-weight:800}.pcat-tg .pcat-tx small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.pcat-tg .pcat-ar{width:38px;height:38px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;background:var(--soft);transition:transform .25s}.pcat-tg .pcat-ar svg{width:18px;height:18px;transform:rotate(90deg)}
.pcat-tg.on{border-style:solid;margin-bottom:18px}.pcat-tg.on .pcat-ar{transform:rotate(180deg)}
.pcat-body:not([hidden]){animation:pcatin .35s ease}
@keyframes pcatin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
/* Plano como portada de la ficha del proyecto + visor a pantalla completa */
.pd-hero.pd-planhero{cursor:default;height:min(72vh,680px);background:var(--soft);border-radius:18px;border:1px solid var(--border)}
.pd-hero.nozoom{cursor:default}
.pd-hero.pd-planhero .pcp-full{right:14px;top:14px;bottom:auto}
.pd-titlebar{position:relative;padding:22px 32px 6px}
.pd-titlebar .pd-cap{position:static;color:var(--text);pointer-events:auto}
.pd-titlebar .pd-cap h2{text-shadow:none;color:var(--text)}.pd-titlebar .pd-cap small{opacity:.7}.pd-titlebar .pd-cap p{opacity:.8}
.pd-titlebar .pd-cap .pd-tags span{color:#fff}
.pd-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.pd-photos img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;display:block;background:var(--soft)}
.pd-photos.one{grid-template-columns:1fr}.pd-photos.one img{aspect-ratio:auto;max-height:520px;object-fit:contain;background:#0b1220}
.pfs{position:fixed;inset:0;z-index:990;background:var(--card);display:flex;flex-direction:column;animation:ovin .2s ease both}
.pfs-h{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid var(--border)}
.pfs-t{flex:1;min-width:0}.pfs-t b{display:block;font-size:18px;font-weight:800;color:var(--text)}.pfs-t small{color:var(--muted);font-size:12.5px}
.pfs-x{width:42px;height:42px;border-radius:50%;border:0;background:var(--soft);color:var(--text);display:grid;place-items:center;cursor:pointer}.pfs-x svg{width:18px;height:18px}.pfs-x:hover{background:var(--border)}
.pfs-b{flex:1;min-height:0;padding:12px 18px 14px;overflow:hidden}
.pfs .plv{height:100%;display:flex;flex-direction:column}.pfs .plv-wrap{flex:1;min-height:0;max-height:none;overflow:auto;cursor:grab}.pfs .plv-wrap.grab{cursor:grabbing}
@media(max-width:960px){.pd-titlebar{padding:18px 20px 4px}.pd-hero.pd-planhero{height:min(58vh,480px)}.pd-hero.pd-planhero .pcp-full{right:12px;top:12px}}
/* Plano interactivo dentro de la tarjeta del proyecto */
.pc .img.pc-plan{height:auto;aspect-ratio:var(--par,4/5);max-height:720px;background:var(--soft);cursor:default;overflow:hidden}
.pc.wide .img.pc-plan{min-height:0;align-self:stretch}
.pc .img.pc-plan::after{display:none}
.pcp-in{position:absolute;inset:0}
.pcp-bg{position:absolute;inset:-30px;background:center/cover no-repeat;filter:blur(24px) brightness(.55);transform:scale(1.05)}
.pcp-svg{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none}
.pcp-full{position:absolute;z-index:3;right:12px;bottom:12px;display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border:0;border-radius:99px;background:rgba(255,255,255,.95);color:#111827;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.pcp-full svg{width:14px;height:14px}.pcp-full:hover{background:#fff;transform:translateY(-1px)}
.pcp-hint{position:absolute;z-index:3;left:50%;top:12px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:rgba(10,15,25,.72);color:#fff;font-size:12px;font-weight:700;white-space:nowrap;pointer-events:none}
.pcp-hint svg{width:13px;height:13px}
.pcp-lg{position:absolute;z-index:3;left:12px;bottom:12px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 200px)}
.pcp-lg span{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.95);color:#111827;font-size:11.5px;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,.18)}
.pcp-lg i{width:10px;height:10px;border-radius:3px}
.pcp-err{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);font-weight:700}
.pc.has-plan .img .badge{z-index:4}
.pc.wide.has-plan .bd{justify-content:center}.pc.wide.has-plan .bd>.row{margin-top:14px}.pc.wide.has-plan .t{font-size:30px}.pc.wide.has-plan .price{font-size:38px}
@media(max-width:560px){.pcp-hint{display:none}.pcp-lg{max-width:calc(100% - 24px);bottom:56px}}
/* Ubicación del lote en el plano */
.btn.pe-auto{background:linear-gradient(135deg,#ffbf3c,#f59e0b)!important;color:#3b2a00!important;border:0;font-weight:800}
.pc .img.lplan{background:#0b1220;overflow:hidden;cursor:pointer}
.lp-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.lp-poly{animation:lppulse 2.4s ease-in-out infinite}
@keyframes lppulse{0%,100%{fill-opacity:.12}50%{fill-opacity:.3}}
.lp-tag{position:absolute;z-index:3;right:12px;top:12px;display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;background:rgba(10,15,25,.62);color:#fff;font-size:11px;font-weight:700;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);pointer-events:none}
.lp-tag svg{width:13px;height:13px}
.lp-tag.lp-hero{display:none}.pd-hero.on-plan .lp-tag.lp-hero{display:inline-flex}
.lp-tag.lp-hero{z-index:4;top:auto;right:22px;bottom:24px;font-size:12px;padding:6px 12px;background:rgba(10,15,25,.82);-webkit-backdrop-filter:none;backdrop-filter:none}
.pd-pl{background:#0b1220;cursor:default}
.pd-th button.pd-tpl{position:relative;background:#0b1220}
.pd-th button.pd-tpl span{position:absolute;left:0;right:0;bottom:0;padding:2px 0;background:rgba(10,15,25,.65);color:#fff;font-size:10px;font-weight:800;text-align:center}
@media(prefers-reduced-motion:reduce){.lp-poly{animation:none}}
@media(max-width:960px){.lp-tag.lp-hero{bottom:auto;top:64px;right:16px}}
.pc .price .pm2{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:5px 12px;border-radius:99px;background:color-mix(in srgb,var(--accent,#f5a524) 16%,transparent);color:var(--text);font-size:12.5px;font-weight:600;letter-spacing:0;width:max-content;max-width:100%}
.pc .price .pm2 b{font-weight:900;color:var(--text)}.pc .price .pm2 svg{width:14px;height:14px;color:var(--accent,#f5a524)}
.pc .price{display:flex;flex-direction:column}
.pd-price em.pd-m2{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:99px;background:var(--grad);color:var(--pub-at,#1b1305);font-style:normal;font-size:13px;font-weight:800;position:relative;z-index:1}
.pd-grid{padding-bottom:24px}
.pd-full{display:flex;flex-direction:column;gap:26px;padding:4px 32px 32px;border-top:1px solid var(--border);padding-top:26px;margin:0 32px;padding-left:0;padding-right:0}
.pd-full:empty{display:none}
.pd-full .map{height:340px}
.pd-full .pc .img,.pd-full .pc .img.car,.pd-full .pc .img.car1{height:auto;aspect-ratio:16/10}
.pd-full .pc .bd{flex:1;display:flex;flex-direction:column}.pd-full .pc .bd>.row{margin-top:auto;padding-top:12px}
.pd-full .cards{grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:16px}
.pd-trow{flex-direction:row;flex-wrap:wrap;gap:8px 18px;padding:12px 16px;border:1px solid var(--border);border-radius:16px}
.pd .cards{margin-top:4px}
@media(max-width:960px){
 .pd-grid{grid-template-columns:1fr;padding:22px 20px 22px;gap:22px}
 .pd-full{margin:0 20px;padding-bottom:100px}
 .pd-full .map{height:260px}
 .pd-side{position:static}
 .pd-hero{height:min(46vh,380px)}
 .pd-cap{left:20px;right:20px;bottom:18px}
 .pd-th{padding:10px 20px}.pd-th button{width:72px;height:50px}
 .pd-nav{width:38px;height:38px;margin-top:-19px}.pd-prev{left:10px}.pd-next{right:10px}
 .pd-zb span{display:none}.pd-zb{right:66px;padding:0 9px}
 .pd-bar{display:flex;gap:8px;position:sticky;bottom:0;z-index:5;margin-top:-80px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--card) 92%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid var(--border);box-shadow:0 -10px 30px rgba(0,0,0,.08)}
 .pd-bar .btn{flex:1;min-height:48px;justify-content:center;border-radius:14px;font-weight:800}
 .md.md-pub{border-radius:24px 24px 0 0}
}
@media(max-width:560px){.pd-stats{grid-template-columns:1fr 1fr}.pd-st{padding:11px;gap:9px;flex-direction:row;align-items:center}.pd-st i{width:34px;height:34px}.pd-st b{font-size:14.5px}.pd-price b{font-size:28px}.pd-cap h2{font-size:26px}}
@media(prefers-reduced-motion:reduce){.md,.ov{animation:none}.pd-s>i::after{transition:none}}
/* ===== Banner en celulares de pantalla pequeña: todo más compacto (no cambia escritorio ni tablet) */
@media(max-width:600px){
 .bnr{padding:8px 8px 0}
 .bnr-in{border-radius:20px}.bnr-in::after{inset:6px;border-radius:15px}
 .bnr-txt{padding:38px 16px 8px;gap:11px}
 .bnr-top{gap:6px}
 .bnr-kick{font-size:11px;padding:4px 11px 4px 4px;gap:7px}.bnr-kick i{width:20px;height:20px}.bnr-kick svg{width:12px;height:12px}
 .bnr-sun{height:30px;padding:3px 8px;gap:5px;border-radius:10px}.bnr-sun img{height:22px}.bnr-sun small{font-size:8.5px}
 .bnr-tit i{width:20px;height:20px;border-radius:6px}.bnr-tit i svg{width:13px;height:13px}.bnr-tit b{font-size:11px}
 .bnr h1 .l1{font-size:17px;margin-bottom:4px}
 .bnr h1 .l2,.bnr h1 .l3{font-size:38px}
 .bnr h1 .l3::after{height:5px;margin-top:4px}
 .bnr-txt p{font-size:13px;line-height:1.5}
 .bnr-cta{gap:8px}
 .bnr-cta .btn{min-height:42px;padding:0 14px;font-size:13px;border-radius:12px;flex:1 1 auto}
 .bnr-cta .btn svg{width:16px;height:16px}
 .bnr-soc{font-size:11.5px;gap:6px}.bnr-soc a{width:26px;height:26px}
 .bnr-per,.bnr-per.cut,.bnr-per.frame{height:280px}
 .bnr-per.frame .bnr-fr{width:170px}
 .bnr-chip{font-size:10px;padding:5px 9px 5px 5px;gap:6px;border-radius:12px}.bnr-chip i{width:20px;height:20px;border-radius:7px}.bnr-chip svg{width:12px;height:12px}
 .bnr-point{font-size:11px;padding:5px 11px 5px 5px;gap:7px}.bnr-point small{font-size:9px}.bp-ar{width:24px;height:24px}.bp-ar svg{width:15px;height:15px}
 .bnr-qr{margin:10px 12px 18px;padding:7px 12px 7px 7px;gap:9px}
 .bnr-qr .bnr-code{width:62px;height:62px}
 .bnr-qr .bnr-qt span{font-size:11px}.bnr-qr .bnr-qt b{font-size:19px}.bnr-qr .bnr-qt small{font-size:9.5px}
 .bnr-bar{margin:-16px 8px 0;padding:8px;border-radius:18px}
}
@media(max-width:400px){
 .bnr-txt{padding:36px 13px 6px;gap:9px}
 .bnr h1 .l1{font-size:15px}
 .bnr h1 .l2,.bnr h1 .l3{font-size:32px}
 .bnr-txt p{font-size:12.5px}
 .bnr-cta .btn{min-height:40px;font-size:12.5px;padding:0 12px;flex:1 1 100%}
 .bnr-sun small{font-size:8px}.bnr-sun img{height:20px}
 .bnr-per,.bnr-per.cut,.bnr-per.frame{height:240px}
 .bnr-per.frame .bnr-fr{width:150px}
}
/* Control del carrusel del banner (flechas, barras y pausa) compacto en celulares */
@media(max-width:900px){
 .bnr-nav{top:12px;right:12px;gap:2px;padding:2px 3px 2px 7px;max-width:calc(100% - 24px);background:rgba(10,15,25,.32)}
 .bnr-nav>button[data-bd]{display:none}
 .bnr-nav>button{width:20px;height:20px}.bnr-nav>button svg{width:10px;height:10px}
 .bnr-pg{gap:3px;padding:0 2px}.bnr-pg button{width:8px;height:3px}.bnr-pg button.on{width:14px}
 .bnr-vp{top:12px;right:12px;width:26px;height:26px}.bnr-vp svg{width:11px;height:11px}
}
@media(max-width:400px){
 .bnr-nav{top:10px;right:10px;padding:2px 2px 2px 6px}
 .bnr-nav>button{width:18px;height:18px}.bnr-nav>button svg{width:9px;height:9px}
 .bnr-pg button{width:6px;height:3px}.bnr-pg button.on{width:12px}
}
/* ===== Plano interactivo de lotes: estética renovada (solo estilos; la lógica y los colores por estado no cambian) */
.plv{gap:12px}
.plv-bar{padding:8px;border-radius:16px;background:var(--card);border:1px solid var(--bd2);box-shadow:0 6px 18px rgba(15,23,42,.06)}
.plv-lg button{padding:6px 12px 6px 8px;border:1px solid var(--bd2);background:var(--soft);transition:transform .15s,box-shadow .15s,opacity .2s,background .2s}
.plv-lg button:hover{transform:translateY(-1px);background:var(--card);box-shadow:0 4px 12px rgba(15,23,42,.1)}
.plv-lg button i{width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 2px var(--card),0 0 0 3px rgba(15,23,42,.12)}
.plv-lg button.off{opacity:.5;filter:grayscale(1)}
.plv-zm{gap:2px;padding:3px;border-radius:12px;background:var(--soft);border:1px solid var(--bd2)}
.plv-zm .btn{border-color:transparent;background:transparent;box-shadow:none;min-width:34px;font-weight:800}
.plv-zm .btn:hover{background:var(--card);box-shadow:0 2px 8px rgba(15,23,42,.08)}
.plv-zm [data-3d]{background:rgba(var(--prgb),.12);color:var(--primary)}
.plv-wrap{border-radius:20px;background:radial-gradient(circle at 1px 1px,rgba(100,116,139,.2) 1px,transparent 0) 0 0/18px 18px,var(--soft);box-shadow:inset 0 2px 10px rgba(15,23,42,.06)}
.plv-wrap .plv-svg{border-radius:12px;box-shadow:0 12px 30px rgba(15,23,42,.14)}
.plv-svg .lt{fill-opacity:.5;stroke:#fff;stroke-opacity:.95;transition:fill-opacity .2s,stroke .2s}
.plv-svg .lt[data-st=VENDIDO],.plv-svg .lt[data-st=BLOQUEADO]{fill-opacity:.38}
.plv-svg .lt:hover{fill-opacity:.8}
.plv-svg .lt.sel{stroke:#0f172a;fill-opacity:.78}
.plv-svg .lt.off{fill-opacity:0;stroke-opacity:.3}
.plv-svg text{font-weight:900;letter-spacing:.02em}
.plv-tip{border-radius:14px;padding:10px 12px;border:1px solid var(--bd2);box-shadow:0 14px 34px rgba(15,23,42,.22)}
.plv-tip b{font-size:13px}
.plv-tabs button{transition:transform .15s,box-shadow .15s}.plv-tabs button:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(15,23,42,.1)}
.plv-li{transition:border-color .15s,background .15s}.plv-li:hover{border-color:var(--primary)}
.plv-li i{border-radius:50%}
.pcp-lg span{background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.6)}
.pcp-lg i{border-radius:50%;box-shadow:0 0 0 2px #fff}
.pcp-hint{background:rgba(10,15,25,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.18)}
.pcp-full{transition:transform .15s,background .15s}
.pfs-h{background:var(--card);box-shadow:0 4px 14px rgba(15,23,42,.06);position:relative;z-index:1}
.pfs-b{background:var(--bg)}
@media(max-width:560px){
 .plv-bar{padding:6px;gap:6px}
 .plv-lg button{font-size:11px;padding:5px 9px 5px 6px}
 .plv-zm{width:100%}.plv-zm .btn{flex:1}
 .plv-wrap{border-radius:16px}
}
/* ===== Insignias del banner (slogan, SUNARP, Título independizado) más pequeñas en celulares */
@media(max-width:900px){
 .bnr-top{gap:6px}
 .bnr-kick{font-size:11px;padding:4px 10px 4px 4px;gap:6px}.bnr-kick i{width:20px;height:20px}.bnr-kick svg{width:11px;height:11px}
 .bnr-sun{height:30px;padding:3px 9px;gap:5px;border-radius:9px;box-shadow:0 4px 12px rgba(0,0,0,.2)}.bnr-sun img{height:22px}.bnr-sun small{font-size:8.5px}
 .bnr-tit i{width:20px;height:20px;border-radius:6px}.bnr-tit i svg{width:12px;height:12px}.bnr-tit b{font-size:11px}
}
@media(max-width:600px){
 .bnr-top{gap:5px}
 .bnr-kick{font-size:10px;padding:3px 8px 3px 3px;gap:5px}.bnr-kick i{width:17px;height:17px}.bnr-kick svg{width:10px;height:10px}
 .bnr-sun{height:25px;padding:2px 7px;gap:4px;border-radius:8px}.bnr-sun img{height:18px}.bnr-sun small{font-size:7.5px;letter-spacing:.04em}
 .bnr-tit i{width:16px;height:16px;border-radius:5px}.bnr-tit i svg{width:10px;height:10px}.bnr-tit b{font-size:9.5px}.bnr-tit>span{line-height:1}
}
@media(max-width:400px){
 .bnr-kick{font-size:9.5px;padding:2px 7px 2px 2px}.bnr-kick i{width:15px;height:15px}.bnr-kick svg{width:9px;height:9px}
 .bnr-sun{height:22px;padding:2px 6px;gap:3px;border-radius:7px}.bnr-sun img{height:16px}.bnr-sun small{font-size:7px}
 .bnr-tit i{width:14px;height:14px;border-radius:4px}.bnr-tit i svg{width:9px;height:9px}.bnr-tit b{font-size:9px}
}
/* Etiqueta «Precio negociable» en la vista pública: discreta y pequeña */
.pc .price .neg{gap:4px;margin-top:5px;padding:2px 8px;font-size:10.5px;font-weight:700;letter-spacing:.01em}.pc .price .neg svg{width:11px;height:11px}
.pd-price em.pd-neg{gap:4px;margin-top:6px;padding:2px 9px;font-size:11px;font-weight:700}.pd-price em.pd-neg svg{width:11px;height:11px}
/* ===== Ficha pública de proyecto y lote: estilo «banda de color + tarjeta de contacto» con los colores configurados */
.md-pub .pd-shade{height:45%;background:linear-gradient(180deg,transparent,rgba(5,10,20,.35))}
.md-pub .pd-cap{left:0;right:auto;bottom:0;max-width:min(620px,72%);padding:20px 34px 22px 32px;background:var(--accent);color:var(--pub-at,#1b1305);border-radius:0 30px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.18)}
.md-pub .pd-cap h2{color:var(--pub-at,#1b1305);text-shadow:none;font-size:clamp(28px,3.6vw,44px)}
.md-pub .pd-cap small{opacity:.75;font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:12px}
.md-pub .pd-cap p{opacity:.88;font-weight:600}.md-pub .pd-cap p svg{color:var(--primary)}
.md-pub .pd-cap .pd-tags span{background:rgba(255,255,255,.55);border:0;color:var(--pub-at,#1b1305);-webkit-backdrop-filter:none;backdrop-filter:none}
.md-pub .pd-cap .pd-tags span.star{background:var(--primary);color:#fff}
.md-pub .pd-cap .pd-tags span.ok{background:#16a34a;color:#fff}
.md-pub .pd-st i{background:var(--accent);color:var(--pub-at,#1b1305);box-shadow:none;border-radius:50%}
.md-pub .pd-sec h4 svg{color:var(--accent)}
.md-pub .pd-card{background:var(--primary);color:#fff;border:0;border-radius:28px;box-shadow:0 24px 50px -16px rgba(var(--prgb,15,42,67),.6)}
.md-pub .pd-card:not(.sold) .pd-price{background:transparent;padding:26px 26px 14px;text-align:center}
.md-pub .pd-card:not(.sold) .pd-price::after{display:none}
.md-pub .pd-card:not(.sold) .pd-price small{opacity:.85}
.md-pub .pd-card:not(.sold) .pd-price>b{font-size:42px;color:#fff}
.md-pub .pd-card:not(.sold) .pd-price .pd-m2{display:inline-block;margin-top:6px}
.md-pub .pd-card:not(.sold) .pd-price>span{opacity:.8}
.md-pub .pd-cta{padding:8px 24px 18px}
.md-pub .pd-cta .btn{border-radius:99px}
.md-pub .pd-cta .pd-sub .btn,.md-pub .pd-cta .pd-sub .btn-wa{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25)}
.md-pub .pd-adv{border-top:1px solid rgba(255,255,255,.15)}
.md-pub .pd-adv b{color:#fff}.md-pub .pd-adv small{color:rgba(255,255,255,.7)}.md-pub .pd-adv .av::after{border-color:var(--primary)}
.md-pub .pd-trust:not(.pd-trow){background:rgba(255,255,255,.06);border-top:1px solid rgba(255,255,255,.15)}
.md-pub .pd-form{border-top:1px solid rgba(255,255,255,.15);padding:20px 24px 24px}
.md-pub .pd-form summary{color:#fff;font-size:19px;font-weight:900;justify-content:center;text-align:center}
.md-pub .pd-form summary::after{background:rgba(255,255,255,.15);color:#fff}
.md-pub .pd-form form{gap:12px;margin-top:16px}
.md-pub .pd-form .inp{background:#fff;color:#1f2347;border:0;border-radius:16px;min-height:50px;padding:12px 18px}
.md-pub .pd-form .inp::placeholder{color:#94a3b8}
.md-pub .pd-form .btn{min-height:50px;border-radius:99px;font-weight:800}
.md-pub .pd-form .err{color:#fecaca}
.md-pub .pd-form .ok{background:rgba(255,255,255,.14);color:#fff}
@media(max-width:960px){.md-pub .pd-cap{left:0;right:0;bottom:0;max-width:none;border-radius:0;padding:16px 20px}}
@media(max-width:560px){.md-pub .pd-cap h2{font-size:26px}.md-pub .pd-card:not(.sold) .pd-price>b{font-size:34px}}
/* ===== Ficha pública: la franja de color va DEBAJO de la foto (la imagen se ve completa, sin taparse) */
.md-pub .pd-hero:has(>.pd-cap){--phh:min(54vh,480px);height:auto;display:flex;flex-direction:column}
.md-pub .pd-hero:has(>.pd-cap)::before{content:"";display:block;height:var(--phh);flex-shrink:0}
.md-pub .pd-hero:has(>.pd-cap)>.pd-s{bottom:auto;height:var(--phh)}
.md-pub .pd-hero:has(>.pd-cap)>.pd-shade{display:none}
.md-pub .pd-hero:has(>.pd-cap)>.pd-nav{top:calc(var(--phh) / 2)}
.md-pub .pd-hero:has(>.pd-cap) .lp-tag.lp-hero{bottom:auto;top:calc(var(--phh) - 52px)}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap{position:relative;left:auto;right:auto;bottom:auto;max-width:none;width:100%;border-radius:0;box-shadow:none;padding:22px 32px 24px;cursor:default}
.md-pub .pd-hero.none:has(>.pd-cap){--phh:min(26vh,200px)}
.md-pub .pd-hero.none:has(>.pd-cap)>svg{position:absolute;left:50%;top:calc(var(--phh) / 2);margin:0;transform:translate(-50%,-50%)}
@media(max-width:960px){.md-pub .pd-hero:has(>.pd-cap){--phh:min(42vh,340px)}.md-pub .pd-hero:has(>.pd-cap)>.pd-cap{padding:16px 20px 18px}}
/* ===== Ficha pública: franja de título compacta y foto más grande (se ve completa, sin recortes) */
.md-pub .pd-hero:has(>.pd-cap){--phh:min(64vh,580px)}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;padding:12px 28px 13px}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap small{display:none}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap h2{font-size:22px;line-height:1.2;letter-spacing:-.01em;order:1}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap p{margin:0;font-size:13px;order:2}.md-pub .pd-hero:has(>.pd-cap)>.pd-cap p svg{width:14px;height:14px}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap .pd-tags{margin:0;order:3;margin-left:auto}
.md-pub .pd-hero:has(>.pd-cap)>.pd-cap .pd-tags span{font-size:11px;padding:4px 10px}
@media(max-width:960px){.md-pub .pd-hero:has(>.pd-cap){--phh:min(46vh,380px)}.md-pub .pd-hero:has(>.pd-cap)>.pd-cap{padding:10px 16px 11px}.md-pub .pd-hero:has(>.pd-cap)>.pd-cap h2{font-size:18px}.md-pub .pd-hero:has(>.pd-cap)>.pd-cap .pd-tags{margin-left:0}}
/* ===== Celular: la ficha pública (proyecto/lote) se puede deslizar con el dedo */
@media(max-width:900px){.md.md-pub{overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}}
/* ===== Navegación pública institucional: barra superior de contacto + encabezado blanco a todo el ancho */
body.pub{overflow-x:clip} /* «clip» recorta igual que «hidden» pero deja funcionar el encabezado fijo (sticky) */
.pub-top{background:var(--primary);color:rgba(255,255,255,.88);font-size:12.5px;font-weight:600}
.pt-in{max-width:1240px;margin:0 auto;padding:8px 20px;padding-top:calc(8px + env(safe-area-inset-top));display:flex;align-items:center;justify-content:space-between;gap:16px}
.pt-l,.pt-r{display:flex;align-items:center;gap:18px;min-width:0}
.pt-l span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pub-top a{display:inline-flex;align-items:center;gap:6px;color:rgba(255,255,255,.88);text-decoration:none;white-space:nowrap;transition:color .15s}
.pub-top a:hover{color:var(--accent)}
.pub-top svg{width:14px;height:14px;flex-shrink:0}
.pt-soc{display:inline-flex;gap:4px;padding-left:14px;border-left:1px solid rgba(255,255,255,.2)}
.pt-soc a{width:26px;height:26px;border-radius:50%;justify-content:center;background:rgba(255,255,255,.1)}.pt-soc a:hover{background:var(--accent);color:var(--pub-at,#1b1305)}
.pub-h,[data-theme=dark] .pub-h{top:0;background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid var(--border);box-shadow:0 6px 20px -12px rgba(15,23,42,.25)}
.pub-h .pub-in{padding-top:14px;padding-bottom:14px}
.pnav{gap:2px;margin-left:24px}
.pnav button{position:relative;background:none;border-radius:0;padding:10px 14px;font-size:14.5px;font-weight:700;color:var(--text);transition:color .15s}
.pnav button::after{content:"";position:absolute;left:14px;right:14px;bottom:2px;height:3px;border-radius:3px;background:var(--accent);transform:scaleX(0);transition:transform .2s}
.pnav button:hover,.pnav button.on{background:none;color:var(--primary)}
.pnav button:hover::after,.pnav button.on::after{transform:scaleX(1)}
[data-theme=dark] .pnav button:hover,[data-theme=dark] .pnav button.on{color:var(--accent)}
.pub-h .ph-btn{border-radius:99px;min-height:46px;padding:0 24px;font-weight:800;font-size:14px}
.pub-h [data-act=theme]{border-radius:50%}
#pfeat,#pcat,#pplan,#pcal,#pcontact,#phow{scroll-margin-top:84px}
@media(max-width:1100px){.pnav{margin-left:12px}.pnav button{padding:8px 9px;font-size:13px}.pnav button::after{left:9px;right:9px}.pt-l{display:none}.pt-in{justify-content:flex-end}}
@media(max-width:900px){.pub-top{display:none}.pub-h .pub-in{padding-top:calc(10px + env(safe-area-inset-top));padding-bottom:10px}.pub-h .ph-btn{padding:0 14px;min-height:40px}}
@media(max-width:560px){.pub-h .ph-btn,.pub-h [data-act=theme],.pub-h .pmb{width:40px;height:40px;min-height:40px;padding:0;border-radius:50%}}
/* ===== Pie de página institucional + textos legales */
.pubf{padding:46px 20px 26px}
.pf-grid{grid-template-columns:1.4fr 1fr 1.2fr 1.2fr;gap:34px;margin-bottom:28px}.pf-grid.n3{grid-template-columns:1.4fr 1fr 1.2fr}
.pf-c b{font-size:15px;margin-bottom:12px;color:#fff;position:relative;padding-bottom:10px}
.pf-c b::after{content:"";position:absolute;left:0;bottom:0;width:30px;height:3px;border-radius:3px;background:var(--accent)}
.pf-brand .pf-logo{display:flex;align-items:center;gap:10px;margin-bottom:12px}.pf-brand .pf-logo .tx b{font-size:17px;padding:0;margin:0}.pf-brand .pf-logo .tx b::after{display:none}.pf-brand .pf-logo .tx small{color:rgba(255,255,255,.7)}
.pf-brand .pf-logo img,.pf-brand .pf-logo .lgm{width:44px;height:44px;border-radius:12px;background:#fff}
.pf-pie{margin-top:6px;max-width:340px}
.pf-soc{display:flex;gap:8px;margin-top:16px}.pf-soc a{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);color:#fff;opacity:1;transition:background .15s}.pf-soc a:hover{background:var(--accent);color:var(--pub-at,#1b1305);text-decoration:none}.pf-soc svg{width:16px;height:16px}
.pf-l{gap:9px}.pf-l a,.pf-ct span{display:inline-flex;align-items:center;gap:8px;width:max-content;max-width:100%}.pf-l a:hover{color:var(--accent);text-decoration:none}.pf-l svg{width:15px;height:15px;flex-shrink:0;opacity:.85}
.pf-libro{margin-top:4px;padding:7px 12px;border:1px solid rgba(255,255,255,.25);border-radius:10px}
.pf-cp{display:flex;justify-content:space-between;align-items:center;gap:10px 20px;flex-wrap:wrap;padding-top:18px}
.pf-cpl{display:flex;gap:18px}.pf-cpl a{color:inherit;text-decoration:none}.pf-cpl a:hover{color:var(--accent)}
label.lg-chk{align-items:flex-start;line-height:1.45}label.lg-chk input{margin-top:3px;flex-shrink:0}.lg-chk a{color:var(--primary);font-weight:700;text-decoration:underline}
[data-theme=dark] .lg-chk a{color:var(--accent)}
.lg-doc{font-size:14px;line-height:1.65;color:var(--text);max-height:60vh;overflow:auto;padding-right:4px}.lg-doc h4{margin:16px 0 4px;font-size:14.5px}.lg-doc p{margin:0 0 8px}.lg-doc a{color:var(--primary);font-weight:700}
@media(max-width:900px){.pf-grid,.pf-grid.n3{grid-template-columns:1fr 1fr;gap:26px}.pf-brand{grid-column:1/-1}}
@media(max-width:560px){.pf-grid,.pf-grid.n3{grid-template-columns:1fr}.pf-cp{flex-direction:column;align-items:flex-start}.lg-doc{max-height:none}}
/* ===== Precio del proyecto (tarjeta del catálogo): más llamativo ===== */
.pc .price.pz{position:relative;margin:4px 0 2px;padding:14px 16px 15px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--accent,#f5a524) 15%,var(--card)),color-mix(in srgb,var(--accent,#f5a524) 4%,var(--card)));border:1.5px dashed color-mix(in srgb,var(--accent,#f5a524) 60%,transparent);overflow:hidden}
.pc .price.pz::after{content:"";position:absolute;right:-26px;top:-26px;width:90px;height:90px;border-radius:50%;background:color-mix(in srgb,var(--accent,#f5a524) 18%,transparent);pointer-events:none}
.pz-h{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;position:relative;z-index:1}
.pc .price.pz small{display:inline;font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.09em;color:var(--muted)}
.pz-hot{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,#16a34a 14%,var(--card));color:#15803d;font-size:11.5px;font-weight:800;letter-spacing:0;white-space:nowrap}.pz-hot svg{width:13px;height:13px}
.pz-hot.hot{background:#fee4e2;color:#b42318;animation:pzp 1.8s ease-in-out infinite}
[data-theme=dark] .pz-hot{color:#4ade80}[data-theme=dark] .pz-hot.hot{background:rgba(239,68,68,.18);color:#fca5a5}
@keyframes pzp{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.pz-amt{position:relative;z-index:1;font-size:1.32em;font-weight:900;letter-spacing:-.03em;line-height:1.1;margin-top:4px;color:var(--primary)}
[data-theme=dark] .pz-amt{color:var(--text)}
.pc .price.pz .pm2{position:relative;z-index:1;margin-top:10px;background:var(--accent,#f5a524);color:#1b1305;font-weight:700;box-shadow:0 6px 14px -6px color-mix(in srgb,var(--accent,#f5a524) 80%,transparent)}
.pc .price.pz .pm2 b,.pc .price.pz .pm2 svg{color:#1b1305}
/* ===== Aviso / anuncio en la barra superior ===== */
.pub-top.has-av{background:linear-gradient(90deg,var(--primary),var(--primary2,var(--primary)))}
.pub-top.has-av .pt-l{display:flex!important;flex:1;min-width:0}
.pt-av{display:flex;align-items:center;gap:10px;min-width:0;flex:1;color:#fff}
.av-ic{width:26px;height:26px;border-radius:9px;background:var(--accent,#f5a524);color:#1b1305;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;animation:avp 2.4s ease-in-out infinite}
.av-ic svg{width:15px!important;height:15px!important}
@keyframes avp{0%,100%{transform:rotate(0)}10%{transform:rotate(-14deg)}20%{transform:rotate(12deg)}30%{transform:rotate(-8deg)}40%{transform:rotate(0)}}
.av-t{font-weight:700;font-size:13.5px;line-height:1.35;min-width:0;white-space:normal}
.pub-top a.av-b,.av-app a.av-b{background:var(--accent,#f5a524);color:#1b1305!important;padding:4px 13px;border-radius:99px;font-weight:800;font-size:12.5px;white-space:nowrap;flex-shrink:0;text-decoration:none}
.pub-top a.av-b:hover{filter:brightness(1.08);color:#1b1305!important}
.av-x{background:none;border:0;color:inherit;opacity:.65;cursor:pointer;font-size:15px;padding:2px 4px;flex-shrink:0}.av-x:hover{opacity:1}
.av-app{display:flex;align-items:center;gap:10px;padding:10px 24px;background:var(--grad,var(--primary));color:#fff}
.av-app .av-t{font-size:14px}
.av-prev{border-radius:12px;overflow:hidden;margin-top:6px;display:block!important}.av-prev .pt-in{padding:10px 14px}
/* En todos los dispositivos el mensaje se desplaza en una sola línea (marquesina); al pasar el mouse o tocarlo se detiene para leerlo */
.pub-top.has-av .av-t,.av-app .av-t{overflow:hidden;white-space:nowrap;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
.pub-top.has-av .av-t span,.av-app .av-t span{display:inline-block;padding-left:100%;animation:avm var(--d,14s) linear infinite;will-change:transform}
.pub-top.has-av .av-t:hover span,.pub-top.has-av .av-t:active span,.av-app .av-t:hover span,.av-app .av-t:active span{animation-play-state:paused}
@keyframes avm{from{transform:translateX(0)}to{transform:translateX(-100%)}}
@media(prefers-reduced-motion:reduce){.pub-top.has-av .av-t,.av-app .av-t{white-space:normal!important;-webkit-mask-image:none!important;mask-image:none!important}.pub-top.has-av .av-t span,.av-app .av-t span{animation:none!important;padding-left:0!important}}
@media(max-width:900px){.pub-top.has-av{display:block!important}.pub-top.has-av .pt-r{display:none}.pub-top.has-av .pt-in{padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top))}.av-t{font-size:12.5px}.av-app{padding:9px 14px}}
/* ===== Dashboard simple ===== */
.db-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:4px 0 14px}.db-head h3{font-size:24px;font-weight:800;margin:0}.db-head p{margin:2px 0 0}
.db-sum{font-size:16px;line-height:1.6;margin-bottom:16px;border-left:5px solid var(--primary)}
.db-big{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:16px}
.db-k{background:var(--card);border:1px solid var(--border);border-radius:var(--r);box-shadow:var(--shadow);padding:20px}
.db-k .db-l{color:var(--muted);font-size:14px;font-weight:600;margin-top:10px}.db-k .db-v{font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1.15;margin-top:2px}.db-k .db-s{color:var(--muted);font-size:13px;margin-top:6px}
.db-v small{font-size:.5em;font-weight:700;color:var(--muted)}
.db-k.ok .db-v{color:#16a34a}
.db-ic{width:40px;height:40px;border-radius:13px;display:inline-flex;align-items:center;justify-content:center;background:#efecff;color:#6c5ce7;flex-shrink:0}.db-ic svg{width:21px;height:21px}
.db-k.ok .db-ic{background:#e2f8f1;color:#12a57a}
.db-row{display:grid;grid-template-columns:3fr 2fr;gap:16px;margin-bottom:16px}
.db-p{font-size:16px;margin:4px 0 12px}
.db-bar{display:flex;height:26px;border-radius:99px;overflow:hidden;background:var(--soft)}.db-bar i{display:block;height:100%}
.db-lg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px;font-size:14px}.db-lg span{display:inline-flex;align-items:center;gap:6px}.db-lg i{width:12px;height:12px;border-radius:4px;display:inline-block}
.db-owe .db-v{font-size:30px;font-weight:800;margin:4px 0}
.db-mini{display:flex;justify-content:space-between;gap:10px;border-top:1px dashed var(--border);padding-top:10px;margin-top:10px;font-size:14px}
.db-todo{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--border)}.db-todo:first-of-type{border-top:0}.db-todo>div{flex:1}
.db-ok{color:#16a34a;font-weight:700;font-size:15px}
.db-sel{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border);flex-wrap:wrap}.db-sel:first-of-type{border-top:0}.db-sel b{flex:1}.db-pos{width:28px;text-align:center;font-size:18px}
@media(max-width:900px){.db-big,.db-row{grid-template-columns:1fr}.db-k .db-v{font-size:28px}}
/* ===== Ubicación estratégica: dos fotos con texto (Huaral y Megapuerto de Chancay) */
.ubic{position:relative;z-index:3;max-width:1240px;margin:26px auto 0;padding:0 20px}
.ubic-in{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.ubic-c{position:relative;min-height:300px;border-radius:24px;overflow:hidden;background:#0b1220 center/cover no-repeat;box-shadow:0 18px 44px -14px rgba(9,27,45,.35);display:flex;align-items:flex-end;transition:transform .3s}
.ubic-c::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(5,12,24,.55) 60%,rgba(5,12,24,.9))}
.ubic-c:hover{transform:translateY(-3px)}
.ubic-tx{position:relative;z-index:1;padding:24px 26px;color:#fff;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.ubic-tag{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;background:var(--accent);color:var(--pub-at,#1b1305);font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em}.ubic-tag svg{width:14px;height:14px}
.ubic-tx b{font-size:clamp(20px,2.2vw,26px);font-weight:900;line-height:1.15;letter-spacing:-.01em;text-shadow:0 2px 12px rgba(0,0,0,.35)}
.ubic-tx small{font-size:14px;opacity:.9;max-width:440px;line-height:1.5}
@media(max-width:760px){.ubic{padding:0 14px;margin-top:18px}.ubic-in{grid-template-columns:1fr;gap:14px}.ubic-c{min-height:220px;border-radius:20px}.ubic-tx{padding:18px 20px}}
/* ===== Menos espacio vacío antes del bloque «¿Listo para separar tu lote?» */
body.pub #pplan:empty{margin:0}
body.pub #pcal{margin-bottom:0}
body.pub .wrap:has(#pcal){padding-bottom:20px}
body.pub .cta{margin:12px auto 32px}
body.pub .cta-in{padding:38px 26px}
@media(max-width:900px){body.pub .wrap:has(#pcal){padding-bottom:14px}body.pub .cta{margin:8px auto 24px}body.pub .cta-in{padding:28px 18px}}
/* ===== Pantalla «Visitas web» */
.vis-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-top:14px}
.vis-l{display:grid;gap:10px}
.vis-r{display:grid;grid-template-columns:28px minmax(90px,170px) 1fr 52px 44px;align-items:center;gap:10px;font-size:13.5px}
.vis-f{font-size:20px;line-height:1}.vis-n{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vis-b{height:10px;border-radius:99px;background:var(--soft);overflow:hidden}.vis-b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--primary2))}
.vis-r .small,.vis-r>b{text-align:right}
.vis-ch{display:flex;align-items:flex-end;gap:6px;height:200px;padding-top:18px}
.vis-c{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;min-width:0}
.vis-c i{display:block;width:100%;max-width:28px;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,var(--primary2),var(--primary))}
.vis-c span{font-size:11px;font-weight:800;color:var(--text)}.vis-c small{font-size:10.5px;color:var(--muted)}
@media(max-width:900px){.vis-g{grid-template-columns:1fr}.vis-r{grid-template-columns:24px minmax(70px,120px) 1fr 44px 38px;gap:8px}}
/* ===== Constancia de visita */
.vp-card{border:1px solid var(--border);border-radius:18px;overflow:hidden;background:var(--card);color:var(--text)}
.vp-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:var(--primary);color:#fff;flex-wrap:wrap}
.vp-brand{display:flex;align-items:center;gap:10px}.vp-brand .tx{display:flex;flex-direction:column;line-height:1.2}.vp-brand .tx b{color:#fff;font-size:15px}.vp-brand .tx small{color:rgba(255,255,255,.75)}.vp-brand img,.vp-brand .lgm{width:40px;height:40px;border-radius:10px;background:#fff}
.vp-tt{text-align:right}.vp-tt small{display:block;font-size:11px;opacity:.8;text-transform:uppercase;letter-spacing:.06em}.vp-tt b{font-size:15px}
.vp-st{display:flex;align-items:center;justify-content:center;gap:8px;margin:16px auto 6px;width:max-content;padding:7px 16px;border-radius:99px;background:#fef3c7;color:#b45309;font-weight:900;font-size:13px;letter-spacing:.04em}.vp-st svg{width:15px;height:15px}
.vp-tb{width:calc(100% - 36px);margin:8px 18px;border-collapse:collapse;font-size:14px}.vp-tb td{padding:9px 4px;border-bottom:1px dashed var(--border)}.vp-tb td:first-child{color:var(--muted);width:36%}.vp-tb td:last-child{font-weight:800}
.vp-nt{display:flex;gap:10px;margin:12px 18px;padding:12px 14px;border-radius:14px;background:var(--soft);font-size:13px;line-height:1.5}.vp-nt svg{width:18px;height:18px;flex-shrink:0;color:var(--primary);margin-top:1px}
.vp-ft{margin:0;padding:10px 18px 14px;font-size:12px;color:var(--muted);text-align:center}
.bkw-done .vp-btn,.lead-ok .vp-btn{margin-top:8px}
@media print{body.vp-print *{visibility:hidden!important}body.vp-print .vp-card,body.vp-print .vp-card *{visibility:visible!important}body.vp-print .vp-card{position:fixed;left:0;top:0;width:100%;border:1px solid #ccc;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style>
</head>
<body>
<div id="bar"></div>
<div id="app"></div>
<div id="toasts"></div>
<script>
'use strict';
/* ====================================================================== núcleo */
var S = { token: '', user: null, theme: 'light', route: 'dashboard', cfg: { empresa: 'Inmobiliaria', logo: '', pie: '' }, charts: [], sid: Math.random().toString(36).slice(2) + Date.now().toString(36), banks: null, mustChange: false };
var ACT = {};
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uuid() { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }); }
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
function num(v) { var n = parseFloat(String(v === undefined || v === null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; }
function moneyR(n, c) { return (c === 'USD' ? 'US$ ' : 'S/ ') + fmtN(Math.round(Number(n) || 0), 0); }
function fmtN(n, d) { return Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: d === undefined ? 2 : d, maximumFractionDigits: d === undefined ? 2 : d }); }
function money(n, c) { return (c === 'USD' ? 'US$ ' : 'S/ ') + fmtN(n); }
function fmtDate(s) { if (!s) return ''; s = String(s).replace('T', ' '); if (/ 00:00(:00)?$/.test(s)) return s.slice(0, 10); return s.slice(0, 16); }
function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
var BADGE = { DISPONIBLE: 'ok', SEPARADO: 'warn', VENDIDO: 'info', BLOQUEADO: 'danger', APROBADO: 'ok', 'PENDIENTE DE VALIDACIÓN': 'warn', RECHAZADO: 'danger', OBSERVADO: 'warn', 'DUPLICADO POTENCIAL': 'danger', ACTIVO: 'ok', INACTIVO: 'muted', CONFIRMADA: 'ok', PENDIENTE: 'warn', VENCIDA: 'muted', ANULADA: 'danger', CONVERTIDA: 'info', ACTIVA: 'ok', PAGADA: 'info', HABILITADA: 'ok', AUTORIZADA: 'warn', ENVIADO: 'ok', ERROR: 'danger', EJECUTADA: 'ok', EXPIRADA: 'muted', ADMIN: 'info', VENDEDOR: 'muted', OK: 'ok', SI: 'ok', NO: 'muted' };
function badge(s) { return '<span class="badge b-' + (BADGE[s] || 'muted') + '">' + esc(s) + '</span>'; }
function busy(d) { S._b = (S._b || 0) + d; var b = $('#bar'); if (b) { b.style.width = S._b > 0 ? '70%' : '100%'; if (S._b <= 0) setTimeout(function () { if (!S._b) b.style.width = '0'; }, 250); } }
function toast(msg, type) { var t = document.createElement('div'); t.className = 'toast ' + (type || ''); t.textContent = msg; $('#toasts').appendChild(t); setTimeout(function () { t.remove(); }, type === 'err' ? (String(msg).length > 120 ? 14000 : 6500) : 3500); }
/* Conexión con el servidor:
   - Dentro de Google Apps Script: google.script.run (como siempre).
   - Publicado en Vercel u otro hosting: fetch() a la URL /exec de Apps Script (window.APP_API_URL), mismo formato de respuesta. */
function apiUrl() { var m = document.querySelector('meta[name="api-url"]'); return window.APP_API_URL || (m && m.content) || ''; }
function apiRaw(action, payload, quiet) {
  return new Promise(function (res, rej) {
    function done(r) {
      if (!quiet) busy(-1);
      if (r && r.ok) res(r.data);
      else { var m = (r && r.error) || 'Error desconocido'; if (/Sesión (expirada|no válida)/.test(m) && S.user) { logoutLocal(); toast(m, 'err'); } rej(new Error(m)); }
    }
    function bad(e) { if (!quiet) busy(-1); rej(new Error((e && e.message) || String(e))); }
    if (window.google && google.script && google.script.run) {
      if (!quiet) busy(1);
      google.script.run.withSuccessHandler(done).withFailureHandler(bad).api(S.token, action, payload || {});
      return;
    }
    var url = apiUrl();
    if (!url) { rej(new Error('Falta configurar la dirección del servidor (API_URL de Apps Script).')); return; }
    if (!quiet) busy(1);
    fetch(url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: S.token || '', action: action, payload: payload || {} }) })
      .then(function (r) { if (!r.ok) throw new Error('El servidor respondió con error ' + r.status + '. Intente de nuevo.'); return r.text(); })
      .then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { throw new Error('El servidor no respondió correctamente. Verifique que Apps Script esté implementado con acceso «Cualquier usuario».'); } done(j); })
      .catch(function (e) {
        if (!/Failed to fetch|NetworkError|Load failed/i.test(String(e && e.message))) { bad(e); return; }
        if (!navigator.onLine) { bad(new Error('No hay conexión a internet. Revise su conexión e intente de nuevo.')); return; }
        apiDiagnose(url).then(function (m) { bad(new Error(m)); });
      });
  });
}
/* Si la conexión con Apps Script falla, averigua la causa para mostrar un mensaje útil (una vez por carga de página) */
var _apiDiag = null;
function apiDiagnose(url) {
  if (_apiDiag) return _apiDiag;
  _apiDiag = fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'page=ping', { redirect: 'follow' })
    .then(function (r) { return r.text(); })
    .then(function (t) {
      if (String(t).trim() === 'ok') return 'El servidor de Apps Script responde, pero su versión publicada aún no tiene la conexión para esta página. En Apps Script pegue el Code.gs actualizado y vaya a Implementar → Gestionar implementaciones → Editar → Versión: «Nueva versión» → Implementar.';
      return 'Apps Script respondió algo inesperado. Verifique que API_URL sea la URL que termina en /exec.';
    })
    .catch(function () { return 'No se pudo acceder al servidor de Apps Script. Verifique: 1) en Implementar → Gestionar implementaciones, «Quién tiene acceso» debe ser «Cualquier usuario»; 2) en Vercel, API_URL debe ser la URL que termina en /exec de esa implementación.'; });
  return _apiDiag;
}
/* Caché de cliente (solo lecturas livianas) + deduplicación de llamadas simultáneas; se vacía al modificar datos */
var APIC = { data: {}, inflight: {} };
var APIC_TTL = { projectsLite: 60000, sellersLite: 60000, banksList: 120000, clientsLite: 45000, operationsLite: 30000, dashboard: 20000, publicCatalog: 60000, publicPlan: 30000, plansList: 30000, publicCalendar: 30000 };
var APIC_MUT = /(Save|Create|Delete|Purge|Confirm|Cancel|Toggle|Upload|Remove|Review|SetState|Assign|Pay$|Submit|ResetPassword|SendNow|Note|Reject|Scan|Inquiry|changePassword|^login$|^logout$)/;
function api(action, payload, quiet) {
  var ttl = APIC_TTL[action];
  if (!ttl) { if (APIC_MUT.test(action)) { APIC.data = {}; APIC.inflight = {}; } return apiRaw(action, payload, quiet); }
  var key = (S.token || '') + '|' + action + '|' + JSON.stringify(payload || {}), hit = APIC.data[key];
  if (hit && Date.now() - hit.t < ttl) return Promise.resolve(JSON.parse(hit.v));
  if (APIC.inflight[key]) return APIC.inflight[key].then(function (d) { return JSON.parse(JSON.stringify(d === undefined ? null : d)); });
  var p = apiRaw(action, payload, quiet).then(function (d) {
    delete APIC.inflight[key];
    try { APIC.data[key] = { t: Date.now(), v: JSON.stringify(d === undefined ? null : d) }; } catch (e) {}
    return d;
  }, function (e) { delete APIC.inflight[key]; throw e; });
  APIC.inflight[key] = p;
  return p;
}
function prefetchApp() {
  var calls = [['dashboard', {}], ['projectsLite', {}], ['banksList', {}]];
  if (S.user && S.user.ROL === 'ADMIN') calls.push(['sellersLite', {}]);
  calls.forEach(function (c, i) { setTimeout(function () { api(c[0], c[1], true).catch(function () {}); }, 250 + i * 150); });
}
/* ===== Sistema de iconos SVG (reemplaza los emojis en todo el sistema) ===== */
var ICONS = {
  maximize: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
  building: '<path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16"/><path d="M14 10h5a1 1 0 0 1 1 1v10"/><path d="M2 21h20M8 8h2M8 12h2M8 16h2"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17.5 14c2.5 0 4 1.7 4 4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>',
  dollar: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-1-1.5-1.5-2.8-1.5-1.6 0-2.8.8-2.8 2 0 3 5.8 1.5 5.8 4.5 0 1.2-1.2 2-2.9 2-1.4 0-2.5-.6-3-1.7M12 6v1.7M12 16.3V18"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  'file-check': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 15 2 2 4-4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 9"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.7 7L4 20.5 5.4 16A8 8 0 1 1 21 12z"/>',
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v5M12 18h.01"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4M5 20h14"/>',
  'arrow-right': '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  'arrow-left': '<path d="M19 12H5m5-5-5 5 5 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  trending: '<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  scale: '<path d="M12 4v16M6 20h12M4 8h16"/><path d="m4 8-2 6a3 3 0 0 0 6 0zM20 8l-2 6a3 3 0 0 0 6 0z"/>',
  swap: '<path d="M4 8h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  area: '<path d="M4 4h16v16H4z"/><path d="M4 9h4M4 14h3M9 4v4M14 4v3"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
  facebook: '<path d="M14 21v-7h2.6l.4-3H14V9.2c0-.9.3-1.5 1.6-1.5H17V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.9V11H8.5v3H11v7"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.1 4.3 5 4.6"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2"/>'
};
function ico(name) { var p = ICONS[name]; return p ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>' : ''; }
var EMO = { '📄': 'file', '📷': 'camera', '📸': 'camera', '👤': 'user', '💬': 'chat', '📐': 'map', '🗺': 'map', '🏞': 'map', '🧾': 'receipt', '📈': 'activity', '🌐': 'globe', '🔒': 'lock', '🔓': 'unlock', '📍': 'pin', '❓': 'help', '📊': 'dashboard', '👁': 'eye', '⚠': 'alert', '✅': 'check-circle', '🏢': 'building', '🏗': 'building', '🏡': 'home', '🌓': 'moon', '🧑‍💼': 'briefcase', '🧑': 'briefcase', '💼': 'briefcase', '🔖': 'bookmark', '💰': 'dollar', '💵': 'percent', '🖼': 'image', '⚙': 'settings', '☰': 'menu', '🔑': 'key', '←': 'arrow-left', '→': 'arrow-right', '📺': 'tv', '🎬': 'video', '🎧': 'headphones', '👥': 'users', '📑': 'file-check', '📱': 'phone', '🔔': 'bell', '🧠': 'sparkles', '🛡': 'shield', '📁': 'folder', '🗂': 'folder', '↔': 'swap', '⭐': 'star', '⬇': 'download', '✓': 'check', '🔍': 'search', '✉': 'mail', '📝': 'edit', '✎': 'edit', '💾': 'save', '🔌': 'plug', '📋': 'clipboard', '＋': 'plus', '🗑': 'trash', '📅': 'calendar' };
var EMO_RE = new RegExp('(' + Object.keys(EMO).sort(function (a, b) { return b.length - a.length; }).join('|') + ')\\ufe0f?', 'g');
var EMO_TEST = new RegExp(Object.keys(EMO).join('|'));
var ICO_SKIP = /^(OPTION|TEXTAREA|SCRIPT|STYLE|TITLE|INPUT|SELECT|CANVAS)$/;
function icoText(tn) {
  var p = tn.parentNode; if (!p || ICO_SKIP.test(p.nodeName) || (p.closest && p.closest('[data-noico]'))) return;
  var t = tn.nodeValue; if (!EMO_TEST.test(t)) return;
  var frag = document.createDocumentFragment(), last = 0, m; EMO_RE.lastIndex = 0;
  while ((m = EMO_RE.exec(t))) {
    if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
    var s = document.createElement('span'); s.className = 'ei'; s.innerHTML = ico(EMO[m[1]]); frag.appendChild(s); last = EMO_RE.lastIndex;
  }
  if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
  p.replaceChild(frag, tn);
}
function icoScan(root) {
  if (root.nodeType === 3) { icoText(root); return; }
  if (root.nodeType !== 1 || ICO_SKIP.test(root.nodeName)) return;
  if (!EMO_TEST.test(root.textContent || '')) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
  while ((n = w.nextNode())) list.push(n);
  list.forEach(icoText);
}
var KPI_ICO = [['proyecto', 'building'], ['lote', 'map'], ['disponible', 'check-circle'], ['separa', 'bookmark'], ['vendid', 'tag'], ['bloquea', 'lock'], ['vendedor', 'users'], ['cliente', 'briefcase'], ['venta', 'trending'], ['importe', 'dollar'], ['ingres', 'wallet'], ['pago', 'receipt'], ['comprob', 'file-check'], ['saldo', 'scale'], ['comisi', 'percent'], ['activid', 'activity'], ['liquid', 'file-check'], ['contrato', 'file'], ['token', 'sparkles'], ['conex', 'plug'], ['whatsapp', 'chat'], ['clic', 'chat'], ['usuario', 'users'], ['mensaje', 'chat'], ['interacc', 'chat']];
function kpiDecor(root) {
  if (root.nodeType !== 1) return;
  var list = root.matches && root.matches('.kpi') ? [root] : [];
  if (root.querySelectorAll) list = list.concat([].slice.call(root.querySelectorAll('.kpi')));
  list.forEach(function (k) {
    if (k.classList.contains('kd') || k.querySelector('.sk')) return; k.classList.add('kd');
    var l = k.querySelector('.l'), t = (l ? l.textContent : '').toLowerCase(), name = 'activity';
    for (var i = 0; i < KPI_ICO.length; i++) if (t.indexOf(KPI_ICO[i][0]) >= 0) { name = KPI_ICO[i][1]; break; }
    var s = document.createElement('span'); s.className = 'kico'; s.innerHTML = ico(name); k.insertBefore(s, k.firstChild);
  });
}
(function () {
  var q = [], tm = 0;
  function run() { tm = 0; var b = q; q = []; b.forEach(function (n) { if (n.isConnected) { try { icoScan(n); kpiDecor(n); } catch (e) {} } }); }
  try {
    new MutationObserver(function (ms) { ms.forEach(function (m) { for (var i = 0; i < m.addedNodes.length; i++) q.push(m.addedNodes[i]); }); if (!tm && q.length) tm = requestAnimationFrame(run); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
})();

/* ===== Marca del sistema: logo diseñado, colores y textos configurables ===== */
function logoMark() {
  return '<svg class="lgm" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--primary)"/><stop offset="1" style="stop-color:var(--primary2)"/></linearGradient></defs><rect width="48" height="48" rx="14" fill="url(#lgg)"/><path d="M9.5 25 24 12l14.5 13" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 23.5V36h19V23.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/><rect x="21" y="28" width="6" height="8" rx="1.6" fill="#fff"/><circle cx="37" cy="11.5" r="3.4" fill="#ffc94d"/></svg>';
}
function brandHtml() {
  var c = S.cfg || {};
  return (c.logo ? '<img class="lgimg" src="' + esc(c.logo) + '" alt="">' : logoMark()) + '<span class="tx' + (String(c.empresa || '').length > 16 ? ' long' : '') + '" title="' + esc(c.empresa || '') + '"><b>' + esc(c.empresa || '') + '</b>' + (c.slogan ? '<small>' + esc(c.slogan) + '</small>' : '') + '</span>';
}
function setBrand(b) {
  b = Object.assign({}, b); b.logo = normImgUrl(b.logo); b.fondo = normImgUrl(b.fondo);
  if (b.banner) { b.banner = Object.assign({}, b.banner); b.banner.fondo = normImgUrl(b.banner.fondo); b.banner.fondos = (b.banner.fondos || []).map(normImgUrl).filter(Boolean); b.banner.persona = normImgUrl(b.banner.persona); }
  b.ubic = (b.ubic || []).map(function (x) { x = Object.assign({}, x); x.img = normImgUrl(x.img); return x; });
  S.cfg = Object.assign(S.cfg || {}, { empresa: b.empresa, logo: b.logo, pie: b.pie, slogan: b.slogan, titulo: b.titulo, sub: b.sub, lema: b.lema, desc: b.desc, fondo: b.fondo, blur: b.blur, color: b.color, emp: b.emp || {}, pub: b.pub || {}, cal: b.cal || {}, banner: b.banner || {}, asesores: b.asesores || [], ubic: b.ubic || [], aviso: b.aviso || null });
}
function hexMix(hex, to, t) {
  var n = parseInt(hex.slice(1), 16), r = [n >> 16 & 255, n >> 8 & 255, n & 255];
  return '#' + r.map(function (v) { return ('0' + Math.round(v + (to - v) * t).toString(16)).slice(-2); }).join('');
}
function applyBrand() {
  var c = S.cfg || {}, col = /^#[0-9a-fA-F]{6}$/.test(c.color || '') ? c.color : '#6c5ce7';
  var n = parseInt(col.slice(1), 16), rgb = (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255);
  var p2 = hexMix(col, 255, .28), dp = hexMix(col, 255, .22), dp2 = hexMix(col, 255, .45);
  var st = document.getElementById('brandcss'); if (!st) { st = document.createElement('style'); st.id = 'brandcss'; document.head.appendChild(st); }
  var s1 = hexMix(col, 0, .42), s2 = hexMix(col, 0, .74);
  st.textContent = ':root{--primary:' + col + ';--primary2:' + p2 + ';--prgb:' + rgb + ';--side1:' + s1 + ';--side2:' + s2 + ';--grad:linear-gradient(135deg,' + col + ',' + p2 + ')}[data-theme=dark]{--primary:' + dp + ';--primary2:' + dp2 + ';--grad:linear-gradient(135deg,' + col + ',' + dp + ')}';
  var m = document.querySelector('meta[name=theme-color]'); if (m && S.theme !== 'dark') m.content = col;
  applyPubBrand();
}
/* ===== Colores de la página pública (los define el administrador en Configuración) ===== */
var PUB_DEF = { principal: '#0f2a43', acento: '#f5a524', fondo: '#f6f7f9', libre: '#16a34a', reservado: '#dc2626' };
function lum(hex) { var n = parseInt(hex.slice(1), 16); function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); } return .2126 * f(n >> 16 & 255) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); }
function rgbOf(hex) { var n = parseInt(hex.slice(1), 16); return (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255); }
function pubCols(src) { var p = src || (S.cfg && S.cfg.pub) || {}, o = {}; Object.keys(PUB_DEF).forEach(function (k) { o[k] = /^#[0-9a-fA-F]{6}$/.test(p[k] || '') ? p[k].toLowerCase() : PUB_DEF[k]; }); return o; }
/* Tonos derivados: si el color principal es muy claro se oscurece para que el texto blanco de la portada siga legible */
function pubCalc(c) {
  var P = c.principal, A = c.acento, base = lum(P) > .25 ? hexMix(P, 0, .5) : P;
  return { P: P, A: A, F: c.fondo, base: base, hd: hexMix(base, 0, .4), hm: hexMix(base, 255, .06), p2: hexMix(base, 255, .3), pl: hexMix(P, 255, .6), a1: hexMix(A, 255, .45), a2: hexMix(A, 255, .62), adk: hexMix(A, 0, .45), aSoft: hexMix(A, 255, .86), aBd: hexMix(A, 255, .7), at: lum(A) > .42 ? '#1b1305' : '#ffffff', argb: rgbOf(A), prgb: rgbOf(base) };
}
function applyPubBrand() {
  var c = pubCols(), st = document.getElementById('pubcss');
  if (!st) { st = document.createElement('style'); st.id = 'pubcss'; document.head.appendChild(st); }
  var css = ':root{--cal-free:' + c.libre + ';--cal-res:' + c.reservado + ';--pub-at:#1b1305;--bnr-d:#091b2d;--bnr-m:#12395c;--bnr-a:#1d5a8a;--bnr-rgb:9,27,45;--bnr-acc:#f5a524;--bnr-acc2:#ffd98a}';
  if (c.principal !== PUB_DEF.principal || c.acento !== PUB_DEF.acento || c.fondo !== PUB_DEF.fondo) { // con los valores por defecto se conserva el diseño original
    var k = pubCalc(c), B = 'body.pub', D = '[data-theme=dark] body.pub', G = 'linear-gradient(135deg,' + k.a1 + ',' + k.A + ')', H = 'linear-gradient(135deg,' + k.hd + ',' + k.hm + ')';
    css += B + '{--primary:' + k.base + ';--primary2:' + k.p2 + ';--prgb:' + k.prgb + ';--accent:' + k.A + ';--bg:' + k.F + ';--soft:' + hexMix(k.F, 0, .025) + ';--grad:' + G + ';--pub-at:' + k.at + '}' +
      ':root{--bnr-d:' + k.hd + ';--bnr-m:' + k.hm + ';--bnr-a:' + k.p2 + ';--bnr-rgb:' + rgbOf(k.hd) + ';--bnr-acc:' + k.A + ';--bnr-acc2:' + k.a2 + '}' +
      D + '{--primary:' + k.pl + ';--primary2:' + hexMix(k.P, 255, .4) + '}' +
      B + ' .hero,' + D + ' .hero{background:radial-gradient(900px 420px at 88% 0,rgba(' + k.argb + ',.3),transparent 60%),radial-gradient(700px 420px at 0 100%,rgba(' + rgbOf(k.p2) + ',.38),transparent 60%),' + H + '}' +
      B + ' .cta-in{background:radial-gradient(500px 260px at 100% 0,rgba(' + k.argb + ',.3),transparent 60%),' + H + '}' +
      B + ' .pubf{background:' + k.hd + '}' +
      B + ' .hero h1 em{background:linear-gradient(90deg,' + k.a2 + ',' + k.A + ');-webkit-background-clip:text;background-clip:text;color:transparent}' +
      B + ' .eyebrow{color:' + k.a2 + '}' + B + ' .hero-tr svg{color:' + k.a2 + '}' +
      B + ' .eyebrow.dark{background:' + k.aSoft + ';border-color:' + k.aBd + ';color:' + k.adk + '}' +
      D + ' .eyebrow.dark{background:rgba(' + k.argb + ',.15);border-color:rgba(' + k.argb + ',.3);color:' + k.a2 + '}' +
      B + ' .btn-primary,' + B + ' .btn-primary:hover,' + B + ' .plv-tabs button.on{color:' + k.at + '}' +
      B + ' .btn-primary{box-shadow:0 8px 18px rgba(' + k.argb + ',.32)}' + B + ' .btn-primary:hover{box-shadow:0 10px 24px rgba(' + k.argb + ',.45)}' +
      B + ' label.f input:focus,' + B + ' .inp:focus{box-shadow:0 0 0 4px rgba(' + k.argb + ',.2);border-color:' + k.A + '}' +
      B + ' .tbar .ti,' + B + ' .st .n{background:linear-gradient(135deg,' + k.a2 + ',' + k.A + ');color:' + k.at + '}' + B + ' .st .n{box-shadow:0 8px 18px rgba(' + k.argb + ',.4)}' +
      B + ' .feat .fi{color:' + k.at + '}' + B + ' .faq summary::after{color:' + k.A + '}';
  }
  st.textContent = css;
}
async function refreshBrand() {
  var b = await apiRaw('bootstrap', {}, true); setBrand(b); applyBrand(); document.title = b.empresa;
  var br = document.querySelector('.side .brand'); if (br) br.innerHTML = brandHtml();
}
function resizeImg(file, maxDim, type, q) {
  var url = URL.createObjectURL(file);
  return loadImg(url).then(function (im) {
    var sc = Math.min(1, maxDim / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    return new Promise(function (r) { c.toBlob(r, type, q); });
  }).then(function (b) { URL.revokeObjectURL(url); return b; }, function (e) { URL.revokeObjectURL(url); throw e; });
}
var EMP_KEYS = ['RAZON_SOCIAL', 'RUC_EMPRESA', 'DIRECCION_EMPRESA', 'TELEFONO_EMPRESA', 'CORREO_EMPRESA', 'ANIOS_EXPERIENCIA', 'URL_FACEBOOK', 'URL_INSTAGRAM', 'URL_TIKTOK', 'URL_YOUTUBE', 'URL_LIBRO_RECLAMACIONES'];
var EMP_LBL = { RAZON_SOCIAL: 'Razón social', RUC_EMPRESA: 'RUC (11 dígitos)', DIRECCION_EMPRESA: 'Dirección de la oficina', TELEFONO_EMPRESA: 'Teléfono', CORREO_EMPRESA: 'Correo de contacto', ANIOS_EXPERIENCIA: 'Años de experiencia', URL_FACEBOOK: 'Facebook (enlace)', URL_INSTAGRAM: 'Instagram (enlace)', URL_TIKTOK: 'TikTok (enlace)', URL_YOUTUBE: 'YouTube (enlace)', URL_LIBRO_RECLAMACIONES: 'Libro de Reclamaciones (enlace)' };
var BRAND_KEYS = ['NOMBRE_EMPRESA', 'LOGO_URL', 'SLOGAN_SISTEMA', 'COLOR_PRINCIPAL', 'LOGIN_TITULO', 'LOGIN_SUBTITULO', 'LOGIN_LEMA', 'LOGIN_DESCRIPCION', 'LOGIN_FONDO_URL', 'LOGIN_DESENFOQUE'];
var COLOR_PRESETS = [['#6c5ce7', 'Violeta'], ['#0d8ddb', 'Azul'], ['#0d9488', 'Turquesa'], ['#16a34a', 'Verde'], ['#e8590c', 'Naranja'], ['#db2777', 'Rosa'], ['#dc2626', 'Rojo'], ['#334155', 'Pizarra']];
/* url(...) seguro para CSS: nombres de archivo con espacios, paréntesis o comillas (ej. «banner (1).jpg») */
function ytIdC(u) { var m = String(u || '').match(/^https?:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i); return m ? m[1] : ''; }
function normVidUrl(u) { u = String(u || '').trim(); if (!u) return ''; var y = ytIdC(u); return y ? 'https://www.youtube.com/watch?v=' + y : normImgUrl(u); }
function cssUrl(u) { return 'url("' + String(u || '').replace(/["'()\\\s]/g, function (c) { return '%' + ('0' + c.charCodeAt(0).toString(16)).slice(-2).toUpperCase(); }) + '")'; }
function normImgUrl(u) {
  u = String(u || '').trim(); if (!u) return '';
  var m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/) || u.match(/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([\w-]+)/);
  if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1920';
  // Dropbox: el enlace compartido (?dl=0) abre una página; el enlace directo entrega la imagen original (conserva la transparencia del PNG)
  var db = u.match(/^https?:\/\/(?:www\.)?dropbox\.com\/(s|scl\/fi)\/([^?#]+)(\?[^#]*)?/i);
  if (db) { var q = String(db[3] || '').replace(/^\?/, '').split('&').filter(function (x) { return x && !/^(dl|raw)=/i.test(x); }); return 'https://dl.dropboxusercontent.com/' + db[1] + '/' + db[2] + (q.length ? '?' + q.join('&') : ''); }
  return u.replace(/^http:\/\/(dl\.dropboxusercontent\.com)/i, 'https://$1');
}
function brandCard(c) {
  var m = {}; c.items.forEach(function (it) { m[it.CLAVE] = it.VALOR; });
  function fld(k, l, extra) { return '<label class="f">' + l + '<input name="' + k + '" value="' + esc(m[k] || '') + '" maxlength="160" ' + (extra || '') + '></label>'; }
  var blur = Number(m.LOGIN_DESENFOQUE); if (!(blur >= 0 && blur <= 30)) blur = 12;
  return '<div class="card"><h3>Marca y pantalla de inicio</h3><p class="small muted">Cambie el logo, el nombre, los textos y el fondo del login. Los cambios se aplican al guardar.</p>' +
    '<div class="bk"><div class="bk-box"><h4>Logotipo</h4><div class="bk-prev" id="lgprev">' + (m.LOGO_URL ? '<img src="' + esc(m.LOGO_URL) + '" alt="">' : logoMark()) + '</div><label class="f"><span class="lt">URL del logo (https)</span><input type="url" name="LOGO_URL" id="lgurl" form="brandf" value="' + esc(m.LOGO_URL || '') + '" placeholder="https://…/logo.png" maxlength="600"></label><div class="row"><button class="btn btn-sm" type="button" id="lgdel">Limpiar</button></div><span class="small muted">Pegue el enlace de una imagen (PNG con fondo transparente recomendado). Vacío = logo del sistema. Acepta enlaces de Google Drive compartidos «con cualquiera que tenga el enlace».</span></div>' +
    '<div class="bk-box"><h4>Fondo del login</h4><div class="bk-bg" id="bgprev"><div style="' + (m.LOGIN_FONDO_URL ? 'background-image:url(' + esc(m.LOGIN_FONDO_URL) + ');' : '') + 'filter:blur(' + blur + 'px)"></div><span>' + (m.LOGIN_FONDO_URL ? '' : 'Fondo animado por defecto') + '</span></div><label class="f"><span class="lt">URL de la imagen de fondo (https)</span><input type="url" name="LOGIN_FONDO_URL" id="bgurl" form="brandf" value="' + esc(m.LOGIN_FONDO_URL || '') + '" placeholder="https://…/fondo.jpg" maxlength="600"></label><div class="row"><button class="btn btn-sm" type="button" id="bgdel">Limpiar</button></div><label class="f"><span class="lt">Desenfoque del fondo: <b id="blv">' + blur + ' px</b></span><input type="range" id="blr" min="0" max="30" value="' + blur + '"></label></div></div>' +
    '<form id="brandf" class="grid">' + fld('NOMBRE_EMPRESA', 'Título del sistema', 'required') + fld('SLOGAN_SISTEMA', 'Subtítulo del sistema') + fld('LOGIN_TITULO', 'Título del formulario de login') + fld('LOGIN_SUBTITULO', 'Subtítulo del formulario de login') +
    '<label class="f full">Título grande del login<input name="LOGIN_LEMA" value="' + esc(m.LOGIN_LEMA || '') + '" maxlength="160"></label><label class="f full">Texto del login<input name="LOGIN_DESCRIPCION" value="' + esc(m.LOGIN_DESCRIPCION || '') + '" maxlength="200"></label>' +
    '<div class="full"><span class="lt" style="font-size:12px;font-weight:600">Color principal del sistema</span><div class="sw" id="sws">' + COLOR_PRESETS.map(function (c) { return '<button type="button" data-c="' + c[0] + '" title="' + c[1] + '" style="background:' + c[0] + '"></button>'; }).join('') + '<input type="color" name="COLOR_PRINCIPAL" id="colpk" value="' + esc(/^#[0-9a-fA-F]{6}$/.test(m.COLOR_PRINCIPAL || '') ? m.COLOR_PRINCIPAL : '#6c5ce7') + '" title="Elegir otro color"><span class="small muted" id="colhx"></span></div><span class="small muted">Vista previa en vivo: pulse «Guardar marca» para conservarlo. Cambia botones, menú, íconos y degradados.</span></div><input type="hidden" name="LOGIN_DESENFOQUE" value="' + blur + '">' +
    '<div class="full row"><button class="btn btn-primary" type="submit">Guardar marca</button><button class="btn" type="button" id="brandrst">Restablecer colores y textos</button></div></form></div>';
}
function bindBrand(box, c) {
  var m = {}; c.items.forEach(function (it) { m[it.CLAVE] = it.VALOR; });
  var f = $('#brandf', box), blr = $('#blr', box);
  blr.oninput = function () { $('#blv', box).textContent = blr.value + ' px'; f.LOGIN_DESENFOQUE.value = blr.value; var d = $('#bgprev > div', box); if (d) d.style.filter = 'blur(' + blr.value + 'px)'; };
  f.onsubmit = async function (e) {
    e.preventDefault(); var v = {}; $$('input', f).concat($$('input[form=brandf]', box)).forEach(function (x) { if (x.name) v[x.name] = x.value.trim(); }); v.LOGO_URL = normImgUrl(v.LOGO_URL || ''); v.LOGIN_FONDO_URL = normImgUrl(v.LOGIN_FONDO_URL || '');
    try { await api('configSave', { values: v }); await refreshBrand(); saved = S.cfg.color; toast('Marca guardada', 'ok'); } catch (er) { fail(er); }
  };
  $('#brandrst', box).onclick = async function () {
    var ok = await ask({ title: 'Restablecer', msg: '¿Restablecer colores y textos del login a los valores por defecto? (El logo y el fondo no se borran).' }); if (!ok) return;
    var d = {}; c.items.forEach(function (it) { d[it.CLAVE] = it.VALOR; });
    try { await api('configSave', { values: { SLOGAN_SISTEMA: 'Gestión inmobiliaria', COLOR_PRINCIPAL: '#6c5ce7', LOGIN_TITULO: 'Bienvenido', LOGIN_SUBTITULO: 'Ingresa con tu correo y contraseña', LOGIN_LEMA: 'Gestiona proyectos, ventas y comisiones en un solo lugar', LOGIN_DESCRIPCION: 'Plataforma para administradores y vendedores.', LOGIN_DESENFOQUE: '12' } }); await refreshBrand(); toast('Valores restablecidos', 'ok'); route('config'); } catch (er) { fail(er); }
  };
  var saved = m.COLOR_PRINCIPAL || '#6c5ce7', colpk = $('#colpk', box);
  function previewColor(c) {
    S.cfg.color = c; applyBrand(); colpk.value = c; $('#colhx', box).textContent = c.toUpperCase();
    $$('#sws button', box).forEach(function (b) { b.classList.toggle('on', b.dataset.c.toLowerCase() === c.toLowerCase()); });
  }
  $$('#sws button', box).forEach(function (b) { b.onclick = function () { previewColor(b.dataset.c); }; });
  colpk.addEventListener('input', function () { previewColor(colpk.value); });
  previewColor(/^#[0-9a-fA-F]{6}$/.test(saved) ? saved : '#6c5ce7');
  S.cleanup = function () { S.cfg.color = saved; applyBrand(); };
  function setPrev() {
    var lu = normImgUrl($('#lgurl', box).value.trim()), bu = normImgUrl($('#bgurl', box).value.trim());
    $('#lgprev', box).innerHTML = lu ? '<img src="' + esc(lu) + '" alt="">' : logoMark();
    var bg = $('#bgprev', box); bg.firstChild.style.backgroundImage = bu ? 'url(' + bu + ')' : ''; $('span', bg).textContent = bu ? '' : 'Fondo animado por defecto';
  }
  var ptm; ['lgurl', 'bgurl'].forEach(function (id) { $('#' + id, box).addEventListener('input', function () { clearTimeout(ptm); ptm = setTimeout(setPrev, 350); }); });
  $('#lgdel', box).onclick = function () { $('#lgurl', box).value = ''; setPrev(); };
  $('#bgdel', box).onclick = function () { $('#bgurl', box).value = ''; setPrev(); };
}
var PUB_KEYS = ['PUB_COLOR_PRINCIPAL', 'PUB_COLOR_ACENTO', 'PUB_COLOR_FONDO', 'PUB_CAL_LIBRE', 'PUB_CAL_RESERVADO'];
var PUB_KEY_MAP = { PUB_COLOR_PRINCIPAL: 'principal', PUB_COLOR_ACENTO: 'acento', PUB_COLOR_FONDO: 'fondo', PUB_CAL_LIBRE: 'libre', PUB_CAL_RESERVADO: 'reservado' };
var PUB_KEY_LBL = { PUB_COLOR_PRINCIPAL: ['Color principal', 'Portada, pie de página y logo'], PUB_COLOR_ACENTO: ['Color de acento', 'Botones, palabras resaltadas y números de los pasos'], PUB_COLOR_FONDO: ['Color de fondo', 'Fondo general de la página (modo claro)'], PUB_CAL_LIBRE: ['Calendario: fecha libre', 'Color de los días sin reservas'], PUB_CAL_RESERVADO: ['Calendario: fecha reservada', 'Color de los días reservados'] };
var PUB_PRESETS = { PUB_COLOR_PRINCIPAL: ['#0f2a43', '#1e3a8a', '#14532d', '#3b0764', '#7f1d1d', '#1f2937', '#0f766e'], PUB_COLOR_ACENTO: ['#f5a524', '#22c55e', '#06b6d4', '#ec4899', '#ef4444', '#8b5cf6', '#3b82f6'], PUB_COLOR_FONDO: ['#f6f7f9', '#ffffff', '#fdf8f0', '#f0f7f4', '#f3f4fb', '#f5f5f4'], PUB_CAL_LIBRE: ['#16a34a', '#22c55e', '#0ea5e9', '#0d9488'], PUB_CAL_RESERVADO: ['#dc2626', '#f97316', '#be123c', '#64748b'] };
var BANNER_KEYS = ['BANNER_LINEA1', 'BANNER_LINEA2', 'BANNER_LINEA3', 'BANNER_TEXTO', 'BANNER_FONDO_URL', 'HISTORIA_VIDEO_URL', 'HISTORIA_TEXTO', 'BANNER_FONDOS', 'BANNER_TRANSICION', 'BANNER_INTERVALO', 'BANNER_VIDEO_URL', 'BANNER_PERSONA_URL', 'BANNER_PERSONA_ESTILO', 'BANNER_PERSONA_NOMBRE', 'BANNER_QR_TEXTO', 'BANNER_QR_URL'];
function bannerCard(m) {
  function inp(k, l, mx, ph) { return '<label class="f"><span class="lt">' + l + '</span><input name="' + k + '" value="' + esc(m[k] || '') + '" maxlength="' + mx + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></label>'; }
  function img(k, t, help, cls) { return '<div class="bk-box"><h4>' + t + '</h4><div class="bk-prev ' + (cls || '') + '" data-bp="' + k + '">' + (m[k] ? '<img src="' + esc(m[k]) + '" alt="">' : '<span class="small muted">Sin imagen</span>') + '</div><label class="f"><span class="lt">Enlace de la imagen (https)</span><input type="url" name="' + k + '" value="' + esc(m[k] || '') + '" maxlength="600" placeholder="https://… (Dropbox, Google Drive u otro)"></label><div class="small bk-st" data-bs="' + k + '"></div><div class="row"><button type="button" class="btn btn-sm btn-primary" data-bu="' + k + '">⬆ Subir imagen</button><button type="button" class="btn btn-sm" data-bx="' + k + '">Quitar</button><input type="file" accept="image/jpeg,image/png,image/webp" class="hide" data-bf="' + k + '"></div><span class="small muted">' + help + '</span></div>'; }
  return '<div class="card" style="margin-top:14px"><h3>Banner de portada (página pública)</h3><p class="small muted">Es lo primero que ven los visitantes: título grande, foto del asesor, foto de fondo y un código QR para escribirles al instante. Los colores salen de «Colores de la página pública».</p>' +
    '<form id="bnrf"><div class="bk">' + img('BANNER_FONDO_URL', 'Imagen de fondo', 'Foto del terreno, campo o proyecto (horizontal, mín. 1600 px de ancho). Vacío = paisaje natural con árboles.') + img('BANNER_PERSONA_URL', 'Foto del asesor', '«Recortada»: personas sobre un fondo liso de estudio (blanco, celeste, gris…; el fondo se quita al subir) o PNG sin fondo. «Con marco»: cualquier foto. Use solo fotos con autorización o con licencia de uso. Vacío = solo el paisaje.', 'bk-per') +
      '<div class="bk-box bk-vid"><h4>Carrusel de imágenes de fondo</h4><span class="small muted">La <b>imagen de fondo</b> de arriba va primero; agregue aquí más imágenes (máx. 12). Con 2 o más imágenes el fondo pasa solo de una a otra con el efecto que elija.</span><input type="hidden" name="BANNER_FONDOS" value="' + esc(m.BANNER_FONDOS || '') + '"><div class="bk-gal" id="bk_gal"></div>' +
        '<div class="bk-gadd"><label class="f"><span class="lt">Agregar imagen por enlace (https)</span><input type="url" id="bk_gurl" maxlength="600" placeholder="https://… (Dropbox, Google Drive u otro)"></label><button type="button" class="btn btn-sm" id="bk_gadd">' + ico('plus') + ' Agregar</button><button type="button" class="btn btn-sm btn-primary" id="bk_gup">⬆ Subir imágenes</button><input type="file" accept="image/jpeg,image/png,image/webp" multiple class="hide" id="bk_gfile"></div><div class="small bk-st" id="bk_gst"></div>' +
        '<div class="grid"><label class="f"><span class="lt">Efecto de transición</span><select name="BANNER_TRANSICION">' + optsHtml([{ v: 'KENBURNS', l: 'Cinematográfico (zoom lento + fundido)' }, { v: 'FUNDIDO', l: 'Fundido suave' }, { v: 'DESLIZAR', l: 'Deslizar' }, { v: 'ZOOM', l: 'Zoom con desenfoque' }], m.BANNER_TRANSICION || 'KENBURNS') + '</select></label><label class="f"><span class="lt">Tiempo de cada imagen</span><select name="BANNER_INTERVALO">' + optsHtml([4, 5, 6, 7, 8, 10, 12, 15].map(function (x) { return { v: String(x), l: x + ' segundos' }; }), String(m.BANNER_INTERVALO || '6')) + '</select></label></div></div>' +
      '<div class="bk-box bk-vid"><h4>Video de fondo (opcional)</h4><div class="bk-prev" data-bp="BANNER_VIDEO_URL"><span class="small muted">Sin video</span></div><label class="f"><span class="lt">Enlace del video (https)</span><input type="url" name="BANNER_VIDEO_URL" value="' + esc(m.BANNER_VIDEO_URL || '') + '" maxlength="600" placeholder="https://… (archivo MP4 de Dropbox o video de YouTube)"></label><div class="small bk-st" data-bs="BANNER_VIDEO_URL"></div><div class="row"><button type="button" class="btn btn-sm" data-bx="BANNER_VIDEO_URL">Quitar video</button></div><span class="small muted">Se reproduce sin sonido y en bucle detrás del título, en lugar de la imagen de fondo. <b>Dropbox</b>: suba un MP4 horizontal (ideal 10–30 s, 1920×1080, menos de 25 MB) y copie el enlace del archivo. <b>YouTube</b>: pegue el enlace del video. Google Drive no sirve para video. Mientras el video carga se muestra la imagen de fondo. Si hay video, se muestra el video en lugar del carrusel.</span></div>' +
      '<div class="bk-box bk-vid"><h4>Video vertical tipo «historia» (formato TikTok)</h4><span class="small muted">Aparece como una burbuja redonda en la esquina inferior izquierda de la página. Al tocarla, el video se abre en pantalla completa, vertical y con sonido, con un botón de WhatsApp.</span>' +
        '<div class="bk-prev bk-st9" data-bp="HISTORIA_VIDEO_URL"><span class="small muted">Sin video</span></div><div class="grid"><label class="f"><span class="lt">Enlace del video (https)</span><input type="url" name="HISTORIA_VIDEO_URL" value="' + esc(m.HISTORIA_VIDEO_URL || '') + '" maxlength="600" placeholder="MP4 de Dropbox o YouTube Shorts"></label><label class="f"><span class="lt">Texto de la burbuja</span><input name="HISTORIA_TEXTO" value="' + esc(m.HISTORIA_TEXTO || 'Mira el terreno') + '" maxlength="40" placeholder="Mira el terreno"></label></div><div class="small bk-st" data-bs="HISTORIA_VIDEO_URL"></div><div class="row"><button type="button" class="btn btn-sm" data-bx="HISTORIA_VIDEO_URL">Quitar video</button></div><span class="small muted">Use un video vertical (9:16) de 15 a 60 s, MP4 de menos de 30 MB. Dropbox: copie el enlace del archivo. YouTube: pegue el enlace del Short. Vacío = no se muestra la burbuja.</span></div></div>' +
    '<div class="grid" style="margin-bottom:12px"><label class="f"><span class="lt">Estilo de la foto</span><select name="BANNER_PERSONA_ESTILO">' + optsHtml([{ v: 'MARCO', l: 'Con marco (cualquier foto)' }, { v: 'RECORTE', l: 'Recortada (personas sin fondo)' }], m.BANNER_PERSONA_ESTILO || 'MARCO') + '</select></label>' + inp('BANNER_PERSONA_NOMBRE', 'Nombre y cargo (opcional)', 60, 'Ana Torres · Asesora inmobiliaria') + '<label class="chk full"><input type="checkbox" id="bnr_cut" checked> Con «Recortada»: quitar el fondo automáticamente al subir la foto (fondo blanco, celeste, gris o de un solo color)</label></div>' +
    '<div class="grid">' + inp('BANNER_LINEA1', 'Título · línea 1', 40, 'ENCUENTRA TU') + inp('BANNER_LINEA2', 'Título · línea 2 (resaltada)', 40, 'TERRENO') + inp('BANNER_LINEA3', 'Título · línea 3', 40, 'IDEAL') + inp('BANNER_QR_TEXTO', 'Texto junto al QR', 40, 'ESCRÍBENOS AHORA') +
    '<label class="f full"><span class="lt">Texto bajo el título</span><textarea name="BANNER_TEXTO" maxlength="300">' + esc(m.BANNER_TEXTO || '') + '</textarea></label>' +
    '<label class="f full"><span class="lt">Enlace del código QR (opcional)</span><input type="url" name="BANNER_QR_URL" value="' + esc(m.BANNER_QR_URL || '') + '" maxlength="600" placeholder="Vacío = WhatsApp general de la inmobiliaria"></label></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn btn-primary" type="submit">Guardar banner</button><button class="btn" type="button" data-act="home">🌐 Ver página pública</button></div></form></div>';
}
/* Quita el fondo liso de una foto de estudio (blanco, celeste, gris o en degradado) y recorta los márgenes vacíos */
async function cutWhiteBg(file, maxDim) {
  var url = URL.createObjectURL(file), im; try { im = await loadImg(url); } finally { URL.revokeObjectURL(url); }
  var sc = Math.min(1, maxDim / Math.max(im.width, im.height)), w = Math.round(im.width * sc), h = Math.round(im.height * sc), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  var cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
  var d = cx.getImageData(0, 0, w, h), p = d.data, i, X, Y, k;
  function dist(a, r, g, b) { var dr = p[a * 4] - r, dg = p[a * 4 + 1] - g, db = p[a * 4 + 2] - b; return Math.sqrt(dr * dr + dg * dg + db * db); }
  function dpx(a, b) { return dist(a, p[b * 4], p[b * 4 + 1], p[b * 4 + 2]); }
  // color del fondo: mediana de los bordes superior, izquierdo y derecho (el borde inferior suele cortar a las personas)
  var sm = [[], [], []], edges = [];
  for (X = 0; X < w; X += 2) edges.push(X);
  for (Y = 0; Y < h; Y += 2) edges.push(Y * w, Y * w + w - 1);
  edges.forEach(function (a) { for (var c = 0; c < 3; c++) sm[c].push(p[a * 4 + c]); });
  var med = sm.map(function (arr) { arr.sort(function (x, y) { return x - y; }); return arr[arr.length >> 1]; });
  var near = edges.filter(function (a) { return dist(a, med[0], med[1], med[2]) < 70; }).length;
  if (near < edges.length * 0.6) return null; // los bordes no son de un solo color: no es una foto de estudio
  // el fondo se reconoce por su TONO (cromaticidad) y por ser claro: así se distingue de la piel (tono cálido) y de la ropa oscura
  var ms = med[0] + med[1] + med[2] + 1, mc = [med[0] / ms, med[1] / ms, med[2] / ms], ml = ms / 3;
  function isBg(a) { var r = p[a * 4], g = p[a * 4 + 1], b = p[a * 4 + 2], t = r + g + b + 1; if (t / 3 < ml * 0.3) return false; var cr = r / t - mc[0], cg = g / t - mc[1], cb = b / t - mc[2]; return Math.sqrt(cr * cr + cg * cg + cb * cb) < (ml > 225 ? 0.03 : (t / 3 < ml * 0.85 ? 0.075 : 0.04)); }
  var seen = new Uint8Array(w * h), st = [], n = 0;
  for (X = 0; X < w; X++) st.push(X, (h - 1) * w + X);
  for (Y = 0; Y < h; Y++) st.push(Y * w, Y * w + w - 1);
  st = st.filter(isBg).map(function (a) { return [a, a]; });
  while (st.length) {
    var it = st.pop(); i = it[0]; if (seen[i]) continue;
    if (dpx(i, it[1]) > 30 || !isBg(i)) continue;
    seen[i] = 1; p[i * 4 + 3] = 0; n++; X = i % w; Y = (i - X) / w;
    if (X > 0) st.push([i - 1, i]); if (X < w - 1) st.push([i + 1, i]); if (Y > 0) st.push([i - w, i]); if (Y < h - 1) st.push([i + w, i]);
  }
  if (n < w * h * 0.05) return null;
  for (i = 0; i < w * h; i++) { // borde suave para que no quede halo del color del fondo
    if (p[i * 4 + 3] === 0) continue; X = i % w; Y = (i - X) / w; var nb = -1;
    if (X > 0 && p[(i - 1) * 4 + 3] === 0) nb = i - 1; else if (X < w - 1 && p[(i + 1) * 4 + 3] === 0) nb = i + 1; else if (Y > 0 && p[(i - w) * 4 + 3] === 0) nb = i - w; else if (Y < h - 1 && p[(i + w) * 4 + 3] === 0) nb = i + w;
    if (nb >= 0) { k = dpx(i, nb); if (k < 70) p[i * 4 + 3] = Math.max(0, Math.min(255, Math.round(k * 3.6))); }
  }
  cx.putImageData(d, 0, 0);
  var x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (Y = 0; Y < h; Y++) for (X = 0; X < w; X++) if (p[(Y * w + X) * 4 + 3] > 20) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
  if (x1 < 0) return null;
  var out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1; out.getContext('2d').drawImage(cv, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return await new Promise(function (r) { out.toBlob(r, 'image/png'); });
}
function bindBanner(box) {
  var f = $('#bnrf', box); if (!f) return;
  var bad = {};
  // Verifica el enlace: lo convierte (Dropbox/Drive), carga la imagen y muestra su tamaño o el problema
  function prev(k) {
    var raw = f.elements[k].value.trim(), b = $('[data-bp="' + k + '"]', f), st = $('[data-bs="' + k + '"]', f);
    function say(t, c) { st.innerHTML = t; st.style.color = c || ''; }
    delete bad[k];
    if (!raw) { b.innerHTML = '<span class="small muted">Sin imagen</span>'; say(''); return; }
    if (/^https?:\/\/(?:www\.)?dropbox\.com\/(?:scl\/fo|sh)\//i.test(raw)) { bad[k] = 'Es un enlace de carpeta de Dropbox: comparta el archivo de imagen, no la carpeta.'; b.innerHTML = '<span class="small muted">Sin vista previa</span>'; say('✗ ' + bad[k], 'var(--danger)'); return; }
    if (!/^https:\/\//i.test(raw)) { bad[k] = 'El enlace debe empezar con https://'; say('✗ ' + bad[k], 'var(--danger)'); return; }
    var u = normImgUrl(raw); if (u !== raw) f.elements[k].value = u;
    say('Verificando imagen…', 'var(--muted)');
    var im = new Image(), tok = (prev.t = (prev.t || 0) + 1);
    im.onload = function () {
      if (tok !== prev.t) return; b.innerHTML = ''; b.appendChild(im);
      var w = im.naturalWidth, h = im.naturalHeight, low = k === 'BANNER_FONDO_URL' ? w < 1200 : h < 700;
      say('✓ Imagen válida · ' + w + '×' + h + ' px' + (/dropbox/i.test(u) ? ' · Dropbox' : /drive\.google/i.test(u) ? ' · Google Drive' : '') + (low ? ' · <b>resolución baja</b>: puede verse borrosa' : ''), low ? 'var(--warn)' : 'var(--ok)');
    };
    im.onerror = function () { if (tok !== prev.t) return; bad[k] = 'No se pudo cargar la imagen. Verifique que el archivo sea público (Dropbox: «Cualquier persona con el enlace») y que sea JPG, PNG o WEBP.'; b.innerHTML = '<span class="small muted">Sin vista previa</span>'; say('✗ ' + bad[k], 'var(--danger)'); };
    im.alt = ''; im.src = u;
  }
  // Carrusel: lista de imágenes con vista previa, ordenar, quitar, agregar por enlace o subir varias a la vez
  (function () {
    var hid = f.elements.BANNER_FONDOS, gal = $('#bk_gal', f), st = $('#bk_gst', f), broken = {};
    var list = String(hid.value || '').split(/\r?\n/).map(function (x) { return normImgUrl(x.trim()); }).filter(Boolean);
    function say(t, c) { st.innerHTML = t; st.style.color = c || ''; }
    function sync() { hid.value = list.join('\n'); if (list.some(function (u) { return broken[u] === true; })) bad.BANNER_FONDOS = 'Hay imágenes del carrusel que no cargan (marcadas en rojo). Quítelas o corrija el enlace.'; else delete bad.BANNER_FONDOS; }
    function draw() {
      var main = normImgUrl(f.elements.BANNER_FONDO_URL.value.trim());
      gal.innerHTML = (main ? '<div class="bk-gi gmain" style="background-image:' + esc(cssUrl(main)) + '"><span>1 · Principal</span></div>' : '') +
        list.map(function (u, i) { return '<div class="bk-gi' + (broken[u] ? ' bad' : '') + '" data-gi="' + i + '"' + (broken[u] ? '' : ' style="background-image:' + esc(cssUrl(u)) + '"') + '><span>' + (broken[u] ? 'No carga' : (i + (main ? 2 : 1))) + '</span><div><button type="button" data-gm="-1" aria-label="Mover antes"' + (i ? '' : ' disabled') + '>‹</button><button type="button" data-gm="1" aria-label="Mover después"' + (i < list.length - 1 ? '' : ' disabled') + '>›</button><button type="button" data-gx aria-label="Quitar">' + ico('trash') + '</button></div></div>'; }).join('') +
        (!main && !list.length ? '<span class="small muted">Sin imágenes todavía.</span>' : '');
      list.forEach(function (u) { if (broken[u] !== undefined) return; broken[u] = false; var im = new Image(); im.onload = function () { delete broken[u]; }; im.onerror = function () { broken[u] = true; sync(); draw(); }; im.src = u; });
      var tot = list.length + (main ? 1 : 0); if (!st.dataset.busy) say(tot > 1 ? '✓ Carrusel activo con ' + tot + ' imágenes' : tot === 1 ? 'Agregue al menos una imagen más para activar el carrusel.' : '', tot > 1 ? 'var(--ok)' : 'var(--muted)');
      sync();
    }
    gal.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var i = Number(b.closest('[data-gi]').dataset.gi);
      if (b.hasAttribute('data-gx')) list.splice(i, 1);
      else { var j = i + Number(b.dataset.gm); if (j < 0 || j >= list.length) return; var t = list[i]; list[i] = list[j]; list[j] = t; }
      draw();
    });
    function add(raw) {
      raw = String(raw || '').trim(); if (!raw) return say('Pegue el enlace de una imagen.', 'var(--danger)');
      if (/^https?:\/\/(?:www\.)?dropbox\.com\/(?:scl\/fo|sh)\//i.test(raw)) return say('✗ Es un enlace de carpeta de Dropbox: comparta cada archivo de imagen.', 'var(--danger)');
      if (!/^https:\/\//i.test(raw)) return say('✗ El enlace debe empezar con https://', 'var(--danger)');
      if (list.length >= 12) return say('✗ Máximo 12 imágenes en el carrusel.', 'var(--danger)');
      var u = normImgUrl(raw); if (list.indexOf(u) >= 0) return say('Esa imagen ya está en el carrusel.', 'var(--warn)');
      st.dataset.busy = '1'; say('Verificando imagen…', 'var(--muted)');
      var im = new Image(); im.onload = function () { delete st.dataset.busy; list.push(u); $('#bk_gurl', f).value = ''; draw(); say('✓ Imagen agregada (' + im.naturalWidth + '×' + im.naturalHeight + ' px). Pulse «Guardar banner».', 'var(--ok)'); };
      im.onerror = function () { delete st.dataset.busy; say('✗ No se pudo cargar la imagen. Verifique que sea pública y JPG, PNG o WEBP.', 'var(--danger)'); }; im.src = u;
    }
    $('#bk_gadd', f).onclick = function () { add($('#bk_gurl', f).value); };
    $('#bk_gurl', f).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add(this.value); } });
    $('#bk_gup', f).onclick = function () { $('#bk_gfile', f).click(); };
    $('#bk_gfile', f).onchange = async function (e) {
      var files = Array.prototype.slice.call(e.target.files || []); e.target.value = ''; if (!files.length) return;
      files = files.slice(0, Math.max(0, 12 - list.length)); if (!files.length) return say('✗ Máximo 12 imágenes en el carrusel.', 'var(--danger)');
      var b = $('#bk_gup', f); b.disabled = true; st.dataset.busy = '1'; var ok = 0;
      try {
        for (var i = 0; i < files.length; i++) {
          b.textContent = 'Subiendo ' + (i + 1) + ' de ' + files.length + '…'; say('Subiendo imagen ' + (i + 1) + ' de ' + files.length + '…', 'var(--muted)');
          var blob = await resizeImg(files[i], 2400, 'image/jpeg', 0.86), r = await api('brandUpload', { campo: 'BANNER_FONDOS', mime: 'image/jpeg', base64: await fileToB64(blob) });
          list.push(r.url); ok++; draw();
        }
        await api('configSave', { values: { BANNER_FONDOS: list.join('\n') } }); await refreshBrand();
        delete st.dataset.busy; draw(); toast(ok + (ok === 1 ? ' imagen subida' : ' imágenes subidas') + ' y guardadas en el carrusel', 'ok');
      } catch (x) { delete st.dataset.busy; draw(); fail(x); } finally { b.disabled = false; b.textContent = '⬆ Subir imágenes'; }
    };
    f.elements.BANNER_FONDO_URL.addEventListener('input', function () { clearTimeout(draw.t); draw.t = setTimeout(draw, 500); });
    draw();
  })();
  // Verifica el video: YouTube (muestra la miniatura) o archivo directo (lo carga y muestra tamaño y duración)
  function prevVid(k) {
    k = k || 'BANNER_VIDEO_URL'; var raw = f.elements[k].value.trim(), b = $('[data-bp="' + k + '"]', f), st = $('[data-bs="' + k + '"]', f);
    function say(t, c) { st.innerHTML = t; st.style.color = c || ''; }
    function no(t) { bad[k] = t; b.innerHTML = '<span class="small muted">Sin vista previa</span>'; say('✗ ' + t, 'var(--danger)'); }
    delete bad[k]; prevVid.t = (prevVid.t || 0) + 1; var tok = prevVid.t, vert = k === 'HISTORIA_VIDEO_URL';
    if (!raw) { b.innerHTML = '<span class="small muted">Sin video</span>'; say(''); return; }
    if (!/^https:\/\//i.test(raw)) return no('El enlace debe empezar con https://');
    if (/drive\.google\.com/i.test(raw)) return no('Google Drive no permite reproducir videos dentro de otra página. Use Dropbox (MP4) o YouTube.');
    if (/^https?:\/\/(?:www\.)?dropbox\.com\/(?:scl\/fo|sh)\//i.test(raw)) return no('Es un enlace de carpeta de Dropbox: comparta el archivo de video, no la carpeta.');
    var u = normVidUrl(raw); if (u !== raw) f.elements[k].value = u;
    var y = ytIdC(u);
    if (y) { b.innerHTML = '<img src="https://i.ytimg.com/vi/' + y + '/hqdefault.jpg" alt="">'; say('✓ Video de YouTube (' + y + '). Verifique que sea público o «No listado» y que permita insertarse en otras páginas.', 'var(--ok)'); return; }
    say('Verificando video…', 'var(--muted)');
    var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
    v.onloadeddata = function () {
      if (tok !== prevVid.t) return; b.innerHTML = ''; b.appendChild(v); try { v.play(); } catch (e) {}
      var w = v.videoWidth, h = v.videoHeight, d = Math.round(v.duration || 0), warn = [];
      if (!vert && w && w < 1280) warn.push('<b>resolución baja</b>'); if (!vert && h > w) warn.push('<b>es vertical</b>: use un video horizontal'); if (vert && w > h) warn.push('<b>es horizontal</b>: para la historia use un video vertical (9:16)'); if (d > 90) warn.push('<b>dura ' + d + ' s</b>: un video corto carga más rápido');
      say('✓ Video válido · ' + w + '×' + h + ' px' + (d ? ' · ' + d + ' s' : '') + (/dropbox/i.test(u) ? ' · Dropbox' : '') + (warn.length ? ' · ' + warn.join(' · ') : ''), warn.length ? 'var(--warn)' : 'var(--ok)');
    };
    v.onerror = function () { if (tok !== prevVid.t) return; no('No se pudo cargar el video. Verifique que el archivo sea público (Dropbox: «Cualquier persona con el enlace») y que sea MP4 (H.264) o WEBM.'); };
    v.src = u;
  }
  ['BANNER_VIDEO_URL', 'HISTORIA_VIDEO_URL'].forEach(function (k) { var tm; f.elements[k].addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { prevVid(k); }, 400); }); $('[data-bx="' + k + '"]', f).onclick = function () { f.elements[k].value = ''; prevVid(k); }; if (f.elements[k].value.trim()) prevVid(k); });
  if (f.elements.BANNER_PERSONA_ESTILO) f.elements.BANNER_PERSONA_ESTILO.addEventListener('change', function () { $('[data-bp=BANNER_PERSONA_URL]', f).classList.toggle('bk-per', true); });
  ['BANNER_FONDO_URL', 'BANNER_PERSONA_URL'].forEach(function (k) {
    var tm; f.elements[k].addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { prev(k); }, 350); });
    $('[data-bx="' + k + '"]', f).onclick = function () { f.elements[k].value = ''; prev(k); };
    $('[data-bu="' + k + '"]', f).onclick = function () { $('[data-bf="' + k + '"]', f).click(); };
    $('[data-bf="' + k + '"]', f).onchange = async function (e) {
      var file = e.target.files[0]; e.target.value = ''; if (!file) return;
      var b = $('[data-bu="' + k + '"]', f); b.disabled = true; b.textContent = 'Subiendo…';
      try {
        var cut = k === 'BANNER_PERSONA_URL' && f.elements.BANNER_PERSONA_ESTILO.value === 'RECORTE', png = cut && file.type === 'image/png', blob = null;
        if (cut && $('#bnr_cut', f) && $('#bnr_cut', f).checked) { b.textContent = 'Quitando fondo…'; blob = await cutWhiteBg(file, 1600); if (blob) png = true; else toast('No se detectó un fondo liso: la foto se sube tal cual. Use un PNG sin fondo o el estilo «Con marco».'); b.textContent = 'Subiendo…'; }
        if (!blob) blob = await resizeImg(file, k === 'BANNER_PERSONA_URL' ? 1600 : 2400, png ? 'image/png' : 'image/jpeg', 0.88);
        var r = await api('brandUpload', { campo: k, mime: png ? 'image/png' : 'image/jpeg', base64: await fileToB64(blob) });
        f.elements[k].value = r.url; prev(k); await refreshBrand(); toast('Imagen subida y guardada', 'ok');
      } catch (x) { fail(x); } finally { b.disabled = false; b.textContent = '⬆ Subir imagen'; }
    };
  });
  ['BANNER_FONDO_URL', 'BANNER_PERSONA_URL'].forEach(function (k) { if (f.elements[k].value.trim()) prev(k); });
  f.onsubmit = async function (e) { e.preventDefault(); var bk = Object.keys(bad)[0]; if (bk) { toast((({ BANNER_FONDO_URL: 'Imagen de fondo: ', BANNER_VIDEO_URL: 'Video de fondo: ', HISTORIA_VIDEO_URL: 'Video vertical: ', BANNER_FONDOS: 'Carrusel: ' })[bk] || 'Foto del asesor: ') + bad[bk], 'err'); return; } var v = {}; BANNER_KEYS.forEach(function (k) { v[k] = f.elements[k].value.trim(); }); v.BANNER_FONDO_URL = normImgUrl(v.BANNER_FONDO_URL); v.BANNER_PERSONA_URL = normImgUrl(v.BANNER_PERSONA_URL); v.BANNER_VIDEO_URL = normVidUrl(v.BANNER_VIDEO_URL); v.HISTORIA_VIDEO_URL = normVidUrl(v.HISTORIA_VIDEO_URL); try { await api('configSave', { values: v }); await refreshBrand(); toast('Banner guardado', 'ok'); } catch (er) { fail(er); } };
}
/* ===== Aviso / anuncio del administrador (descuentos, feriados, campañas) ===== */
var AVISO_KEYS = ['AVISO_ACTIVO', 'AVISO_TEXTO', 'AVISO_PARA', 'AVISO_BOTON', 'AVISO_ENLACE', 'AVISO_DESDE', 'AVISO_HASTA'];
function avisoOn(a) { return !!(a && a.texto && store('avx') !== a.id); }
function avisoBody(a) {
  return '<span class="av-ic">' + ico('bell') + '</span><div class="av-t"><span style="--d:' + Math.max(9, Math.round(String(a.texto).length * 0.16)) + 's">' + esc(a.texto) + '</span></div>' +
    (a.enlace ? '<a class="av-b" href="' + esc(a.enlace) + '" target="_blank" rel="noopener" data-keep>' + esc(a.boton || 'Ver más') + '</a>' : '') +
    '<button class="av-x" type="button" data-act="avx" data-id="' + esc(a.id || '') + '" title="Cerrar aviso" aria-label="Cerrar aviso">✕</button>';
}
// Marquesina del aviso: misma velocidad de lectura en celular, tablet y computadora (la duración depende del recorrido real)
function avisoSpeed() {
  $$('.pub-top.has-av .av-t span, .av-app .av-t span').forEach(function (sp) {
    var w = sp.offsetWidth; if (!w) return;
    if (sp.dataset.mqw === String(w)) return; sp.dataset.mqw = String(w);
    sp.style.setProperty('--d', Math.max(8, Math.round(w / 70)) + 's'); // ~70 px por segundo
  });
}
(function () {
  var t = 0; function q() { if (!t) t = setTimeout(function () { t = 0; avisoSpeed(); }, 120); }
  try { new MutationObserver(q).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  window.addEventListener('resize', q);
})();
function avisoAppHtml() { var a = S.avisoApp; return avisoOn(a) ? '<div class="av-app" data-av>' + avisoBody(a) + '</div>' : ''; }
ACT.avx = function (el) {
  store('avx', el.dataset.id || '1');
  var top = el.closest('.pub-top'); if (top) { top.classList.remove('has-av'); var pv = el.closest('.pt-av'); if (pv) pv.remove(); return; }
  var b = el.closest('[data-av]'); if (b) b.remove();
};
function avisoCard(m) {
  var para = m.AVISO_PARA || 'PUBLICO';
  return '<div class="card" style="margin-top:14px" id="avc"><h3>📢 Aviso o anuncio</h3><p class="small muted">Un mensaje corto que aparece en la barra superior: descuentos, Navidad, Fiestas Patrias, feriados, horarios especiales… Puede ir a la página pública, al personal (vendedores y administradores) o a ambos.</p>' +
    '<form id="avf" class="grid">' +
    '<label class="f"><span class="lt">Estado</span><select name="AVISO_ACTIVO">' + optsHtml([{ v: 'SI', l: '✅ Mostrar aviso' }, { v: 'NO', l: '⛔ No mostrar' }], m.AVISO_ACTIVO === 'SI' ? 'SI' : 'NO') + '</select></label>' +
    '<label class="f"><span class="lt">¿Quién lo ve?</span><select name="AVISO_PARA">' + optsHtml([{ v: 'PUBLICO', l: 'Visitantes de la página web' }, { v: 'PERSONAL', l: 'Solo vendedores y administradores' }, { v: 'TODOS', l: 'Todos' }], para) + '</select></label>' +
    '<label class="f full"><span class="lt">Mensaje <span class="rq">*</span></span><input name="AVISO_TEXTO" value="' + esc(m.AVISO_TEXTO || '') + '" maxlength="200" placeholder="🎄 ¡Descuento de Navidad! Separa tu lote con solo S/ 500 hasta el 31 de diciembre"></label>' +
    '<div class="full row" style="gap:6px"><span class="small muted">Ejemplos:</span>' + ['🎄 ¡Campaña navideña! Separa tu lote con descuento especial hasta el 31 de diciembre', '🇵🇪 ¡Felices Fiestas Patrias! Descuentos especiales todo julio', '🎉 ¡Año nuevo, terreno nuevo! Facilidades de pago en enero', '📅 Feriado: atendemos solo por WhatsApp'].map(function (t) { return '<button type="button" class="chip" data-avex="' + esc(t) + '">' + esc(t.split('!')[0].split(':')[0]) + '</button>'; }).join('') + '</div>' +
    '<label class="f"><span class="lt">Texto del botón (opcional)</span><input name="AVISO_BOTON" value="' + esc(m.AVISO_BOTON || '') + '" maxlength="30" placeholder="Ver lotes"></label>' +
    '<label class="f"><span class="lt">Enlace del botón (opcional)</span><input type="url" name="AVISO_ENLACE" value="' + esc(m.AVISO_ENLACE || '') + '" maxlength="600" placeholder="https://wa.me/51…  o  https://…"></label>' +
    '<label class="f"><span class="lt">Mostrar desde (opcional)</span><input type="date" name="AVISO_DESDE" value="' + esc(String(m.AVISO_DESDE || '').substr(0, 10)) + '"></label>' +
    '<label class="f"><span class="lt">Mostrar hasta (opcional)</span><input type="date" name="AVISO_HASTA" value="' + esc(String(m.AVISO_HASTA || '').substr(0, 10)) + '"></label>' +
    '<div class="full"><span class="lt small muted">Vista previa</span><div class="pub-top has-av av-prev"><div class="pt-in"><div class="pt-l"><div class="pt-av" id="avprev"></div></div></div></div><div class="small muted" id="avst" style="margin-top:6px"></div></div>' +
    '<div class="full row"><button class="btn btn-primary" type="submit">Guardar aviso</button><button class="btn" type="button" data-act="home">🌐 Ver página pública</button></div></form></div>';
}
function bindAviso(box) {
  var f = $('#avf', box); if (!f) return;
  function upd() {
    var t = f.AVISO_TEXTO.value.trim(), en = f.AVISO_ENLACE.value.trim();
    $('#avprev', f).innerHTML = t ? avisoBody({ texto: t, enlace: /^https:\/\//i.test(en) ? en : '', boton: f.AVISO_BOTON.value.trim() }).replace(/<button class="av-x"[^>]*>✕<\/button>/, '') : '<div class="av-t" style="opacity:.7">Escriba un mensaje para ver cómo se verá</div>';
    var on = f.AVISO_ACTIVO.value === 'SI', de = f.AVISO_DESDE.value, ha = f.AVISO_HASTA.value, hoy = today(), msg;
    if (!on) msg = '⛔ El aviso está apagado: no lo ve nadie.';
    else if (ha && hoy > ha) msg = '⚠ La fecha «hasta» ya pasó: el aviso no se mostrará.';
    else if (de && hoy < de) msg = '🕒 Se mostrará a partir del ' + de + (ha ? ' hasta el ' + ha : '') + '.';
    else msg = '✅ Visible ahora para: ' + ({ PUBLICO: 'visitantes de la página web', PERSONAL: 'vendedores y administradores', TODOS: 'todos' })[f.AVISO_PARA.value] + (ha ? ' · hasta el ' + ha : '') + '.';
    $('#avst', f).textContent = msg;
  }
  f.addEventListener('input', upd); f.addEventListener('change', upd);
  $$('[data-avex]', f).forEach(function (b) { b.onclick = function () { f.AVISO_TEXTO.value = b.dataset.avex; upd(); f.AVISO_TEXTO.focus(); }; });
  upd();
  f.onsubmit = async function (e) {
    e.preventDefault(); var v = {}; AVISO_KEYS.forEach(function (k) { v[k] = f.elements[k].value.trim(); });
    if (v.AVISO_ACTIVO === 'SI' && !v.AVISO_TEXTO) { toast('Escriba el mensaje del aviso', 'err'); return; }
    if (v.AVISO_ENLACE && !/^https:\/\//i.test(v.AVISO_ENLACE)) { toast('El enlace del botón debe empezar con https://', 'err'); return; }
    if (v.AVISO_DESDE && v.AVISO_HASTA && v.AVISO_HASTA < v.AVISO_DESDE) { toast('La fecha «hasta» no puede ser anterior a «desde»', 'err'); return; }
    try {
      await api('configSave', { values: v }); store('avx', null); await refreshBrand();
      try { var r = await api('me', {}, true); S.avisoApp = r.aviso || null; var old = $('.av-app'); if (old) old.remove(); var mn = $('.main'); if (mn) mn.insertAdjacentHTML('afterbegin', avisoAppHtml()); } catch (x) {}
      toast(v.AVISO_ACTIVO === 'SI' ? 'Aviso guardado y publicado' : 'Aviso guardado (apagado)', 'ok');
    } catch (x) { fail(x); }
  };
}
var UBIC_KEYS = ['UBIC1_IMG_URL', 'UBIC1_ETIQUETA', 'UBIC1_TITULO', 'UBIC1_TEXTO', 'UBIC2_IMG_URL', 'UBIC2_ETIQUETA', 'UBIC2_TITULO', 'UBIC2_TEXTO'];
/* Tarjetas de ubicación (debajo del banner): imagen y textos editables. Vacío = imagen o texto original */
function ubicCard(m) {
  function box(n, nombre) {
    var k = 'UBIC' + n + '_';
    return '<div class="bk-box"><h4>Tarjeta ' + n + ' · ' + nombre + '</h4><div class="bk-prev" style="height:150px" data-up="' + n + '"></div>' +
      '<label class="f"><span class="lt">Enlace de la imagen (https)</span><input type="url" name="' + k + 'IMG_URL" value="' + esc(m[k + 'IMG_URL'] || '') + '" maxlength="600" placeholder="Vacío = imagen original"></label><div class="small bk-st" data-us="' + n + '"></div>' +
      '<div class="row"><button type="button" class="btn btn-sm btn-primary" data-uu="' + n + '">⬆ Subir imagen</button><button type="button" class="btn btn-sm" data-ux="' + n + '">Usar imagen original</button><input type="file" accept="image/jpeg,image/png,image/webp" class="hide" data-uf="' + n + '"></div>' +
      '<label class="f"><span class="lt">Etiqueta (texto pequeño)</span><input name="' + k + 'ETIQUETA" value="' + esc(m[k + 'ETIQUETA'] || '') + '" maxlength="30"></label>' +
      '<label class="f"><span class="lt">Título</span><input name="' + k + 'TITULO" value="' + esc(m[k + 'TITULO'] || '') + '" maxlength="70"></label>' +
      '<label class="f"><span class="lt">Texto</span><textarea name="' + k + 'TEXTO" maxlength="200">' + esc(m[k + 'TEXTO'] || '') + '</textarea></label></div>';
  }
  return '<div class="card" style="margin-top:14px"><h3>Tarjetas de ubicación (página pública)</h3><p class="small muted">Las dos tarjetas con foto que aparecen debajo del banner. Imagen horizontal recomendada (mín. 1200 px de ancho). Si deja un campo vacío se usa la imagen o el texto original.</p>' +
    '<form id="ubif"><div class="bk">' + box(1, 'Huaral') + box(2, 'Chancay') + '</div><div class="row"><button class="btn btn-primary" type="submit">Guardar tarjetas</button><button class="btn" type="button" data-act="home">🌐 Ver página pública</button></div></form></div>';
}
function bindUbic(box) {
  var f = $('#ubif', box); if (!f) return;
  var bad = {}, DEF = { 1: UBIC_IMG.plaza, 2: UBIC_IMG.puerto }, tok = {};
  function prev(n) {
    var k = 'UBIC' + n + '_IMG_URL', raw = f.elements[k].value.trim(), b = $('[data-up="' + n + '"]', f), st = $('[data-us="' + n + '"]', f);
    function say(t, c) { st.innerHTML = t; st.style.color = c || ''; }
    function show(src) { b.innerHTML = '<img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:cover">'; }
    delete bad[n]; tok[n] = (tok[n] || 0) + 1; var t = tok[n];
    if (!raw) { show(DEF[n]); say('Imagen original', 'var(--muted)'); return; }
    if (/^https?:\/\/(?:www\.)?dropbox\.com\/(?:scl\/fo|sh)\//i.test(raw)) { bad[n] = 'Es un enlace de carpeta de Dropbox: comparta el archivo de imagen, no la carpeta.'; say('✗ ' + bad[n], 'var(--danger)'); return; }
    if (!/^https:\/\//i.test(raw)) { bad[n] = 'El enlace debe empezar con https://'; say('✗ ' + bad[n], 'var(--danger)'); return; }
    var u = normImgUrl(raw); if (u !== raw) f.elements[k].value = u;
    say('Verificando imagen…', 'var(--muted)');
    var im = new Image();
    im.onload = function () { if (t !== tok[n]) return; show(esc(u)); var w = im.naturalWidth, low = w < 900; say('✓ Imagen válida · ' + w + '×' + im.naturalHeight + ' px' + (low ? ' · <b>resolución baja</b>: puede verse borrosa' : ''), low ? 'var(--warn)' : 'var(--ok)'); };
    im.onerror = function () { if (t !== tok[n]) return; bad[n] = 'No se pudo cargar la imagen. Verifique que sea pública y JPG, PNG o WEBP.'; b.innerHTML = '<span class="small muted">Sin vista previa</span>'; say('✗ ' + bad[n], 'var(--danger)'); };
    im.src = u;
  }
  [1, 2].forEach(function (n) {
    var k = 'UBIC' + n + '_IMG_URL', tm;
    f.elements[k].addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { prev(n); }, 400); });
    $('[data-ux="' + n + '"]', f).onclick = function () { f.elements[k].value = ''; prev(n); };
    $('[data-uu="' + n + '"]', f).onclick = function () { $('[data-uf="' + n + '"]', f).click(); };
    $('[data-uf="' + n + '"]', f).onchange = async function (e) {
      var file = e.target.files[0]; e.target.value = ''; if (!file) return;
      var b = $('[data-uu="' + n + '"]', f); b.disabled = true; b.textContent = 'Subiendo…';
      try {
        var blob = await resizeImg(file, 1600, 'image/jpeg', 0.85), r = await api('brandUpload', { campo: k, mime: 'image/jpeg', base64: await fileToB64(blob) });
        f.elements[k].value = r.url; prev(n); await refreshBrand(); toast('Imagen subida y guardada', 'ok');
      } catch (x) { fail(x); } finally { b.disabled = false; b.textContent = '⬆ Subir imagen'; }
    };
    prev(n);
  });
  f.onsubmit = async function (e) {
    e.preventDefault(); var bn = Object.keys(bad)[0]; if (bn) { toast('Tarjeta ' + bn + ': ' + bad[bn], 'err'); return; }
    var v = {}; UBIC_KEYS.forEach(function (k) { v[k] = f.elements[k].value.trim(); }); v.UBIC1_IMG_URL = normImgUrl(v.UBIC1_IMG_URL); v.UBIC2_IMG_URL = normImgUrl(v.UBIC2_IMG_URL);
    try { await api('configSave', { values: v }); await refreshBrand(); toast('Tarjetas de ubicación guardadas', 'ok'); } catch (x) { fail(x); }
  };
}
var CAL_KEYS = ['CALENDARIO_PUBLICO', 'CALENDARIO_SOLICITUDES', 'CALENDARIO_TITULO', 'CALENDARIO_TEXTO', 'CALENDARIO_HORA_INICIO', 'CALENDARIO_HORA_FIN', 'CALENDARIO_DURACION', 'CALENDARIO_DIAS'];
function pubPrevHtml(c) {
  var k = pubCalc(c), G = 'linear-gradient(135deg,' + k.a1 + ',' + k.A + ')', tx = lum(k.F) > .4 ? '#1f2347' : '#eceefc';
  function chip(bg, t) { return '<span style="background:' + bg + ';color:#fff;padding:3px 10px;border-radius:8px;font-weight:700">' + t + '</span>'; }
  return '<div style="border-radius:16px;overflow:hidden;border:1px solid var(--border);background:' + k.F + ';color:' + tx + ';font-size:12px" data-noico>' +
    '<div style="background:#fff;padding:8px 12px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #e5e7eb"><span style="width:22px;height:22px;border-radius:7px;background:linear-gradient(135deg,' + k.base + ',' + k.p2 + ')"></span><b style="color:#1f2347">' + esc((S.cfg && S.cfg.empresa) || 'Inmobiliaria') + '</b><span style="margin-left:auto;background:' + G + ';color:' + k.at + ';font-size:11px;font-weight:700;padding:4px 10px;border-radius:9px">Ingresar</span></div>' +
    '<div style="padding:22px 16px;text-align:center;color:#fff;background:radial-gradient(400px 200px at 90% 0,rgba(' + k.argb + ',.3),transparent 60%),linear-gradient(135deg,' + k.hd + ',' + k.hm + ')"><div style="font-size:11px;color:' + k.a2 + ';font-weight:600">Terrenos y lotes</div><div style="font-size:18px;font-weight:800;margin:4px 0">Encuentra el terreno <span style="color:' + k.a2 + '">ideal</span></div><span style="display:inline-block;margin-top:6px;background:' + G + ';color:' + k.at + ';font-weight:700;padding:6px 16px;border-radius:10px">Buscar</span></div>' +
    '<div style="padding:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b>Calendario:</b>' + chip(c.libre, 'Libre') + chip('#f59e0b', 'Parcial') + chip(c.reservado, 'Reservado') + '</div>' +
    '<div style="background:' + k.hd + ';color:#c6d3e0;padding:8px 12px">Pie de página</div></div>';
}
function pubColorCard(m) {
  var c = pubCols({ principal: m.PUB_COLOR_PRINCIPAL, acento: m.PUB_COLOR_ACENTO, fondo: m.PUB_COLOR_FONDO, libre: m.PUB_CAL_LIBRE, reservado: m.PUB_CAL_RESERVADO });
  return '<div class="card" style="margin-top:14px"><h3>Colores de la página pública</h3><p class="small muted">Cambian los colores que ven los visitantes en el catálogo público (portada, botones, pie de página y calendario). No afectan al panel interno, que usa el «Color principal del sistema».</p>' +
    '<form id="pubcf"><div class="pcc">' + PUB_KEYS.map(function (k) {
      return '<div class="pcc-i"><span class="lt">' + esc(PUB_KEY_LBL[k][0]) + '</span><div class="small muted">' + esc(PUB_KEY_LBL[k][1]) + '</div><div class="sw">' + PUB_PRESETS[k].map(function (x) { return '<button type="button" data-pk="' + k + '" data-c="' + x + '" title="' + x + '" style="background:' + x + '"></button>'; }).join('') + '<input type="color" name="' + k + '" value="' + c[PUB_KEY_MAP[k]] + '" title="Elegir otro color"><span class="small muted" data-hx="' + k + '"></span></div></div>';
    }).join('') + '</div><div class="pcp"><span class="small muted">Vista previa</span><div id="pcprev" style="margin-top:6px"></div></div>' +
    '<div class="row"><button class="btn btn-primary" type="submit">Guardar colores públicos</button><button class="btn" type="button" id="pcrst">Restablecer colores originales</button><button class="btn" type="button" data-act="home">🌐 Ver página pública</button></div></form></div>';
}
function bindPubColors(box) {
  var f = $('#pubcf', box); if (!f) return;
  function vals() { var o = {}; PUB_KEYS.forEach(function (k) { o[k] = f.elements[k].value; }); return o; }
  function upd() {
    var v = vals(), c = {}; PUB_KEYS.forEach(function (k) { c[PUB_KEY_MAP[k]] = v[k]; });
    $('#pcprev', box).innerHTML = pubPrevHtml(pubCols(c));
    PUB_KEYS.forEach(function (k) { $('[data-hx="' + k + '"]', box).textContent = v[k].toUpperCase(); $$('[data-pk="' + k + '"]', box).forEach(function (b) { b.classList.toggle('on', b.dataset.c.toLowerCase() === v[k].toLowerCase()); }); });
  }
  $$('[data-pk]', box).forEach(function (b) { b.onclick = function () { f.elements[b.dataset.pk].value = b.dataset.c; upd(); }; });
  PUB_KEYS.forEach(function (k) { f.elements[k].addEventListener('input', upd); });
  f.onsubmit = async function (e) { e.preventDefault(); try { await api('configSave', { values: vals() }); await refreshBrand(); toast('Colores de la página pública guardados', 'ok'); } catch (er) { fail(er); } };
  $('#pcrst', box).onclick = async function () {
    if (!await ask({ title: 'Restablecer colores', msg: '¿Volver a los colores originales de la página pública?' })) return;
    var d = {}; PUB_KEYS.forEach(function (k) { d[k] = PUB_DEF[PUB_KEY_MAP[k]]; });
    try { await api('configSave', { values: d }); await refreshBrand(); PUB_KEYS.forEach(function (k) { f.elements[k].value = d[k]; }); upd(); toast('Colores restablecidos', 'ok'); } catch (er) { fail(er); }
  };
  upd();
}
ACT.pwtog = function (el) { var i = el.parentNode.querySelector('input'); if (i) i.type = i.type === 'password' ? 'text' : 'password'; };

function fail(e) { toast(e.message || String(e), 'err'); }
/* Eliminar con confirmación: el servidor vuelve a validar permisos y dependencias */
async function delRow(action, payload, label, c, nota) {
  var ok = await ask({ title: 'Eliminar', html: '¿Eliminar definitivamente <b>' + esc(label) + '</b>?' + (nota ? '<br><span class="small muted">' + esc(nota) + '</span>' : '') + '<br><span class="small muted">Esta acción no se puede deshacer.</span>', danger: true, ok: 'Eliminar' });
  if (!ok) return false;
  try { await api(action, payload); toast('Eliminado correctamente', 'ok'); if (c) c.reload(); return true; } catch (e) { fail(e); return false; }
}
function applyTheme(t) { S.theme = t; document.documentElement.setAttribute('data-theme', t); store('theme', t); var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0e0f1e' : '#6c5ce7'; }
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]'); if (!el) return;
  var fn = ACT[el.getAttribute('data-act')]; if (fn) { if (el.tagName === 'A' && el.getAttribute('data-keep') === null) e.preventDefault(); fn(el, e); }
});
/* modal / diálogos */
function modal(o) {
  var ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = '<div class="md ' + (o.size || '') + (o.cls ? ' ' + o.cls : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(o.title || '') + '"><div class="md-h">' + (o.icon ? '<span class="md-ic' + (o.iconCls ? ' ' + o.iconCls : '') + '">' + ico(o.icon) + '</span>' : '') + '<div class="md-tt"><h3>' + esc(o.title || '') + '</h3>' + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</div><button class="x" aria-label="Cerrar">&times;</button></div><div class="md-b"></div>' + (o.foot ? '<div class="md-f"></div>' : '') + '</div>';
  document.body.appendChild(ov); document.body.classList.add('modal-open');
  var b = $('.md-b', ov); if (typeof o.body === 'string') b.innerHTML = o.body; else if (o.body) b.appendChild(o.body);
  var f = $('.md-f', ov); if (f && o.foot) { if (typeof o.foot === 'string') f.innerHTML = o.foot; else f.appendChild(o.foot); }
  var closed = false;
  function key(e) { if (e.key === 'Escape' && !o.sticky && !document.querySelector('.lb')) { var pf = document.querySelector('.pfs'); if (pf && (pf.compareDocumentPosition(ov) & Node.DOCUMENT_POSITION_PRECEDING)) return; var all = $$('.ov'); if (all[all.length - 1] === ov) { e.stopPropagation(); api2.close(); } } }
  var api2 = { el: ov, body: b, foot: f, close: function () {
    if (closed) return; closed = true; document.removeEventListener('keydown', key);
    var fin = function () { ov.remove(); if (!document.querySelector('.ov')) document.body.classList.remove('modal-open'); };
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) fin(); else { ov.classList.add('bye'); setTimeout(fin, 170); }
    if (o.onClose) o.onClose();
  } };
  document.addEventListener('keydown', key);
  $('.x', ov).onclick = api2.close;
  ov.addEventListener('mousedown', function (e) { if (e.target === ov && !o.sticky) api2.close(); });
  return api2;
}
function ask(o) {
  return new Promise(function (res) {
    var m = modal({ title: o.title || 'Confirmar', cls: o.input ? '' : 'md-ask', icon: o.input ? (o.danger ? 'alert' : 'edit') : (o.danger ? 'trash' : 'help'), iconCls: o.danger ? 'dz' : '', body: '<p>' + (o.html || esc(o.msg || '')) + '</p>' + (o.input ? '<label class="f">' + esc(o.input) + '<' + (o.area ? 'textarea' : 'input') + ' id="askv" ' + (o.area ? '></textarea>' : 'type="text" maxlength="300">') + '</label>' : '') + '<div class="err" id="askerr"></div>', foot: '<button class="btn" id="askn">Cancelar</button><button class="btn ' + (o.danger ? 'btn-danger' : 'btn-primary') + '" id="asky">' + esc(o.ok || 'Aceptar') + '</button>', onClose: function () { if (!done) res(null); } });
    var done = false;
    $('#askn', m.el).onclick = function () { m.close(); };
    $('#asky', m.el).onclick = function () { var v = o.input ? $('#askv', m.el).value.trim() : true; if (o.input && o.req !== false && !v) { $('#askerr', m.el).textContent = 'Este dato es obligatorio'; return; } done = true; m.close(); res(v); };
    if (o.input) setTimeout(function () { $('#askv', m.el).focus(); }, 50);
  });
}
/* formularios genéricos */
function fieldHtml(f, v) {
  var val = v[f.k] !== undefined && v[f.k] !== null ? v[f.k] : (f.def !== undefined ? f.def : ''), id = 'ff_' + f.k, req = f.req ? ' required' : '', ro = f.ro ? ' readonly' : '', cl = f.full ? ' full' : '';
  if (f.type === 'html') return '<div class="full">' + f.html + '</div>';
  if (f.type === 'geo') return '<div class="full geo"><span class="lt">Ubicación en el mapa</span><div class="geo-row"><button type="button" class="btn btn-primary btn-sm" data-geo="gps">' + ico('pin') + ' Usar mi ubicación (GPS)</button><button type="button" class="btn btn-sm" data-geo="clr">Quitar</button><a class="btn btn-sm" data-geo="map" target="_blank" rel="noopener" hidden>' + ico('map') + ' Ver en mapa</a></div><div class="geo-st small muted" data-geo="st" role="status">Toca el botón estando en el terreno para guardar su ubicación real.</div><div class="geo-ll"><label class="f"><span class="lt">Latitud</span><input name="LATITUD" type="number" step="any" inputmode="decimal" placeholder="-12.0464" value="' + esc(v.LATITUD || '') + '"></label><label class="f"><span class="lt">Longitud</span><input name="LONGITUD" type="number" step="any" inputmode="decimal" placeholder="-77.0428" value="' + esc(v.LONGITUD || '') + '"></label></div><label class="f"><span class="lt">¿Sin GPS? Pega un enlace de Google Maps o «lat, lng»</span><input data-geo="paste" type="text" placeholder="https://www.google.com/maps/@-12.04,-77.04,17z" autocomplete="off"></label></div>';
  if (f.type === 'checkbox') return '<label class="chk' + cl + '"><input type="checkbox" id="' + id + '" name="' + f.k + '"' + (val === 'SI' || val === true ? ' checked' : '') + '> ' + esc(f.l) + '</label>';
  var inner;
  if (f.type === 'select') {
    inner = '<select id="' + id + '" name="' + f.k + '"' + req + '>' + (f.noEmpty ? '' : '<option value="">— Seleccione —</option>') + optsHtml(f.opts || [], val) + '</select>';
  } else if (f.type === 'textarea') inner = '<textarea id="' + id + '" name="' + f.k + '" maxlength="' + (f.max || 1000) + '"' + req + ro + '>' + esc(val) + '</textarea>';
  else if (f.type === 'file') inner = '<input type="file" id="' + id + '" name="' + f.k + '" accept="' + esc(f.accept || '') + '"' + req + '>';
  else inner = '<input id="' + id + '" name="' + f.k + '" type="' + (f.type || 'text') + '" value="' + esc(val) + '"' + (f.type === 'number' ? ' step="any" inputmode="decimal"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + ' maxlength="' + (f.max || 200) + '"' + req + ro + '>';
  return '<label class="f' + cl + '"><span class="lt">' + esc(f.l) + (f.req ? '<span class="rq">*</span>' : '') + '</span>' + inner + (f.help ? '<span class="small muted" style="font-weight:400">' + esc(f.help) + '</span>' : '') + '</label>';
}
function optsHtml(opts, sel) { return opts.map(function (o) { var v = typeof o === 'object' ? o.v : o, l = typeof o === 'object' ? o.l : o; return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join(''); }
function setOpts(form, k, opts, sel) { var s = form.elements[k]; if (s) s.innerHTML = (s.dataset.noempty ? '' : '<option value="">— Seleccione —</option>') + optsHtml(opts, sel || ''); }
function formModal(o) {
  var v = o.values || {}, form = document.createElement('form'); form.className = 'grid'; form.noValidate = false;
  form.innerHTML = o.fields.map(function (f) { return fieldHtml(f, v); }).join('') + '<div class="err full" role="alert"></div>';
  var foot = document.createElement('div'); foot.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;width:100%';
  foot.innerHTML = '<button type="button" class="btn" data-c>Cancelar</button><button type="button" class="btn btn-primary" data-s>' + esc(o.submitText || 'Guardar') + '</button>';
  var m = modal({ title: o.title, sub: o.sub, icon: o.icon || (/^(nuev|registr|agreg|crear|añad)/i.test(o.title || '') ? 'plus' : 'edit'), body: form, foot: foot, size: o.size || (o.fields.length > 8 ? 'w' : '') });
  foot.querySelector('[data-c]').onclick = m.close;
  function collect() { var out = {}; o.fields.forEach(function (f) { if (f.type === 'html') return; if (f.type === 'geo') { out.LATITUD = form.elements.LATITUD.value.trim(); out.LONGITUD = form.elements.LONGITUD.value.trim(); return; } var el = form.elements[f.k]; if (!el) return; out[f.k] = f.type === 'checkbox' ? (el.checked ? 'SI' : 'NO') : (f.type === 'file' ? el.files[0] : el.value.trim()); }); return out; }
  async function submit() {
    var er = $('.err', form); er.textContent = '';
    if (!form.reportValidity()) return;
    var btn = foot.querySelector('[data-s]'); btn.disabled = true;
    try { var r = await o.onSubmit(collect(), m, form); if (r !== false) m.close(); } catch (e) { er.textContent = e.message || String(e); } finally { btn.disabled = false; }
  }
  foot.querySelector('[data-s]').onclick = submit;
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  o.fields.forEach(function (f) { if (f.onchange && form.elements[f.k]) form.elements[f.k].addEventListener('change', function () { f.onchange(form.elements[f.k].value, form); }); if (f.type === 'select' && f.noEmpty && form.elements[f.k]) form.elements[f.k].dataset.noempty = '1'; });
  if (form.querySelector('.geo')) bindGeo(form);
  if (o.after) o.after(form, m);
  return m;
}
function parseCoords(t) {
  t = String(t || '').trim(); var m = t.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/) || t.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/) || t.match(/[?&](?:q|ll|query)=(-?\d+(?:\.\d+)?)(?:,|%2C)\s*(-?\d+(?:\.\d+)?)/i) || t.match(/^(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null; var a = +m[1], b = +m[2]; return (Math.abs(a) <= 90 && Math.abs(b) <= 180) ? { lat: a, lng: b } : null;
}
function bindGeo(form) {
  var g = form.querySelector('.geo'), la = form.elements.LATITUD, lo = form.elements.LONGITUD, st = $('[data-geo=st]', g), mp = $('[data-geo=map]', g), gb = $('[data-geo=gps]', g), pa = $('[data-geo=paste]', g);
  function say(t, c) { st.textContent = t; st.style.color = c || ''; }
  function sync() { var a = parseFloat(la.value), b = parseFloat(lo.value), ok = isFinite(a) && isFinite(b); mp.hidden = !ok; if (ok) mp.href = 'https://www.google.com/maps?q=' + a + ',' + b; }
  function put(a, b) { la.value = (+a).toFixed(6); lo.value = (+b).toFixed(6); sync(); }
  la.addEventListener('input', sync); lo.addEventListener('input', sync); sync();
  if (la.value && lo.value) say('Ubicación guardada. Puedes actualizarla con el GPS.');
  gb.onclick = function () {
    if (!navigator.geolocation) { say('Este dispositivo o navegador no permite GPS. Pega un enlace de Google Maps abajo.', 'var(--danger,#dc2626)'); return; }
    gb.disabled = true; say('Obteniendo ubicación… permite el acceso cuando el navegador lo pida.');
    navigator.geolocation.getCurrentPosition(function (p) {
      gb.disabled = false; put(p.coords.latitude, p.coords.longitude);
      say('Ubicación capturada (precisión ±' + Math.round(p.coords.accuracy) + ' m).', 'var(--ok,#16a34a)');
    }, function (e) {
      gb.disabled = false;
      var msg = e.code === 1 ? 'Permiso de ubicación denegado. Actívalo en el navegador (o abre el sistema directamente en su enlace) o pega un enlace de Google Maps abajo.' : e.code === 3 ? 'Tardó demasiado en obtener la ubicación. Sal a un lugar abierto e intenta de nuevo.' : 'No se pudo obtener la ubicación. Pega un enlace de Google Maps abajo.';
      say(msg, 'var(--danger,#dc2626)');
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  };
  $('[data-geo=clr]', g).onclick = function () { la.value = ''; lo.value = ''; pa.value = ''; sync(); say('Ubicación quitada.'); };
  function fromPaste() { var c = parseCoords(pa.value); if (c) { put(c.lat, c.lng); say('Coordenadas tomadas del enlace.', 'var(--ok,#16a34a)'); } else if (pa.value.trim()) say('No se reconocieron coordenadas. Usa un enlace largo de Google Maps (con @lat,lng) o escribe «lat, lng».', 'var(--danger,#dc2626)'); }
  pa.addEventListener('change', fromPaste); pa.addEventListener('paste', function () { setTimeout(fromPaste, 0); });
}
function fileToB64(file) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1]); }; r.onerror = function () { rej(new Error('No se pudo leer el archivo')); }; r.readAsDataURL(file); }); }
function downloadB64(name, b64, mime) { var bin = atob(b64), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([arr], { type: mime })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
/* tablas con paginación */
function ListView(box, o) {
  var st = { page: 1, q: '', size: o.size || 20, rows: [], total: 0, sel: {} };
  box.innerHTML = '<div class="lv-bar"><span class="lv-s">' + ico('search') + '<input class="inp" placeholder="' + esc(o.searchPh || 'Buscar…') + '" data-q></span>' + (o.filters || '') + '<span class="grow"></span>' + (o.toolbar || '') + '</div><div data-body></div>';
  var body = $('[data-body]', box), qi = $('[data-q]', box), tm;
  qi.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { st.q = qi.value.trim(); st.page = 1; load(); }, 350); });
  $$('select,input[type=date]', box).forEach(function (el) { if (el !== qi) el.addEventListener('change', function () { st.page = 1; load(); }); });
  async function load() {
    body.innerHTML = '<div class="sk"></div><div class="sk"></div><div class="sk"></div>';
    try { var p = Object.assign({ page: st.page, size: st.size, q: st.q }, o.params ? o.params(box) : {}); var r = await api(o.action, p); st.rows = r.rows; st.total = r.total; draw(); }
    catch (e) { body.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
  }
  function draw() {
    if (!st.rows.length) { body.innerHTML = '<div class="lv-empty"><span class="lv-ei">' + ico('clipboard') + '</span><b>' + esc(o.empty || 'Sin registros') + '</b><span>' + (st.q ? 'No hay resultados para tu búsqueda. Prueba con otros términos o filtros.' : 'Cuando haya información se mostrará aquí.') + '</span></div>'; return; }
    var h = '<div class="tw"><table class="tbl"><thead><tr>' + (o.select ? '<th></th>' : '') + o.cols.map(function (c) { return '<th>' + esc(c.t) + '</th>'; }).join('') + (o.actions ? '<th>Acciones</th>' : '') + '</tr></thead><tbody>';
    st.rows.forEach(function (r, i) {
      h += '<tr>' + (o.select ? '<td class="noL">' + (o.select(r) ? '<input type="checkbox" data-sel="' + i + '"' + (st.sel[r[o.selKey]] ? ' checked' : '') + '>' : '') + '</td>' : '') + o.cols.map(function (c) { return '<td data-label="' + esc(c.t) + '">' + (c.f ? c.f(r) : esc(r[c.k])) + '</td>'; }).join('');
      if (o.actions) h += '<td class="noL"><div class="acts">' + o.actions(r).map(function (a) { return '<button class="btn btn-sm ' + (a[2] || '') + '" data-rk="' + a[1] + '" data-ri="' + i + '">' + a[0] + '</button>'; }).join('') + '</div></td>';
      h += '</tr>';
    });
    var from = (st.page - 1) * st.size + 1, to = Math.min(st.page * st.size, st.total);
    h += '</tbody></table></div><div class="pager"><span class="muted small">' + from + '–' + to + ' de ' + st.total + '</span><span class="row"><button class="btn btn-sm" data-pg="-1"' + (st.page <= 1 ? ' disabled' : '') + '>‹ Anterior</button><button class="btn btn-sm" data-pg="1"' + (to >= st.total ? ' disabled' : '') + '>Siguiente ›</button></span></div>';
    body.innerHTML = h;
    $$('[data-pg]', body).forEach(function (b) { b.onclick = function () { st.page += Number(b.dataset.pg); load(); }; });
    $$('[data-rk]', body).forEach(function (b) { b.onclick = function () { var fn = o.on && o.on[b.dataset.rk]; if (fn) fn(st.rows[Number(b.dataset.ri)], ctl); }; });
    $$('[data-sel]', body).forEach(function (b) { b.onchange = function () { var r = st.rows[Number(b.dataset.sel)]; if (b.checked) st.sel[r[o.selKey]] = r; else delete st.sel[r[o.selKey]]; if (o.onSelect) o.onSelect(st.sel); }; });
  }
  var ctl = { reload: load, st: st };
  load();
  return ctl;
}
function destroyCharts() { S.charts.forEach(function (c) { try { c.destroy(); } catch (e) {} }); S.charts = []; }
function mkChart(id, cfg) { var el = document.getElementById(id); if (!el || !window.Chart) return; var cs = getComputedStyle(document.documentElement); Chart.defaults.color = cs.getPropertyValue('--muted'); Chart.defaults.borderColor = cs.getPropertyValue('--border'); Chart.defaults.font.family = '"Plus Jakarta Sans",system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif'; Chart.defaults.plugins.legend.labels.usePointStyle = true; Chart.defaults.font.size = 11; Chart.defaults.elements.bar.borderRadius = 6; try { Chart.defaults.elements.arc.borderWidth = 0; Chart.overrides.doughnut.cutout = '70%'; Chart.defaults.elements.line.tension = .35; Chart.defaults.elements.point.radius = 3; Chart.defaults.plugins.tooltip.cornerRadius = 10; Chart.defaults.plugins.tooltip.padding = 10; } catch (e) {}  cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false }, cfg.options || {}); S.charts.push(new Chart(el, cfg)); }
function mdLite(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^(\s*)[-*] /gm, '$1• '); }
function waBtn(c, tipo, label, ctx) {
  if (!c) return '';
  return '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener noreferrer" data-keep data-act="waclick" data-tipo="' + tipo + '" data-lot="' + esc(ctx.lot || '') + '" data-proj="' + esc(ctx.proj || '') + '" href="' + esc(c[tipo === 'DISPONIBILIDAD' ? 'disponibilidad' : (tipo === 'VENDEDOR' ? 'vendedor' : 'contactar')]) + '">' + label + '</a>';
}
ACT.waclick = function (el) { api('publicClick', { tipo: el.dataset.tipo, idLote: el.dataset.lot, idProyecto: el.dataset.proj, sid: S.sid }, true).catch(function () {}); };

/* ====================================================================== sesión */
function logoutLocal() { S.token = ''; S.user = null; store('tk', null); destroyCharts(); renderPublic(); }
async function doLogout() { try { await api('logout', {}, true); } catch (e) {} logoutLocal(); }
async function restoreSession() {
  var tk = store('tk'); if (!tk) return false; S.token = tk;
  try { var r = await api('me', {}, true); S.user = r.user; S.avisoApp = r.aviso || null; return true; } catch (e) { S.token = ''; store('tk', null); return false; }
}
function renderLogin() {
  destroyCharts(); document.body.className = 'auth';
  var c = S.cfg || {}, blur = Number(c.blur); if (!(blur >= 0 && blur <= 30)) blur = 12;
  $('#app').innerHTML = '<div class="auth2" style="--blur:' + blur + 'px">' +
    (c.fondo ? '<div class="a-bg" style="background-image:' + esc(cssUrl(c.fondo)) + '"></div>' : '<div class="a-mesh"><i></i><i></i><i></i></div>') +
    '<div class="a-veil"></div><button class="btn btn-sm a-theme" data-act="theme" title="Modo claro/oscuro" aria-label="Modo claro/oscuro">🌓</button>' +
    '<div class="a-in"><section class="a-info"><div class="a-brand">' + brandHtml() + '</div><h2>' + esc(c.lema || 'Gestiona proyectos, ventas y comisiones en un solo lugar') + '</h2><p>' + esc(c.desc || '') + '</p><ul class="a-li"><li>🏗️ Control de proyectos, lotes y separaciones</li><li>🧾 Pagos y vouchers verificados</li><li>💵 Comisiones y liquidaciones al día</li></ul></section>' +
    '<section class="a-card"><div class="a-mark">' + (c.logo ? '<img class="lgimg" src="' + esc(c.logo) + '" alt="">' : logoMark()) + '</div><h3>' + esc(c.titulo || 'Bienvenido') + '</h3><p class="sub">' + esc(c.sub || 'Ingresa con tu correo y contraseña') + '</p>' +
    '<form id="lf" class="grid" style="grid-template-columns:1fr"><label class="f">Correo<input type="email" name="email" autocomplete="username" required placeholder="tu@correo.com"></label><label class="f">Contraseña<span class="pw"><input type="password" name="password" autocomplete="current-password" required placeholder="••••••••"><button type="button" class="pwb" data-act="pwtog" aria-label="Mostrar u ocultar contraseña">👁</button></span></label><div class="err" id="le"></div><button class="btn btn-primary btn-lg" type="submit">Ingresar</button><button class="btn btn-ghost" type="button" data-act="home">← Volver al catálogo</button></form></section></div>' +
    '<div class="a-foot">© ' + new Date().getFullYear() + ' ' + esc(c.empresa || '') + '</div></div>';
  $('#lf').onsubmit = async function (e) {
    e.preventDefault(); var f = e.target, b = $('button[type=submit]', f); b.disabled = true; $('#le').textContent = '';
    try { var r = await api('login', { email: f.email.value, password: f.password.value }); S.token = r.token; S.user = r.user; S.avisoApp = r.aviso || null; S.mustChange = r.mustChange; store('tk', r.token); enterApp(); }
    catch (er) { $('#le').textContent = er.message; } finally { b.disabled = false; }
  };
}
ACT.home = function () { renderPublic(); };
ACT.login = function () { renderLogin(); };
function changePwdDialog(force) {
  return formModal({ title: force ? 'Debe cambiar su contraseña temporal' : 'Cambiar contraseña', submitText: 'Cambiar', fields: [{ k: 'actual', l: 'Contraseña actual', type: 'password', req: 1, full: 1 }, { k: 'nueva', l: 'Nueva contraseña', type: 'password', req: 1, full: 1, help: 'Mínimo 8 caracteres, con letras y números' }, { k: 'rep', l: 'Repita la nueva contraseña', type: 'password', req: 1, full: 1 }],
    onSubmit: async function (v) { if (v.nueva !== v.rep) throw new Error('Las contraseñas no coinciden'); await api('changePassword', { actual: v.actual, nueva: v.nueva }); S.mustChange = false; toast('Contraseña actualizada', 'ok'); } });
}

/* ====================================================================== vista pública */
var PUB = { f: {}, page: 1, lotes: [], total: 0, proyectos: [] };
function pubFooter(yr) {
  var c = S.cfg || {}, e = c.emp || {}, nm = esc(c.empresa || ''), soc = [['fb', 'facebook', 'Facebook'], ['ig', 'instagram', 'Instagram'], ['tt', 'tiktok', 'TikTok'], ['yt', 'youtube', 'YouTube']].filter(function (x) { return e[x[0]]; });
  var col1 = '<div class="pf-c pf-brand"><div class="pf-logo">' + brandHtml() + '</div>' + (e.razon ? '<div class="small">' + esc(e.razon) + '</div>' : '') + (e.ruc ? '<div class="small">RUC ' + esc(e.ruc) + '</div>' : '') + '<div id="pfoot" class="small pf-pie"></div>' +
    (soc.length ? '<div class="pf-soc">' + soc.map(function (x) { return '<a href="' + esc(e[x[0]]) + '" target="_blank" rel="noopener" data-keep aria-label="' + x[2] + '">' + ico(x[1]) + '</a>'; }).join('') + '</div>' : '') + '</div>';
  var col2 = '<div class="pf-c"><b>Navegación</b><div class="small pf-l">' + [['ptop', 'Inicio'], ['phow', 'Cómo comprar'], ['pfeat', 'Proyectos'], ['pcal', 'Agenda tu visita'], ['pcontact', 'Contacto']].map(function (n) { return '<a href="#" data-act="pnav" data-t="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div></div>';
  var ct = (e.dir ? '<span>' + ico('pin') + esc(e.dir) + '</span>' : '') + (e.tel ? '<a href="tel:' + esc(String(e.tel).replace(/[^\d+]/g, '')) + '" data-keep>' + ico('phone') + esc(e.tel) + '</a>' : '') + (e.mail ? '<a href="mailto:' + esc(e.mail) + '" data-keep>' + ico('mail') + esc(e.mail) + '</a>' : '');
  var col3 = ct ? '<div class="pf-c"><b>Contacto</b><div class="small pf-l pf-ct">' + ct + '</div></div>' : '';
  var col4 = '<div class="pf-c"><b>Información legal</b><div class="small pf-l"><a href="#" data-act="legal" data-doc="datos">Tratamiento de datos personales</a><a href="#" data-act="legal" data-doc="com">Política de comunicaciones comerciales</a>' + (e.libro ? '<a href="' + esc(e.libro) + '" target="_blank" rel="noopener" data-keep class="pf-libro">' + ico('file') + ' Libro de Reclamaciones</a>' : '') + '</div></div>';
  return '<div class="pf-grid' + (col3 ? '' : ' n3') + '">' + col1 + col2 + col3 + col4 + '</div><div class="small pf-cp"><span>© ' + yr + ' ' + nm + '. Todos los derechos reservados.</span><span class="pf-cpl"><a href="#" data-act="legal" data-doc="datos">Datos personales</a><a href="#" data-act="legal" data-doc="com">Comunicaciones comerciales</a></span></div>';
}
/* Textos legales (plantilla según la Ley N.º 29733 de Protección de Datos Personales). Se completan con los datos de Configuración. */
function legalDocs() {
  var c = S.cfg || {}, e = c.emp || {}, nm = esc(e.razon || c.empresa || 'la empresa'), com = esc(c.empresa || ''), id = nm + (e.ruc ? ', con RUC ' + esc(e.ruc) : '') + (e.dir ? ', con domicilio en ' + esc(e.dir) : '');
  var canal = e.mail ? 'escribiendo al correo <b>' + esc(e.mail) + '</b>' : 'a través de nuestros canales de contacto', p = function (t) { return '<p>' + t + '</p>'; }, h = function (t) { return '<h4>' + t + '</h4>'; };
  return {
    datos: { t: 'Tratamiento de datos personales', b:
      p('En cumplimiento de la Ley N.º 29733, Ley de Protección de Datos Personales, y su Reglamento, te informamos cómo tratamos los datos que nos brindas en este sitio web.') +
      h('1. Responsable') + p('El responsable del tratamiento es ' + id + (com && com !== nm ? ' (' + com + ')' : '') + '.') +
      h('2. Datos que recopilamos') + p('Nombre, número de teléfono, correo electrónico (si lo indicas), el mensaje que escribas, el proyecto o lote de tu interés y la fecha u hora de visita que elijas.') +
      h('3. Finalidad') + p('Usamos tus datos para atender tu solicitud de información, contactarte por llamada o WhatsApp, coordinar y confirmar visitas a nuestros proyectos y hacer seguimiento a tu consulta. No los usamos para otros fines sin tu consentimiento.') +
      h('4. Almacenamiento y destinatarios') + p('Tus datos se guardan en un banco de datos de la empresa y solo acceden a ellos el personal y los asesores comerciales que atienden tu consulta. Para alojar la información usamos servicios tecnológicos de terceros (por ejemplo, Google), que pueden almacenar los datos fuera del Perú con medidas de seguridad adecuadas. No vendemos ni cedemos tus datos.') +
      h('Estadísticas de visitas') + p('Para conocer cuántas personas visitan la página y desde qué país, guardamos de forma anónima un identificador aleatorio de tu navegador, el país de la visita y el tipo de equipo. No guardamos tu dirección IP ni datos que te identifiquen.') +
      h('5. Plazo de conservación') + p('Conservamos tus datos mientras sean necesarios para atender tu solicitud y la relación comercial, o hasta que solicites su eliminación.') +
      h('6. Tus derechos') + p('Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO), así como revocar tu consentimiento, ' + canal + '. Si consideras que no fuiste atendido, puedes acudir a la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.') +
      h('7. Consentimiento') + p('Al marcar la casilla «He leído y acepto el Tratamiento de mis datos personales» declaras haber leído esta información y autorizas el tratamiento de tus datos para las finalidades indicadas.') },
    com: { t: 'Política para envío de comunicaciones comerciales', b:
      p('Esta autorización es <b>opcional</b>: puedes enviarnos tu consulta aunque no la aceptes.') +
      h('1. Qué te enviaremos') + p('Si la aceptas, ' + nm + ' podrá enviarte información sobre nuevos proyectos y lotes, promociones, precios, eventos y noticias de la empresa.') +
      h('2. Por qué medios') + p('Por llamada telefónica, WhatsApp, mensaje de texto (SMS) o correo electrónico, usando los datos que nos brindaste.') +
      h('3. Frecuencia y duración') + p('Te escribiremos de forma razonable y la autorización estará vigente hasta que la revoques.') +
      h('4. Cómo darte de baja') + p('Puedes revocar esta autorización en cualquier momento, sin costo, ' + canal + ' o respondiendo «BAJA» a nuestros mensajes. Dejaremos de enviarte comunicaciones comerciales.') +
      h('5. Tus datos') + p('El tratamiento de tus datos se rige por nuestra política de <a href="#" data-act="legal" data-doc="datos">Tratamiento de datos personales</a>.') }
  };
}
ACT.legal = function (el) {
  var d = legalDocs()[el.dataset.doc] || legalDocs().datos;
  var m = modal({ title: d.t, sub: (S.cfg && S.cfg.empresa) || '', body: '<div class="lg-doc">' + d.b + '</div>', foot: '<button class="btn btn-primary" data-x>Entendido</button>' });
  var x = $('[data-x]', m.el); if (x) x.onclick = m.close;
};

/* ===== Constancia de reserva de visita para el cliente (en pantalla; se puede imprimir o guardar en PDF) */
/* Selector de asesor (vendedor) para la visita: opcional; los nombres salen de los vendedores activos */
function aseSelect() { var a = (S.cfg && S.cfg.asesores) || []; return a.length ? '<label class="f"><span class="lt">Elige a tu asesor (opcional)</span><select name="idVendedor"><option value="">Cualquier asesor disponible</option>' + a.map(function (v) { return '<option value="' + esc(v.id) + '">' + esc(v.nombre) + '</option>'; }).join('') + '</select></label>' : ''; }
function visitProof(r, x) {
  if (!r || !r.codigo) return;
  var c = S.cfg || {}, e = c.emp || {}, row = function (k, v) { return v ? '<tr><td>' + k + '</td><td>' + v + '</td></tr>' : ''; };
  var body = '<div class="vp-card" id="vpcard"><div class="vp-hd"><div class="vp-brand">' + brandHtml() + '</div><div class="vp-tt"><small>Constancia de reserva de visita</small><b>N.º ' + esc(r.codigo) + '</b></div></div>' +
    '<div class="vp-st">' + ico('clock') + ' POR CONFIRMAR</div>' +
    '<table class="vp-tb">' + row('Fecha', esc(dLong(r.fecha))) + row('Horario', esc(r.todo ? 'Todo el día' : r.hi + ' a ' + r.hf)) + row('Proyecto', esc(r.proyecto || '')) + row('Lugar', esc(r.direccion || '')) + row('Tu asesor', esc(r.asesor || '')) + row('A nombre de', esc(x.nombre)) + row('Teléfono', esc(x.tel)) + row('Registrado', esc(fmtDate ? fmtDate(r.registrado || '') : (r.registrado || ''))) + '</table>' +
    '<p class="vp-nt">' + ico('phone') + '<span>Un asesor te llamará para <b>confirmar tu visita</b>. ' + (r.correoEnviado ? 'También te enviamos esta constancia a tu correo <b>' + esc(x.correo) + '</b>.' : 'Guarda esta constancia (descárgala en PDF o toma una captura de pantalla).') + '</span></p>' +
    (e.tel || e.mail ? '<p class="vp-ft">' + esc([c.empresa, e.tel, e.mail].filter(Boolean).join(' · ')) + '</p>' : '') + '</div>';
  var m = modal({ title: '¡Visita separada!', sub: 'Esta es tu constancia', body: body, foot: '<button class="btn" data-x>Cerrar</button><button class="btn btn-primary" data-pr>' + ico('download') + ' Descargar constancia (PDF)</button>' });
  $('[data-x]', m.el).onclick = m.close;
  $('[data-pr]', m.el).onclick = function () { try { visitProofPdf(r, x); } catch (z) { toast('No se pudo generar el PDF. Toma una captura de pantalla de tu constancia.', 'err'); } };
  PUB.lastProof = { r: r, x: x };
}
/* Constancia de visita en PDF: una sola hoja A5, dibujada en el navegador (mismo generador que el ticket de venta) */
function visitProofPdf(r, x) {
  var c = S.cfg || {}, e = c.emp || {}, W = 1240, H = 1754, M = 80, FF = getComputedStyle(document.body).fontFamily || 'sans-serif';
  var P = (getComputedStyle(document.body).getPropertyValue('--primary') || '').trim(); if (!/^#[0-9a-f]{6}$/i.test(P)) P = '#0f2a43';
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d');
  function t(s, xx, y, size, o) { o = o || {}; g.font = (o.w || 600) + ' ' + size + 'px ' + FF; g.fillStyle = o.col || '#1f2347'; g.textAlign = o.al || 'left'; g.textBaseline = 'alphabetic'; s = String(s || ''); if (o.max) { while (g.measureText(s).width > o.max && s.length > 3) s = s.slice(0, -2) + '…'; } g.fillText(s, xx, y); }
  function wrap(s, xx, y, size, max, lh, o) { o = o || {}; g.font = (o.w || 500) + ' ' + size + 'px ' + FF; var ws = String(s || '').split(' '), line = '', n = 0; ws.forEach(function (w) { var tt = line ? line + ' ' + w : w; if (g.measureText(tt).width > max && line) { t(line, xx, y + n * lh, size, o); n++; line = w; } else line = tt; }); if (line) { t(line, xx, y + n * lh, size, o); n++; } return n * lh; }
  function rr(xx, y, w, h, rad, fill) { g.beginPath(); g.moveTo(xx + rad, y); g.arcTo(xx + w, y, xx + w, y + h, rad); g.arcTo(xx + w, y + h, xx, y + h, rad); g.arcTo(xx, y + h, xx, y, rad); g.arcTo(xx, y, xx + w, y, rad); g.closePath(); g.fillStyle = fill; g.fill(); }
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  g.fillStyle = P; g.fillRect(0, 0, W, 300);
  t(c.empresa || 'Inmobiliaria', M, 120, 52, { w: 800, col: '#fff', max: W - 2 * M });
  if (c.slogan) t(c.slogan, M, 172, 30, { w: 500, col: 'rgba(255,255,255,.8)', max: W - 2 * M });
  t('CONSTANCIA DE RESERVA DE VISITA', M, 250, 30, { w: 800, col: '#ffd98a' });
  var y = 400;
  t('N.º de reserva', W / 2, y, 30, { w: 600, col: '#64748b', al: 'center' });
  t(r.codigo, W / 2, y + 66, 60, { w: 900, al: 'center' });
  rr(W / 2 - 220, y + 110, 440, 74, 37, '#fef3c7'); t('POR CONFIRMAR', W / 2, y + 160, 34, { w: 900, col: '#b45309', al: 'center' });
  y = 720;
  var rows = [['Fecha', dLong(r.fecha)], ['Horario', r.todo ? 'Todo el día' : r.hi + ' a ' + r.hf], ['Proyecto', r.proyecto], ['Lugar', r.direccion], ['Tu asesor', r.asesor], ['A nombre de', x.nombre], ['Teléfono', x.tel], ['Registrado', fmtDate(r.registrado || '')]].filter(function (q) { return q[1]; });
  rows.forEach(function (q) {
    t(q[0], M, y, 30, { w: 500, col: '#64748b' });
    var h = wrap(q[1], 440, y, 32, W - 440 - M, 42, { w: 800 });
    y += Math.max(h, 42) + 26; g.strokeStyle = '#e5e7eb'; g.lineWidth = 2; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(M, y - 42); g.lineTo(W - M, y - 42); g.stroke(); g.setLineDash([]);
  });
  y += 20; rr(M, y, W - 2 * M, 190, 24, '#f1f5f9');
  wrap('Un asesor te llamará para confirmar tu visita. Presenta esta constancia (impresa o en tu celular) el día de la visita. Si necesitas cambiar la fecha, comunícate con nosotros.', M + 40, y + 62, 30, W - 2 * M - 80, 42, { w: 600, col: '#334155' });
  var ft = [e.tel, e.mail, e.dir].filter(Boolean).join('  ·  ');
  g.fillStyle = P; g.fillRect(0, H - 120, W, 120);
  t(ft || (c.empresa || ''), W / 2, H - 52, 28, { w: 600, col: '#fff', al: 'center', max: W - 2 * M });
  var blob = pdfFromJpegs([canvasJpeg(cv)], 419.53, 595.28), name = 'Constancia_visita_' + r.codigo + '.pdf';
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  toast('Constancia descargada: ' + name, 'ok');
}
ACT.vproof = function () { if (PUB.lastProof) visitProof(PUB.lastProof.r, PUB.lastProof.x); };
function bindLead(app) {
  var f = $('#lead', app); if (!f) return;
  bindLeadDates(f);
  f.onsubmit = async function (e) {
    e.preventDefault(); var er = $('.err', f); er.textContent = '';
    var nombre = f.nombre.value.trim(), tel = f.telefono.value.trim();
    if (!nombre) { er.textContent = 'Ingresa tu nombre'; f.nombre.focus(); return; }
    if (tel.replace(/\D/g, '').length < 7) { er.textContent = 'Ingresa un teléfono válido'; f.telefono.focus(); return; }
    if (!f.ok.checked) { er.textContent = 'Acepta el Tratamiento de tus datos personales para continuar'; return; }
    var vf = f.vfecha ? f.vfecha.value : '', vh = f.vhora ? f.vhora.value : '';
    if (vf && !vh) { er.textContent = 'Elige la hora de tu visita (o deja «Sin fecha por ahora»)'; f.vhora.focus(); return; }
    var b = $('button[type=submit]', f); b.disabled = true;
    if (vf) { // con fecha: se registra en el calendario como «Por confirmar» y aparece de inmediato en la agenda
      var sl = vh.split('|');
      try {
        var cmail = f.correo.value.trim(), rr = await api('publicCalendarSubmit', { fecha: vf, todoElDia: 'NO', horaInicio: sl[0], horaFin: sl[1], nombre: nombre, telefono: tel, correo: cmail, idProyecto: f.idProyecto.value, idVendedor: f.idVendedor ? f.idVendedor.value : '', mensaje: 'Solicitud de información desde la portada', sid: S.sid });
        f.innerHTML = '<div class="lead-ok"><span>' + ico('check') + '</span><h3>¡Gracias, ' + esc(nombre.split(' ')[0]) + '!</h3><p>Separamos tu visita para el <b>' + esc(dLong(vf)) + '</b> de <b>' + esc(sl[0]) + '</b> a <b>' + esc(sl[1]) + '</b>.<br>Ya aparece en la agenda como «Por confirmar». Un asesor te llamará para confirmarla.</p><button type="button" class="btn btn-sm btn-primary vp-btn" data-act="vproof">' + ico('file-check') + ' Ver mi constancia</button> <button type="button" class="btn btn-sm" data-act="pnav" data-t="pcal">' + ico('calendar') + ' Ver en la agenda</button></div>';
        visitProof(rr, { nombre: nombre, tel: tel, correo: cmail });
        if (PUB.cal) PUB.cal.reload(); refreshLeadDates();
      } catch (x) { er.textContent = x.message || 'No se pudo enviar. Intenta de nuevo.'; b.disabled = false; refreshLeadDates(); if (PUB.cal) PUB.cal.reload(); }
      return;
    }
    try { await apiRaw('publicInquiry', { nombre: nombre, telefono: tel, correo: f.correo.value.trim(), idProyecto: f.idProyecto.value, mensaje: 'Solicitud de información desde la portada' }); f.innerHTML = '<div class="lead-ok"><span>' + ico('check') + '</span><h3>¡Gracias, ' + esc(nombre.split(' ')[0]) + '!</h3><p>Recibimos tu solicitud. Un asesor te contactará pronto.</p></div>'; }
    catch (x) { er.textContent = x.message || 'No se pudo enviar. Intenta de nuevo.'; b.disabled = false; }
  };
}
function bindLeadDates(f) { if (!f || !f.vfecha) return; f.vfecha.onchange = drawLeadHours; if (f.idProyecto) f.idProyecto.addEventListener('change', drawLeadDates); }
function fillLead() { var sel = $('#lead select[name=idProyecto]'); if (!sel || sel.dataset.f === String(PUB.proyectos.length)) return; sel.dataset.f = PUB.proyectos.length; sel.innerHTML = '<option value="">Cualquiera</option>' + PUB.proyectos.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nombre) + '</option>'; }).join(''); }
/* ===== Banner de portada (lo configura el administrador en Configuración → Banner de portada) ===== */
/* Paisaje natural por defecto (cerros, árboles y sol) cuando no se sube imagen de fondo */
var SKYLINE = (function () {
  function pine(x, y, h, o) { var w = h * .42; return '<g opacity="' + o + '"><rect x="' + (x - h * .03) + '" y="' + (y - h * .16) + '" width="' + (h * .06) + '" height="' + (h * .16) + '" fill="rgba(255,255,255,.5)"/><path d="M' + x + ' ' + (y - h) + 'L' + (x + w * .55) + ' ' + (y - h * .55) + 'H' + (x + w * .32) + 'L' + (x + w * .75) + ' ' + (y - h * .2) + 'H' + (x - w * .75) + 'L' + (x - w * .32) + ' ' + (y - h * .55) + 'H' + (x - w * .55) + 'Z" fill="rgba(255,255,255,.55)"/></g>'; }
  function tree(x, y, h, o) { var r = h * .3; return '<g opacity="' + o + '"><rect x="' + (x - h * .035) + '" y="' + (y - h * .42) + '" width="' + (h * .07) + '" height="' + (h * .42) + '" fill="rgba(255,255,255,.5)"/><circle cx="' + x + '" cy="' + (y - h * .62) + '" r="' + r + '" fill="rgba(255,255,255,.5)"/><circle cx="' + (x - r * .7) + '" cy="' + (y - h * .5) + '" r="' + (r * .7) + '" fill="rgba(255,255,255,.45)"/><circle cx="' + (x + r * .72) + '" cy="' + (y - h * .52) + '" r="' + (r * .75) + '" fill="rgba(255,255,255,.45)"/></g>'; }
  var t = '';
  [[330, 300, 70, .35], [372, 296, 52, .3], [455, 286, 80, .38], [500, 290, 58, .32], [560, 280, 74, .36]].forEach(function (p) { t += pine(p[0], p[1], p[2], p[3]); });
  [[250, 352, 92, .55], [300, 360, 70, .5], [520, 350, 100, .6], [575, 362, 76, .5]].forEach(function (p) { t += tree(p[0], p[1], p[2], p[3]); });
  [[160, 392, 120, .7], [430, 396, 96, .62]].forEach(function (p) { t += pine(p[0], p[1], p[2], p[3]); });
  return '<svg class="bnr-sky" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' +
    '<circle cx="470" cy="120" r="46" fill="var(--bnr-acc2)" opacity=".55"/><circle cx="470" cy="120" r="80" fill="var(--bnr-acc2)" opacity=".08"/>' +
    '<path d="M380 70q8-6 16 0q8-6 16 0" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linecap="round"/><path d="M415 90q6-5 12 0q6-5 12 0" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M0 270Q120 200 240 245T470 220T600 235V420H0Z" fill="rgba(255,255,255,.06)"/>' +
    '<path d="M0 320Q140 255 300 300T600 280V420H0Z" fill="rgba(170,230,190,.10)"/>' +
    t +
    '<path d="M0 380Q160 340 330 372T600 360V420H0Z" fill="rgba(170,230,190,.16)"/>' +
    '<path d="M60 404h170M90 398v14M140 397v14M190 396v14" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '</svg>';
})();
/* Fondo del banner: una imagen, o carrusel si hay 2 o más (con efecto de transición elegido por el administrador) */
var BNR_FX = { KENBURNS: 'kb', FUNDIDO: 'fd', DESLIZAR: 'sl', ZOOM: 'zm' };
function bannerBgHtml(bn) {
  var fs = (bn.fondos && bn.fondos.length) ? bn.fondos : (bn.fondo ? [bn.fondo] : []);
  if (!fs.length) return SKYLINE;
  if (fs.length === 1) return '<div class="bnr-bg" style="background-image:' + esc(cssUrl(fs[0])) + '"></div>';
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, fx = rm ? 'fd' : (BNR_FX[bn.efecto] || 'kb'), iv = Math.min(20, Math.max(3, Number(bn.intervalo) || 6));
  return '<div class="bnr-sl fx-' + fx + '" style="--dur:' + iv + 's" aria-hidden="true">' + fs.map(function (u, i) { return '<div class="bnr-s' + (i ? '' : ' on mv') + '"' + (i ? ' data-bg="' + esc(u) + '"' : ' style="background-image:' + esc(cssUrl(u)) + '"') + '></div>'; }).join('') + '</div>' +
    '<div class="bnr-nav"' + (bn.video ? ' hidden' : '') + '><button type="button" data-bd="-1" aria-label="Imagen anterior">' + ico('arrow-left') + '</button><span class="bnr-pg">' + fs.map(function (u, i) { return '<button type="button" data-bi="' + i + '" aria-label="Ver imagen ' + (i + 1) + ' de ' + fs.length + '"><i></i></button>'; }).join('') + '</span><button type="button" data-bd="1" aria-label="Imagen siguiente">' + ico('arrow-right') + '</button><button type="button" data-bp aria-label="Pausar carrusel">' + ico('pause') + '</button></div>';
}
function bannerSlider() {
  var sl = $('.bnr-sl'), nav = $('.bnr-nav'); if (!sl || sl.dataset.on) return;
  if ($('.bnr-vid')) return; // hay video: el carrusel queda quieto detrás (se activa si el video falla)
  sl.dataset.on = '1'; if (nav) nav.hidden = false;
  var ss = $$('.bnr-s', sl), bars = nav ? $$('.bnr-pg button', nav) : [], n = ss.length, i = 0, tm = null, busy = false;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, paused = rm, dur = (parseFloat(sl.style.getPropertyValue('--dur')) || 6) * 1000;
  function load(k, cb) { var s = ss[k]; if (!s || !s.dataset.bg) return cb && cb(!!s); var u = s.dataset.bg, im = new Image(); im.onload = function () { s.style.backgroundImage = cssUrl(u); delete s.dataset.bg; cb && cb(true); }; im.onerror = function () { cb && cb(false); }; im.src = u; }
  function drop(k) {
    ss[k].remove(); if (bars[k]) bars[k].remove(); ss.splice(k, 1); bars.splice(k, 1); n--; if (k < i) i--;
    try { console.warn('Banner: no se pudo cargar una imagen del carrusel'); } catch (e) {}
    if (n < 2) { clearTimeout(tm); if (nav) nav.remove(); if (!n) sl.outerHTML = SKYLINE; else { ss[0].classList.add('on'); } return false; }
    return true;
  }
  function bar() {
    sl.classList.toggle('paused', paused); if (!nav) return; nav.classList.toggle('paused', paused);
    var pb = $('[data-bp]', nav); pb.innerHTML = ico(paused ? 'play' : 'pause'); pb.setAttribute('aria-label', paused ? 'Reproducir carrusel' : 'Pausar carrusel');
    bars.forEach(function (b, j) { b.classList.remove('on'); b.classList.toggle('done', j < i); }); if (bars[i]) { void bars[i].offsetWidth; bars[i].classList.add('on'); }
  }
  function schedule() { clearTimeout(tm); bar(); if (!paused && !document.hidden) tm = setTimeout(function () { go(i + 1, 1); }, dur); }
  function show(k, dir) {
    var a = ss[i], b = ss[k];
    sl.classList.toggle('rev', dir < 0); b.classList.remove('mv', 'out'); void b.offsetWidth;
    a.classList.remove('on'); a.classList.add('out'); b.classList.add('on', 'mv');
    setTimeout(function () { if (!a.classList.contains('on')) a.classList.remove('out', 'mv'); }, 1900);
    i = k; schedule(); load((i + 1) % n);
  }
  function go(k, dir) {
    if (busy || n < 2 || !sl.isConnected) return; k = (k + n) % n; if (k === i) return schedule();
    busy = true; load(k, function (ok) { busy = false; if (!sl.isConnected) return; if (!ok) { if (drop(k)) go(dir < 0 ? k - 1 : k, dir); return; } show(k, dir); });
  }
  if (nav) nav.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-bp')) { paused = !paused; return schedule(); }
    if (b.dataset.bd) return go(i + Number(b.dataset.bd), Number(b.dataset.bd));
    if (b.dataset.bi) { var k = bars.indexOf(b); if (k >= 0) go(k, k < i ? -1 : 1); }
  });
  var box = sl.closest('.bnr-in'), x0 = null, y0 = 0; // deslizar con el dedo en el celular
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (sl.isConnected) schedule(); });
  load(1); schedule();
}
/* Video de fondo del banner: archivo MP4/WEBM (Dropbox u otro enlace directo) o YouTube, sin sonido y en bucle */
function bannerVidHtml(bn) {
  var v = bn && bn.video; if (!v || (!v.yt && !v.src)) return '';
  var lay = v.yt ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.yt) + '?autoplay=1&mute=1&loop=1&playlist=' + esc(v.yt) + '&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3&fs=0&enablejsapi=1" allow="autoplay; encrypted-media" title="Video de fondo" tabindex="-1" aria-hidden="true"></iframe>'
    : '<video muted loop playsinline preload="auto" aria-hidden="true"' + (bn.fondo ? ' poster="' + esc(bn.fondo) + '"' : '') + '><source src="' + esc(v.src) + '"></video>';
  return '<div class="bnr-vid' + (v.yt ? ' yt' : '') + '">' + lay + '</div><button type="button" class="bnr-vp" aria-label="Pausar video">' + ico('pause') + '</button>';
}
function bannerVideo() {
  var box = $('.bnr-vid'), bt = $('.bnr-vp'); if (!box) return;
  var bn = (S.cfg && S.cfg.banner) || {}, rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, playing = !rm;
  function drop(warn) { box.remove(); if (bt) bt.remove(); bannerSlider(); if (warn) bnrWarn('el video', (bn.video && (bn.video.src || 'YouTube ' + bn.video.yt)) || ''); }
  function setBtn() { if (!bt) return; bt.innerHTML = ico(playing ? 'pause' : 'play'); bt.setAttribute('aria-label', playing ? 'Pausar video' : 'Reproducir video'); }
  var vid = $('video', box), fr = $('iframe', box);
  if (vid) {
    vid.muted = true; vid.defaultMuted = true;
    vid.addEventListener('playing', function () { box.classList.add('on'); }, { once: true });
    var src = $('source', vid); if (src) src.addEventListener('error', function () { drop(true); });
    vid.addEventListener('error', function () { drop(true); });
    if (rm) { vid.addEventListener('loadeddata', function () { box.classList.add('on'); }, { once: true }); vid.load(); }
    else { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { playing = false; setBtn(); box.classList.add('on'); }); }
    if (bt) bt.onclick = function () { if (vid.paused) { vid.play(); playing = true; } else { vid.pause(); playing = false; } setBtn(); };
  } else if (fr) {
    if (rm) return drop(false); // con «reducir movimiento» se deja solo la imagen
    var fit = function () { if (!box.isConnected) return window.removeEventListener('resize', fit); var w = box.clientWidth, h = box.clientHeight, iw = w, ih = w * 9 / 16; if (ih < h) { ih = h; iw = h * 16 / 9; } fr.style.width = Math.ceil(iw * 1.18) + 'px'; fr.style.height = Math.ceil(ih * 1.18) + 'px'; };
    fit(); window.addEventListener('resize', fit);
    fr.addEventListener('load', function () { setTimeout(function () { box.classList.add('on'); }, 1600); }, { once: true });
    if (bt) bt.onclick = function () { playing = !playing; try { fr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: playing ? 'playVideo' : 'pauseVideo', args: [] }), '*'); } catch (e) {} setBtn(); };
  }
  setBtn();
}
/* ===== Video vertical tipo «historia»: burbuja flotante + reproductor vertical a pantalla completa ===== */
function storyBubble() {
  var old = $('#story'); if (old) old.remove();
  var h = ((S.cfg && S.cfg.banner) || {}).historia; if (!h || (!h.src && !h.yt)) return;
  try { if (sessionStorage.getItem('story_x') === '1') return; } catch (e) {}
  var b = document.createElement('div'); b.id = 'story'; b.className = 'story'; b.setAttribute('data-noico', '');
  var thumb = h.yt ? '<img src="https://i.ytimg.com/vi/' + esc(h.yt) + '/hqdefault.jpg" alt="">' : '<video src="' + esc(h.src) + '#t=0.5" muted playsinline loop autoplay preload="metadata" aria-hidden="true"></video>';
  b.innerHTML = '<button type="button" class="st-open" data-act="story" aria-label="Ver video: ' + esc(h.texto) + '"><span class="st-ring"><span class="st-in">' + thumb + '</span><span class="st-play">' + ico('play') + '</span></span><span class="st-tx">' + esc(h.texto) + '</span></button><button type="button" class="st-x" aria-label="Ocultar video">' + ico('x') + '</button>';
  document.body.appendChild(b);
  $('.st-x', b).onclick = function () { b.remove(); try { sessionStorage.setItem('story_x', '1'); } catch (e) {} };
  var v = $('video', b); if (v) { v.muted = true; var pr = v.play && v.play(); if (pr && pr.catch) pr.catch(function () {}); v.addEventListener('error', function () { b.remove(); }); }
}
ACT.story = function () {
  var h = ((S.cfg && S.cfg.banner) || {}).historia, bn = (S.cfg && S.cfg.banner) || {}; if (!h) return;
  var ov = document.createElement('div'); ov.className = 'stv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', h.texto);
  var media = h.yt ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(h.yt) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=' + esc(h.yt) + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="' + esc(h.texto) + '"></iframe>'
    : '<video src="' + esc(h.src) + '" playsinline autoplay loop preload="auto"></video><div class="stv-bar"><i></i></div><button type="button" class="stv-snd" aria-label="Activar sonido">' + ico('headphones') + '</button>';
  var wa = bn.wa && bn.qr ? '<a class="btn btn-wa" href="' + esc(bn.qr) + '" target="_blank" rel="noopener" data-keep>' + ico('chat') + ' Escríbenos por WhatsApp</a>' : '';
  ov.innerHTML = '<div class="stv-box" data-noico><div class="stv-media">' + media + '</div><div class="stv-top"><b>' + esc((S.cfg && S.cfg.empresa) || '') + '</b><span>' + esc(h.texto) + '</span><button type="button" class="stv-x" aria-label="Cerrar video">' + ico('x') + '</button></div><div class="stv-cta">' + wa + '<button type="button" class="btn btn-primary" data-act="stvproj">' + ico('map') + ' Ver proyectos</button></div></div>';
  document.body.appendChild(ov); document.body.classList.add('modal-open');
  function close() { document.removeEventListener('keydown', key); var vv = $('video', ov); if (vv) vv.pause(); ov.remove(); if (!document.querySelector('.ov,.pfs')) document.body.classList.remove('modal-open'); }
  function key(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', key); $('.stv-x', ov).onclick = close; ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  ov.close = close;
  var v = $('video', ov);
  if (v) {
    var bar = $('.stv-bar i', ov), snd = $('.stv-snd', ov);
    function sync() { snd.classList.toggle('off', v.muted); snd.setAttribute('aria-label', v.muted ? 'Activar sonido' : 'Silenciar'); }
    v.muted = false; var pr = v.play(); if (pr && pr.catch) pr.catch(function () { v.muted = true; v.play(); sync(); }); // si el navegador no deja sonar, empieza en silencio
    v.addEventListener('timeupdate', function () { if (v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; });
    v.addEventListener('click', function () { if (v.paused) v.play(); else v.pause(); });
    v.addEventListener('error', function () { $('.stv-media', ov).innerHTML = '<div class="stv-err">No se pudo cargar el video.</div>'; });
    snd.onclick = function (e) { e.stopPropagation(); v.muted = !v.muted; if (!v.muted && v.paused) v.play(); sync(); }; sync();
  }
};
ACT.stvproj = function () { var o = $('.stv'); if (o && o.close) o.close(); var t = document.getElementById('pfeat'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
var SUNARP_LOGO = 'data:image/png;base64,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';
function bannerHtml(calOn) {
  var c = S.cfg || {}, bn = c.banner || {}, e = c.emp || {}, soc = [['fb', 'facebook'], ['ig', 'instagram'], ['tt', 'tiktok'], ['yt', 'youtube']].filter(function (x) { return e[x[0]]; });
  var qt = String(bn.qrTexto || 'ESCRÍBENOS AHORA').trim().split(/\s+/), qLast = qt.length > 1 ? qt.pop() : '', web = (location.hostname && !/script\.google|googleusercontent/.test(location.hostname)) ? location.hostname : '';
  var contact = e.tel || e.mail; // ya no se muestra la dirección de la página (vercel.app) en el banner
  return '<section class="bnr" id="ptop"><div class="bnr-in' + (bn.persona ? ' has-p' : '') + '" data-noico>' +
    bannerBgHtml(bn) + bannerVidHtml(bn) + '<div class="bnr-veil"></div>' +
    '<div class="bnr-txt"><div class="bnr-top">' + (c.slogan ? '<span class="bnr-kick"><i>' + ico('home') + '</i>' + esc(c.slogan) + '</span>' : '') + '<span class="bnr-sun" title="Lotes inscritos en SUNARP"><small>Inscrito en</small><img src="' + SUNARP_LOGO + '" alt="SUNARP" width="72" height="40"></span><span class="bnr-sun bnr-tit" title="Cada lote con su propia partida"><i>' + ico('file-check') + '</i><span><small>Título</small><b>Independizado</b></span></span></div>' +
      '<h1><span class="l1">' + esc(bn.l1 || 'ENCUENTRA TU') + '</span><span class="l2">' + esc(bn.l2 || 'TERRENO') + '</span><span class="l3">' + esc(bn.l3 || 'IDEAL') + '</span></h1>' +
      '<p>' + esc(bn.texto || '') + '</p>' +
      '<div class="bnr-cta"><button type="button" class="btn btn-primary btn-lg" data-act="pnav" data-t="pfeat">' + ico('map') + ' Ver proyectos y lotes</button>' + (calOn ? '<button type="button" class="btn btn-lg bnr-b2" data-act="pnav" data-t="pcal">' + ico('calendar') + ' Agendar visita</button>' : '<button type="button" class="btn btn-lg bnr-b2" data-act="pnav" data-t="pcontact">' + ico('chat') + ' Recibir información</button>') + '</div>' +
      (soc.length || contact ? '<div class="bnr-soc">' + soc.map(function (x) { return '<a href="' + esc(e[x[0]]) + '" target="_blank" rel="noopener" data-keep aria-label="' + x[1] + '">' + ico(x[1]) + '</a>'; }).join('') + (contact ? '<span>' + esc(contact) + '</span>' : '') + '</div>' : '') +
    '</div>' +
    (function () { // personas a la derecha (recortadas o con marco), con brillo e insignias de confianza
      var nm = bn.pnombre ? esc(bn.pnombre) : '', fr = bn.estilo !== 'RECORTE';
      if (!bn.persona) return '<div class="bnr-per nop"></div>';
      var sl = bn.sellos || {}, chips = '<span class="bnr-chip c1"><i>' + ico(sl.sunarp ? 'shield' : 'pin') + '</i>' + (sl.sunarp ? 'Registrado en SUNARP' : 'Ubicación verificable') + '</span><span class="bnr-chip c2"><i>' + ico('file-check') + '</i>' + (sl.indep ? 'Título independizado' : 'Documentos en regla') + '</span><button type="button" class="bnr-point" data-act="pnav" data-t="pfeat" aria-label="Ver nuestros proyectos"><span class="bp-ar">' + ico('arrow-left') + '</span><span><small>¡Mira aquí!</small>Nuestros proyectos</span></button>';
      return '<div class="bnr-per ' + (fr ? 'frame' : 'cut') + '"><span class="bnr-glow"></span>' + (fr ? '<figure class="bnr-fr"><img src="' + esc(bn.persona) + '" alt="' + (nm || 'Asesores inmobiliarios') + '">' + (nm ? '<figcaption>' + nm + '</figcaption>' : '') + '</figure>'
        : '<img class="bnr-cut" src="' + esc(bn.persona) + '" alt="' + (nm || 'Asesores inmobiliarios') + '">' + (nm ? '<span class="bnr-tag">' + nm + '</span>' : '')) + chips + '</div>';
    })() +
    (bn.qr ? '<a class="bnr-qr" href="' + esc(bn.qr) + '" target="_blank" rel="noopener" data-keep aria-label="' + (bn.wa ? 'Escríbenos por WhatsApp' : 'Abrir enlace') + '"><span class="bnr-code"><span class="sk" style="width:100%;height:100%;margin:0"></span></span><span class="bnr-qt"><small>' + (bn.wa ? 'Escanea o toca · WhatsApp' : 'Escanea o toca aquí') + '</small><span>' + esc(qt.join(' ')) + '</span>' + (qLast ? '<b>' + esc(qLast) + '</b>' : '') + '</span></a>' : '') +
    '</div>' +
    '<div class="bnr-bar"><div class="sbox"><span class="sic">🔍</span><input class="inp" id="hq" placeholder="Busca por proyecto o distrito"><button class="btn btn-primary btn-lg" id="hgo">Buscar</button></div><div class="hstats" id="pstats"></div></div></section>';
}
/* Código QR dibujado en el navegador (librería qrcode-generator, MIT) */
var QR_LIB = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js', _qrP = null;
function loadQrLib() {
  if (window.qrcode) return Promise.resolve();
  if (!_qrP) { _qrP = new Promise(function (res, rej) { var sc = document.createElement('script'); sc.src = QR_LIB; sc.onload = res; sc.onerror = function () { rej(new Error('No se pudo cargar el generador de QR')); }; document.head.appendChild(sc); }); _qrP.catch(function () { _qrP = null; }); }
  return _qrP;
}
function qrSvg(text) {
  var q = window.qrcode(0, 'M'); q.addData(String(text)); q.make();
  var n = q.getModuleCount(), m = 2, d = '';
  for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + (c + m) + ' ' + (r + m) + 'h1v1h-1z';
  return '<svg viewBox="0 0 ' + (n + m * 2) + ' ' + (n + m * 2) + '" shape-rendering="crispEdges" role="img" aria-label="Código QR"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#0b1624"/></svg>';
}
function bnrWarn(what, url) {
  try { console.warn('Banner: no se pudo cargar ' + what + ': ' + url); } catch (e) {}
  if (S.user && S.user.ROL === 'ADMIN') toast('No se pudo cargar ' + what + ' del banner. Revise el enlace en Configuración → Banner de portada: el archivo debe ser público y ser una imagen (JPG, PNG o WEBP).', 'err');
}
function checkBannerImgs() {
  var bn = (S.cfg && S.cfg.banner) || {};
  if (bn.fondo && $('.bnr-bg')) { var t = new Image(); t.onerror = function () { var g = $('.bnr-bg'); if (g) g.outerHTML = SKYLINE; bnrWarn('la imagen de fondo', bn.fondo); }; t.src = bn.fondo; }
  var pi = $('.bnr-per img'); if (!pi) return;
  function fail() { var per = pi.closest('.bnr-per'); if (per) { per.className = 'bnr-per nop'; per.innerHTML = ''; } bnrWarn('la foto de las personas', bn.persona); }
  if (pi.complete && !pi.naturalWidth) fail(); else pi.addEventListener('error', fail, { once: true });
}
async function drawBannerQr() {
  var box = $('.bnr-code'), bn = (S.cfg && S.cfg.banner) || {}; if (!box || !bn.qr) return;
  try { await loadQrLib(); if (window.qrcode.stringToBytesFuncs && window.qrcode.stringToBytesFuncs['UTF-8']) window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8']; if (box.isConnected) box.innerHTML = qrSvg(bn.qr); }
  catch (e) { var q = $('.bnr-qr'); if (q) q.classList.add('noqr'); }
}
async function renderPublic() {
  destroyCharts(); document.body.className = 'pub';
  var app = $('#app'), yr = new Date().getFullYear();
  var calOn = ((S.cfg && S.cfg.cal) || {}).on !== false;
  // Menú en el mismo orden que la página: el visitante sigue un camino claro de 4 pasos
  var NAV = [['ptop', 'Inicio'], ['phow', 'Cómo comprar'], ['pfeat', 'Proyectos'], ['pplan', 'Plano'], ['pcal', 'Agenda tu visita'], ['pcontact', 'Contacto']];
  function navBtns() { return NAV.map(function (n) { return '<button type="button" data-act="pnav" data-t="' + n[0] + '"' + (n[0] === 'pplan' || n[0] === 'pcal' ? ' class="hide"' : '') + '>' + n[1] + '</button>'; }).join(''); }
  var STEPS = [['1', 'Conoce los proyectos', 'Mira fotos, ubicación en el mapa y precios desde.', 'pfeat', 'Ver proyectos'], ['2', 'Elige tu lote', 'Toca un lote en el plano del proyecto o en «Ver proyecto».', 'pfeat', 'Ver lotes'],
    calOn ? ['3', 'Agenda tu visita', 'Elige el día y la hora para conocer el terreno.', 'pcal', 'Agendar visita'] : ['3', 'Consulta con un asesor', 'Resolvemos tus dudas y te acompañamos a ver el terreno.', 'pcontact', 'Contactar'],
    ['4', 'Separa y compra', 'Separas tu lote, pagas con voucher validado y firmas tu contrato.', 'pcontact', 'Hablar con un asesor']];
  app.innerHTML = pubTopBar() + '<header class="pub-h"><div class="pub-in"><div class="logo">' + brandHtml() + '</div>' +
    '<nav class="pnav" aria-label="Secciones">' + navBtns() + '</nav><span class="grow"></span>' +
    '<button class="btn btn-sm btn-ghost" data-act="theme" title="Modo claro/oscuro" aria-label="Modo claro/oscuro">🌓</button>' + (S.user ? '<button class="btn btn-sm btn-primary ph-btn" data-act="gopanel" aria-label="Mi panel">📊 <span class="lbl">Mi panel</span></button>' : '<button class="btn btn-sm btn-primary ph-btn" data-act="login" aria-label="Ingresar">👤 <span class="lbl">Ingresar</span></button>') +
    '<button type="button" class="btn btn-sm pmb" data-act="pmenu" aria-label="Abrir menú" aria-expanded="false">☰</button></div><nav class="pmn hide" aria-label="Menú">' + navBtns() + '</nav></header>' +
    bannerHtml(calOn) +
    ubicHtml() +
    '<section class="how" id="phow"><div class="how-in"><div class="sec-h" style="margin:0 0 22px"><div><span class="eyebrow dark">Cómo comprar</span><h2>Tu terreno en 4 pasos</h2><p class="muted">Toca un paso para ir directo a esa parte de la página.</p></div></div><div class="steps">' +
    STEPS.map(function (x) { return '<button type="button" class="st st-l" data-act="pnav" data-t="' + x[3] + '"><span class="n">' + x[0] + '</span><b>' + x[1] + '</b><p>' + x[2] + '</p><span class="st-go">' + x[4] + ' →</span></button>'; }).join('') + '</div></div></section>' +
    '<div class="wrap"><section id="pfeat"></section>' +
    '<section id="pcat" hidden><div class="sec-h"><div><span class="eyebrow dark">Paso 2 · Elige tu lote</span><h2>Lotes disponibles</h2><p class="muted">Usa los filtros para encontrar el lote según tu presupuesto. Toca «Ver ficha» para ver fotos, medidas y ubicación.</p></div></div><button type="button" class="pcat-tg" id="pcat_tg" data-act="pcattg" aria-expanded="false" aria-controls="pcatb"><span class="pcat-ic">' + ico('grid') + '</span><span class="pcat-tx"><b>Ver todos los lotes</b><small id="pcat_sub">Con filtros por precio, área y estado</small></span><span class="pcat-ar">' + ico('arrow-right') + '</span></button><div class="pcat-body" id="pcatb" hidden><div class="fpanel card"><div class="filters" id="pfil"></div></div><div class="pres" id="pres"></div><div id="plots"></div><div class="center" style="margin:18px"><button class="btn btn-lg" id="pmore">Cargar más lotes</button></div><div class="center" style="margin:4px 0 8px"><button type="button" class="btn" data-act="pcattg">' + ico('arrow-left') + ' Ocultar lotes</button></div></div></section>' +
    '<section id="pplan"></section><section id="pcal"></section></div>' +
    '<section class="cta" id="pcontact"><div class="cta-in' + (calOn ? '' : ' cta-g') + '"><div class="cta-l"><span class="eyebrow">Paso 4 · Separa y compra</span><h2>¿Listo para separar tu lote?</h2><p>' + (calOn ? 'Escríbenos por WhatsApp, agenda tu visita o pide información. Un asesor te acompaña con la separación, el pago y el contrato.' : 'Déjanos tus datos o escríbenos. Un asesor te ayudará con la separación, el pago y el contrato según tu presupuesto.') + '</p><div id="pcta" class="row"' + (calOn ? ' style="justify-content:center"' : '') + '><button class="btn btn-primary btn-lg" data-act="pnav" data-t="pfeat">Ver proyectos y lotes</button></div>' + (calOn ? '<button type="button" class="cta-lk" data-act="pinfo">' + ico('chat') + ' ¿Solo quieres información? Déjanos tus datos</button>' : '') + '</div>' +
    (calOn ? '' : '<form class="lead" id="lead" novalidate><h3>' + (calOn ? 'Recibe información o agenda tu visita' : 'Quiero recibir información') + '</h3><p class="small muted">Déjanos tus datos y un asesor te contactará.</p>' +
    '<label class="f"><span class="lt">Nombre completo <span class="rq">*</span></span><input name="nombre" maxlength="100" autocomplete="name" required></label>' +
    '<div class="two"><label class="f"><span class="lt">Teléfono <span class="rq">*</span></span><input name="telefono" type="tel" maxlength="20" autocomplete="tel" inputmode="tel" required></label><label class="f"><span class="lt">Correo</span><input name="correo" type="email" maxlength="100" autocomplete="email" placeholder="Para enviarte tu constancia"></label></div>' +
    '<label class="f"><span class="lt">Proyecto de interés</span><select name="idProyecto"><option value="">Cualquiera</option></select></label>' + aseSelect() +
    '<div id="leadvt" class="hide"><div class="two"><label class="f"><span class="lt">Fecha de visita</span><select name="vfecha"><option value="">Sin fecha por ahora</option></select></label><label class="f"><span class="lt">Hora</span><select name="vhora" disabled><option value="">—</option></select></label></div><button type="button" class="lead-lk" data-act="pnav" data-t="pcal">' + ico('calendar') + ' Ver agenda completa</button></div>' +
    '<label class="chk lg-chk"><input type="checkbox" name="ok"> <span>He leído y acepto el <a href="#" data-act="legal" data-doc="datos">Tratamiento de mis datos personales</a>.</span></label><label class="chk lg-chk"><input type="checkbox" name="okcom"> <span>He leído y acepto la <a href="#" data-act="legal" data-doc="com">Política para envío de comunicaciones comerciales</a> (opcional).</span></label><div class="err" role="alert"></div>' +
    '<button class="btn btn-primary btn-lg" type="submit">Enviar</button></form>') + '</div></section>' +
    '<footer class="pubf"><div class="pubf-in">' + pubFooter(yr) + '</div></footer>';
  $$('.tbar .ti', app).forEach(function (e) { icoScan(e); });
  bindLead(app); refreshLeadDates();
  $('#hgo').onclick = function () { var q = $('#hq').value.trim().toLowerCase(), pr = (PUB.proyectos || []).filter(function (x) { return !q || (x.nombre + ' ' + (x.distrito || '') + ' ' + (x.provincia || '')).toLowerCase().indexOf(q) >= 0; })[0]; if (pr) { ACT.proj({ dataset: { id: pr.id } }); return; } toast('No encontramos proyectos con «' + q + '». Mira todos nuestros proyectos.'); var t = document.getElementById('pfeat'); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; PUB.f.q = $('#hq').value.trim(); if ($('#fq')) $('#fq').value = PUB.f.q; loadLots(true); $('#pcat').scrollIntoView({ behavior: 'smooth' }); };
  $('#hq').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#hgo').click(); });
  $('#pmore').onclick = function () { PUB.page++; loadLots(false); };
  drawPubCal(); pubSpy(); drawBannerQr(); checkBannerImgs(); bannerVideo(); bannerSlider(); storyBubble(); trackVisit();
  await loadLots(true);
}
/* Menú móvil y resaltado de la sección visible (el visitante siempre sabe dónde está) */
ACT.pinfo = function () { var t = document.getElementById('pcal'); if (PUB.cal && PUB.cal.setMode) PUB.cal.setMode('info'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); else { t = document.getElementById('pcontact'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
/* Barra superior institucional de la página pública: dirección, teléfono, correo y redes (de Configuración) */
function pubTopBar() {
  var c = S.cfg || {}, e = c.emp || {}, soc = [['fb', 'facebook'], ['ig', 'instagram'], ['tt', 'tiktok'], ['yt', 'youtube']].filter(function (x) { return e[x[0]]; });
  var l = e.dir ? '<span>' + ico('pin') + esc(e.dir) + '</span>' : (c.slogan ? '<span>' + esc(c.slogan) + '</span>' : '');
  var r = (e.tel ? '<a href="tel:' + esc(String(e.tel).replace(/[^\d+]/g, '')) + '" data-keep>' + ico('phone') + esc(e.tel) + '</a>' : '') + (e.mail ? '<a href="mailto:' + esc(e.mail) + '" data-keep>' + ico('mail') + esc(e.mail) + '</a>' : '') +
    (e.libro ? '<a href="' + esc(e.libro) + '" target="_blank" rel="noopener" data-keep>' + ico('file') + 'Libro de reclamaciones</a>' : '') +
    (soc.length ? '<span class="pt-soc">' + soc.map(function (x) { return '<a href="' + esc(e[x[0]]) + '" target="_blank" rel="noopener" data-keep aria-label="' + x[1] + '">' + ico(x[1]) + '</a>'; }).join('') + '</span>' : '');
  var av = avisoOn(c.aviso); if (av) l = '<div class="pt-av" data-av>' + avisoBody(c.aviso) + '</div>'; // el aviso del administrador reemplaza la dirección
  return l || r ? '<div class="pub-top' + (av ? ' has-av' : '') + '"><div class="pt-in"><div class="pt-l">' + l + '</div><div class="pt-r">' + r + '</div></div></div>' : '';
}
/* Sección «Ubicación estratégica» (reemplaza la barra de confianza): fotos de Huaral y del Megapuerto de Chancay */
var UBIC_IMG = { plaza: 'data:image/webp;base64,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', puerto: 'data:image/webp;base64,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' };
function ubicHtml() {
  // Imagen y textos editables en Configuración → «Tarjetas de ubicación»; si un campo está vacío se usa el original
  var U = (S.cfg && S.cfg.ubic) || [];
  var cards = [['plaza', 'pin', 'Todo a la mano', 'Cerca de todo lo que necesitas', 'BCP, BBVA, Interbank, Plaza Vea, MegaPlaza y el mercado a minutos de tu lote.'],
    ['puerto', 'trending', 'Alta revalorización', 'Cerca del Megapuerto de Chancay', 'El gran puerto que está impulsando el crecimiento y la plusvalía de toda la zona.']];
  return '<section class="ubic" id="ptrust"><div class="ubic-in">' + cards.map(function (c, i) {
    var o = U[i] || {}, tit = o.tit || c[3], bg = (o.img ? esc(cssUrl(o.img)) + ',' : '') + 'url(' + UBIC_IMG[c[0]] + ')';
    return '<div class="ubic-c" role="img" aria-label="' + esc(tit) + '" style="background-image:' + bg + '"><div class="ubic-tx"><span class="ubic-tag">' + ico(c[1]) + esc(o.tag || c[2]) + '</span><b>' + esc(tit) + '</b><small>' + esc(o.txt || c[4]) + '</small></div></div>';
  }).join('') + '</div></section>';
}
function pubNavShow(t, on) { $$('.pnav [data-t=' + t + '], .pmn [data-t=' + t + ']').forEach(function (b) { b.classList.toggle('hide', !on); }); }
ACT.pmenu = function (el) { var m = $('.pmn'); if (!m) return; var open = m.classList.toggle('hide') === false; el.setAttribute('aria-expanded', open ? 'true' : 'false'); el.textContent = open ? '✕' : '☰'; };
function pubSpy() {
  if (PUB.spyFn) window.removeEventListener('scroll', PUB.spyFn);
  var ids = ['ptop', 'phow', 'pfeat', 'pcat', 'pplan', 'pcal', 'pcontact'], tk = 0;
  function upd() {
    tk = 0; if (!document.body.classList.contains('pub')) return;
    var cur = 'ptop', end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    ids.forEach(function (id) { var e = document.getElementById(id); if (e && e.offsetHeight && e.getBoundingClientRect().top <= 200) cur = id; });
    if (end) cur = 'pcontact';
    $$('.pnav [data-t], .pmn [data-t]').forEach(function (b) { b.classList.toggle('on', b.dataset.t === cur); });
  }
  PUB.spyFn = function () { if (!tk) tk = requestAnimationFrame(upd); };
  window.addEventListener('scroll', PUB.spyFn, { passive: true }); upd();
}
function pcatOpen(open) {
  var b = $('#pcatb'), t = $('#pcat_tg'); if (!b || !t) return;
  b.hidden = !open; t.setAttribute('aria-expanded', open ? 'true' : 'false'); t.classList.toggle('on', open);
  $('.pcat-tx b', t).textContent = open ? 'Ocultar lotes' : 'Ver todos los lotes' + (PUB.total ? ' (' + PUB.total + ')' : '');
  if (open) setTimeout(function () { fitBg($('#plots')); }, 30);
}
function pcatLabel() { var t = $('#pcat_tg'); if (!t) return; var open = !$('#pcatb').hidden; $('.pcat-tx b', t).textContent = open ? 'Ocultar lotes' : 'Ver todos los lotes' + (PUB.total ? ' (' + PUB.total + ')' : ''); var sb = $('#pcat_sub'); if (sb) { var dv = (PUB.proyectos || []).reduce(function (a, p) { return a + (Number(p.disponibles) || 0); }, 0); sb.textContent = (dv ? dv + (dv === 1 ? ' disponible' : ' disponibles') + ' · ' : '') + 'con filtros por precio, área y estado'; } }
ACT.pcattg = function () { var b = $('#pcatb'); if (!b) return; var open = b.hidden; pcatOpen(open); if (!open) { var s = document.getElementById('pcat'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
ACT.pnav = function (el) { if (el.dataset.t === 'pcat') el = { dataset: { t: 'pfeat' } }; /* los lotes se ven dentro de cada proyecto */ var m = $('.pmn'); if (m && !m.classList.contains('hide')) { m.classList.add('hide'); var mb = $('.pmb'); if (mb) { mb.textContent = '☰'; mb.setAttribute('aria-expanded', 'false'); } } var t = document.getElementById(el.dataset.t); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
ACT.theme = function () { applyTheme(S.theme === 'dark' ? 'light' : 'dark'); store('themeSel', S.theme); if (S.user) { destroyCharts(); route(S.route); } };
ACT.gopanel = function () { enterApp(); };
async function loadLots(reset) {
  if (reset) { PUB.page = 1; PUB.lotes = []; }
  var f = PUB.f;
  var noFilt = Object.keys(f).every(function (k) { return !f[k]; });
  if (reset && noFilt && !PUB.warm) {
    PUB.warm = true;
    try {
      var w = JSON.parse(store('pubc') || 'null');
      if (w && w.lotes && w.proyectos) {
        S.cfg.empresa = w.empresa; S.cfg.pie = w.pie; PUB.proyectos = w.proyectos; PUB.lotes = w.lotes; PUB.total = w.total;
        drawFeatured(); if (!$('#fq')) drawFilters(); if ($('#pfoot')) $('#pfoot').textContent = w.pie || ''; drawLots();
      }
    } catch (e) {}
  }
  try {
    var r = await api('publicCatalog', { page: PUB.page, size: 12, q: f.q, departamento: f.dep, idProyecto: f.proy, estado: f.est, moneda: f.mon, precioMin: f.pmin, precioMax: f.pmax, areaMin: f.amin, areaMax: f.amax, soloLotes: !reset }, !reset);
    if (r.proyectos) { PUB.proyectos = r.proyectos; S.cfg.empresa = r.empresa; S.cfg.pie = r.pie; drawFeatured(); if (!$('#fq')) drawFilters(); $('#pfoot').textContent = r.pie || ''; }
    PUB.lotes = reset ? r.lotes : PUB.lotes.concat(r.lotes); PUB.total = r.total;
    drawLots();
    if (reset && noFilt && r.proyectos) { try { var js = JSON.stringify(r); if (js.length < 400000) store('pubc', js); } catch (e) {} }
  } catch (e) { $('#plots').innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
}
function firstImg(ms) { var m = (ms || []).filter(function (x) { return x.tipo === 'FOTO' && (x.thumb || x.url); })[0]; return m ? (m.thumb || m.url) : ''; }
function evid(ms, lat, lng) {
  ms = ms || []; function c(t) { return ms.filter(function (m) { return m.tipo === t || (t === 'VIDEO' && m.tipo === 'HLS'); }).length; }
  var o = [], f = c('FOTO'); if (f) o.push(['camera', f + (f > 1 ? ' fotos' : ' foto')]);
  if (lat !== '' && lat != null && lng !== '' && lng != null) o.push(['pin', 'Ubicación GPS']);
  if (c('PLANO')) o.push(['map', 'Plano']); if (c('PDF')) o.push(['file', 'Documentos']); if (c('VIDEO')) o.push(['video', 'Video']);
  return o;
}
function evChips(ms, lat, lng) { var e = evid(ms, lat, lng); return e.length ? '<div class="evc" data-noico>' + e.map(function (x) { return '<span>' + ico(x[0]) + esc(x[1]) + '</span>'; }).join('') + '</div>' : ''; }
function evPanel(ms, lat, lng) { var e = evid(ms, lat, lng); return e.length ? '<div class="evp" data-noico><b>' + ico('shield') + ' Evidencia disponible de este ' + 'inmueble</b><div class="evc big">' + e.map(function (x) { return '<span>' + ico(x[0]) + esc(x[1]) + '</span>'; }).join('') + '</div></div>' : ''; }
/* ===== Carrusel de fotos en las tarjetas (desliza con el dedo, flechas, puntos y avance automático) ===== */
function carImgs(ms) { return (ms || []).filter(function (m) { return m.tipo === 'FOTO' && (m.thumb || m.url); }).map(function (m) { return m.thumb || m.url; }).slice(0, 12); }
function carHtml(ms, act, id, over) {
  var im = carImgs(ms), n = im.length, a = ' data-act="' + act + '" data-id="' + esc(id) + '"';
  if (!n) return '<div class="img"' + a + '><span class="ph">' + ico('map') + '</span>' + over + '</div>';
  if (n === 1) return '<div class="img car1"' + a + '><i style="background-image:' + esc(cssUrl(im[0])) + '"></i>' + over + '</div>';
  return '<div class="img car" data-car="' + n + '"><div class="car-tr">' + im.map(function (u, i) { return '<div class="car-s' + (i ? '' : ' on') + '"' + a + ' role="img" aria-label="Foto ' + (i + 1) + ' de ' + n + '"><i' + (i ? ' data-bg="' + esc(u) + '"' : ' style="background-image:' + esc(cssUrl(u)) + '"') + '></i></div>'; }).join('') + '</div>' + over +
    '<button type="button" class="car-b car-p" aria-label="Foto anterior">' + ico('arrow-left') + '</button><button type="button" class="car-b car-n" aria-label="Foto siguiente">' + ico('arrow-right') + '</button>' +
    '<div class="car-d">' + im.map(function (u, i) { return '<button type="button"' + (i ? '' : ' class="on"') + ' aria-label="Ver foto ' + (i + 1) + '"></button>'; }).join('') + '</div><span class="car-c">' + ico('camera') + '<b>1</b>/' + n + '</span></div>';
}
/* Ajuste inteligente de fotos: si la forma de la foto se parece a la del recuadro, la llena (sin bordes);
   si es muy distinta (p. ej. vertical en un recuadro horizontal), se ve completa sobre un fondo difuminado */
function fitSet(i) { var w = i.clientWidth, h = i.clientHeight, ar = +i.dataset.ar; if (!w || !h || !ar) return; var r = w / h, lim = i.parentNode && i.parentNode.classList.contains('pd-s') ? 1.12 : 1.35; i.classList.toggle('fill', Math.max(ar / r, r / ar) < lim); }
function fitOne(i) {
  if (!i || i.dataset.ar) { if (i) fitSet(i); return; }
  var m = String(i.style.backgroundImage || '').match(/^url\(["']?(.*?)["']?\)$/); if (!m) return;
  var im = new Image(); im.onload = function () { if (im.naturalWidth && im.naturalHeight) { i.dataset.ar = im.naturalWidth / im.naturalHeight; fitSet(i); } }; im.src = m[1];
}
function fitBg(root) { $$('.car1>i,.car-s>i,.pd-s>i', root || document).forEach(fitOne); }
(function () { var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { $$('i[data-ar]').forEach(fitSet); }, 200); }); })();
function carInit(root) {
  fitBg(root);
  $$('.car[data-car]', root || document).forEach(function (c) {
    if (c.dataset.on) return; c.dataset.on = '1';
    var tr = $('.car-tr', c), ss = $$('.car-s', c), dots = $$('.car-d button', c), cnt = $('.car-c b', c), n = ss.length, idx = -1, tk = 0;
    function load(i) { var e = $('i', ss[(i + n) % n]); if (e && e.dataset.bg) { e.style.backgroundImage = cssUrl(e.dataset.bg); delete e.dataset.bg; fitOne(e); } }
    function sync() {
      tk = 0; var i = Math.max(0, Math.min(n - 1, Math.round(tr.scrollLeft / (tr.clientWidth || 1)))); if (i === idx) return; idx = i;
      ss.forEach(function (s, k) { s.classList.toggle('on', k === idx); }); dots.forEach(function (d, k) { d.classList.toggle('on', k === idx); });
      cnt.textContent = idx + 1; load(idx + 1); load(idx - 1);
    }
    c.go = function (i) { i = (i + n) % n; load(i); tr.scrollTo({ left: i * tr.clientWidth, behavior: 'smooth' }); };
    c.cur = function () { return Math.max(idx, 0); };
    function user() { c.touched = Date.now(); }
    tr.addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(sync); }, { passive: true });
    $('.car-p', c).onclick = function () { user(); c.go(c.cur() - 1); };
    $('.car-n', c).onclick = function () { user(); c.go(c.cur() + 1); };
    dots.forEach(function (d, k) { d.onclick = function () { user(); c.go(k); }; });
    tr.addEventListener('pointerdown', user, { passive: true }); tr.addEventListener('touchstart', user, { passive: true });
    c.addEventListener('mouseenter', function () { c.hover = true; }); c.addEventListener('mouseleave', function () { c.hover = false; });
    c.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { user(); c.go(c.cur() - 1); } else if (e.key === 'ArrowRight') { user(); c.go(c.cur() + 1); } });
    sync();
  });
}
setInterval(function () { // avance automático solo de los carruseles visibles, sin tocar y sin el mouse encima
  if (document.hidden || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  $$('.car[data-on]').forEach(function (c) {
    if (!c.go || c.hover || (c.touched && Date.now() - c.touched < 9000)) return;
    var r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight || !r.width) return;
    c.go(c.cur() + 1);
  });
}, 4500);
/* Ubicación del lote en el plano: recorte del plano general centrado en el lote, con el lote resaltado y el resto atenuado */
var LP_COL = { DISPONIBLE: '#22c55e', SEPARADO: '#f59e0b', VENDIDO: '#3b82f6', BLOQUEADO: '#ef4444' }, LPN = 0;
function lotPlanSvg(l, ratio) {
  var P = l && l.plano; if (!P || !P.poly || P.poly.length < 3 || !(P.w > 0) || !(P.h > 0)) return '';
  var xs = P.poly.map(function (q) { return +q[0]; }), ys = P.poly.map(function (q) { return +q[1]; });
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  ratio = ratio || 1.6; var vw = Math.max((x1 - x0) * 1.9, (y1 - y0) * 1.9 * ratio), vh = vw / ratio;
  if (vw > P.w) { vw = P.w; vh = vw / ratio; } if (vh > P.h) { vh = P.h; vw = vh * ratio; }
  var vx = Math.max(0, Math.min(P.w - vw, cx - vw / 2)), vy = Math.max(0, Math.min(P.h - vh, cy - vh / 2));
  // si el lote está pegado a un borde del plano, el recorte se ancla hacia ese lado para que el lote nunca quede fuera
  var fx = (cx - vx) / vw, fy = (cy - vy) / vh, al = 'x' + (fx < 0.38 ? 'Min' : fx > 0.62 ? 'Max' : 'Mid') + 'Y' + (fy < 0.38 ? 'Min' : fy > 0.62 ? 'Max' : 'Mid');
  var pts = P.poly.map(function (q) { return (+q[0]).toFixed(1) + ',' + (+q[1]).toFixed(1); }).join(' '), col = LP_COL[l.estado] || '#22c55e', id = 'lpm' + (++LPN), sw = (vw / 140).toFixed(1);
  return '<svg class="lp-svg" viewBox="' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1) + '" preserveAspectRatio="' + al + ' slice" role="img" aria-label="Ubicación del lote ' + esc(l.codigo) + ' en el plano">' +
    '<defs><mask id="' + id + '"><rect x="0" y="0" width="' + P.w + '" height="' + P.h + '" fill="#fff"/><polygon points="' + pts + '" fill="#000"/></mask></defs>' +
    '<image href="' + esc(P.img) + '" x="0" y="0" width="' + P.w + '" height="' + P.h + '" preserveAspectRatio="none"/>' +
    '<rect x="0" y="0" width="' + P.w + '" height="' + P.h + '" fill="rgba(8,14,28,.58)" mask="url(#' + id + ')"/>' +
    '<polygon class="lp-poly" points="' + pts + '" fill="' + col + '" fill-opacity=".16" stroke="' + col + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
    '<polygon points="' + pts + '" fill="none" stroke="#fff" stroke-width="' + (sw / 3).toFixed(1) + '" stroke-linejoin="round" stroke-opacity=".85"/></svg>';
}
function lotPlanTag(cls) { return '<span class="lp-tag' + (cls ? ' ' + cls : '') + '">' + ico('map') + ' Ubicación en el plano</span>'; }
function cnClass(n) { return n === 1 ? 'one' : n === 2 ? 'two' : ''; }
/* Sellos legales (publicidad de confianza): Registrado en SUNARP y Título independizado */
/* Sección de garantía: dos sellos dibujados (tipo medalla) — solo diseño */
function sealSvg(kind) {
  var gold = kind === 'sun', id = 'sg' + kind, c1 = gold ? '#fcd34d' : '#86efac', c2 = gold ? '#b45309' : '#15803d', c3 = gold ? '#78350f' : '#14532d';
  var top = gold ? 'REGISTRADO EN' : 'TÍTULO', bot = gold ? 'SUNARP' : 'INDEPENDIZADO', pts = '';
  for (var i = 0; i < 48; i++) { var a = i / 48 * Math.PI * 2, r = i % 2 ? 92 : 100; pts += (100 + r * Math.cos(a)).toFixed(1) + ',' + (100 + r * Math.sin(a)).toFixed(1) + ' '; }
  var icon = gold ? '<path d="M100 66l26 10v20c0 18-11 31-26 37-15-6-26-19-26-37V76z" fill="#fff" opacity=".95"/><path d="M89 99l8 8 16-17" fill="none" stroke="' + c2 + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<path d="M82 64h26l14 14v52a4 4 0 0 1-4 4H82a4 4 0 0 1-4-4V68a4 4 0 0 1 4-4z" fill="#fff" opacity=".95"/><path d="M108 64v14h14" fill="none" stroke="' + c2 + '" stroke-width="3"/><path d="M88 106l8 8 15-16" fill="none" stroke="' + c2 + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg class="seal" viewBox="0 0 200 238" role="img" aria-label="' + top + ' ' + bot + '"><defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
    '<path id="' + id + 't" d="M100 100m-66 0a66 66 0 1 1 132 0"/><path id="' + id + 'b" d="M100 100m-74 0a74 74 0 0 0 148 0"/></defs>' +
    '<path d="M62 168l-22 62 24-10 14 22 20-60z" fill="' + c3 + '"/><path d="M138 168l22 62-24-10-14 22-20-60z" fill="' + c3 + '"/>' +
    '<polygon points="' + pts + '" fill="url(#' + id + 'g)"/><circle cx="100" cy="100" r="84" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><circle cx="100" cy="100" r="56" fill="' + c2 + '"/><circle cx="100" cy="100" r="56" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 5"/>' +
    '<text font-size="15" font-weight="900" letter-spacing="2.5" fill="' + c3 + '" text-anchor="middle"><textPath href="#' + id + 't" startOffset="50%">' + top + '</textPath></text>' +
    '<text font-size="' + (gold ? 17 : 13) + '" font-weight="900" letter-spacing="' + (gold ? 5 : 2) + '" fill="' + c3 + '" text-anchor="middle" dominant-baseline="hanging"><textPath href="#' + id + 'b" startOffset="50%">' + bot + '</textPath></text>' +
    '<text x="38" y="105" font-size="14" fill="#fff" text-anchor="middle">★</text><text x="162" y="105" font-size="14" fill="#fff" text-anchor="middle">★</text>' + icon + '</svg>';
}
function garantiaHtml() {
  return '<section class="gar" id="pgar" data-noico><div class="gar-in"><div class="gar-tx"><span class="eyebrow dark">Garantía legal</span><h2>Compra con total seguridad</h2><p>Nuestros lotes cuentan con respaldo legal: están <b>registrados en SUNARP</b> y tienen <b>título independizado</b>, para que inviertas con tranquilidad.</p></div>' +
    '<div class="gar-seals"><figure>' + sealSvg('sun') + '<figcaption><b>Registrado en SUNARP</b><span>Inscrito en registros públicos</span></figcaption></figure><figure>' + sealSvg('tit') + '<figcaption><b>Título independizado</b><span>Cada lote con su propia partida</span></figcaption></figure></div></div></section>';
}
function sellosHtml(o, big) {
  if (!o || (!o.sunarp && !o.indep)) return '';
  return '<div class="sellos' + (big ? ' big' : '') + '" data-noico>' + (o.sunarp ? '<span class="sello s-sun">' + ico('shield') + '<span><b>Registrado en SUNARP</b>' + (big && o.partida ? '<small>Partida N° ' + esc(o.partida) + '</small>' : '') + '</span></span>' : '') +
    (o.indep ? '<span class="sello s-tit">' + ico('file-check') + '<span><b>Título independizado</b>' + (big ? '<small>Cada lote con su propia partida</small>' : '') + '</span></span>' : '') + '</div>';
}
function pubProjCard(p, wide) {
  var loc = [p.distrito, p.provincia, p.departamento].filter(Boolean).join(', ');
  var ov = '<span class="badge b-ok">' + p.disponibles + (Number(p.disponibles) === 1 ? ' disponible' : ' disponibles') + '</span>' + (p.destacado ? '<span class="pc-star">⭐ Destacado</span>' : '');
  return '<div class="pc' + (wide ? ' wide' : '') + (p.plano ? ' has-plan' : '') + '">' + (p.plano ? '<div class="img pc-plan" data-pplan="' + esc(p.id) + '"><div class="pcp-in"><div class="sk" style="position:absolute;inset:0;margin:0;border-radius:0"></div></div>' + ov + '<button type="button" class="pcp-full" data-act="planfs" data-id="' + esc(p.id) + '">' + ico('maximize') + ' Ver plano completo</button><span class="pcp-hint">' + ico('map') + ' Toca un lote para ver su ficha</span></div>' : carHtml(p.media, 'proj', p.id, ov)) + '<div class="bd"><div class="t">' + esc(p.nombre) + '</div><div class="meta"><span class="mi">📍 ' + esc(loc || 'Ubicación por confirmar') + '</span></div>' + sellosHtml(p) + evChips(p.media, p.lat, p.lng) + (wide && p.descripcion ? '<p class="pc-d">' + esc(p.descripcion.length > 220 ? p.descripcion.slice(0, 217) + '…' : p.descripcion) + '</p>' : '') + (p.desde ? (function () { // bloque de precio llamativo (solo datos reales: precio desde, por m² y lotes disponibles)
    var nd = Number(p.disponibles) || 0, hot = nd > 0 ? (nd <= 5 ? '<span class="pz-hot hot">🔥 ¡Últimos ' + nd + (nd === 1 ? ' lote' : ' lotes') + '!</span>' : '<span class="pz-hot">' + ico('check-circle') + ' ' + nd + ' disponibles</span>') : '';
    return '<div class="price pz"><div class="pz-h"><small>Lotes desde</small>' + hot + '</div><div class="pz-amt">' + moneyR(p.desde, p.moneda) + '</div>' + (p.desdeM2 ? '<span class="pm2">' + ico('tag') + ' Solo <b>' + moneyR(p.desdeM2, p.moneda) + '</b> por m²</span>' : '') + '</div>';
  })() : '') + '<div class="row"><button class="btn btn-sm btn-primary" data-act="proj" data-id="' + esc(p.id) + '">Ver proyecto →</button>' + waBtn(p.contacto, 'CONTACTAR', '💬 WhatsApp', { proj: p.id }) + '</div></div></div>';
}
function drawFeatured() {
  var all = PUB.proyectos.slice(), fe = all.filter(function (p) { return p.destacado; }), rest = all.filter(function (p) { return !p.destacado; });
  var disp = all.reduce(function (s, p) { return s + (Number(p.disponibles) || 0); }, 0), an = Number((S.cfg.emp || {}).anios) || 0;
  if ($('#pstats')) $('#pstats').innerHTML = '<div class="hstat"><b>' + all.length + '</b><span>Proyectos</span></div><div class="hstat"><b>' + disp + '</b><span>Lotes disponibles</span></div><div class="hstat"><b>' + (an ? '+' + an : '24/7') + '</b><span>' + (an ? 'Años de experiencia' : 'Catálogo en línea') + '</span></div>';
  var c0 = all.filter(function (p) { return p.contacto; })[0];
  if ($('#pcta')) $('#pcta').innerHTML = (c0 ? waBtn(c0.contacto, 'CONTACTAR', '💬 Escríbenos por WhatsApp', { proj: c0.id }) : '<button class="btn btn-primary btn-lg" data-act="pnav" data-t="pfeat">Ver proyectos y lotes</button>') + (((S.cfg && S.cfg.cal) || {}).on !== false ? '<button class="btn btn-lg cta-2" data-act="pnav" data-t="pcal">' + ico('calendar') + ' Agendar visita</button>' : '');
  fillLead(); drawPlans(); if (PUB.cal) PUB.cal.refreshProj(); drawLeadDates();
  if (!all.length) { $('#pfeat').innerHTML = ''; return; }
  var h = '';
  if (fe.length) h += '<div class="sec-h"><div><span class="eyebrow dark">⭐ Paso 1 · Proyectos destacados</span><h2>Conoce nuestros proyectos</h2><p class="muted">Toca «Ver proyecto» para ver fotos, ubicación, plano y sus lotes.</p></div></div><div class="cards ' + cnClass(fe.length) + '" style="margin-bottom:34px">' + fe.slice(0, 6).map(function (p) { return pubProjCard(p, fe.length === 1); }).join('') + '</div>';
  if (rest.length) h += '<div class="sec-h"><div><span class="eyebrow dark">' + (fe.length ? 'Proyectos' : 'Paso 1 · Proyectos') + '</span><h2>' + (fe.length ? 'Más proyectos' : 'Conoce nuestros proyectos') + '</h2>' + (fe.length ? '' : '<p class="muted">Toca «Ver proyecto» para ver fotos, ubicación, plano y sus lotes.</p>') + '</div></div><div class="cards ' + cnClass(rest.length) + '" style="margin-bottom:34px">' + rest.slice(0, 12).map(function (p) { return pubProjCard(p, rest.length === 1); }).join('') + '</div>';
  $('#pfeat').innerHTML = h; carInit($('#pfeat')); mountCardPlans($('#pfeat'));
}
function drawFilters() {
  function L(t, inner) { return '<label class="f pfl"><span class="lt">' + t + '</span>' + inner + '</label>'; }
  $('#pfil').innerHTML = L('Buscar', '<input class="inp" id="fq" placeholder="Código, proyecto o distrito" value="' + esc(PUB.f.q || '') + '">') + L('Ubicación', '<input class="inp" id="fdep" placeholder="Distrito, provincia…">') +
    L('Proyecto', '<select class="inp" id="fproy"><option value="">Todos</option>' + PUB.proyectos.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nombre) + '</option>'; }).join('') + '</select>') +
    L('Estado', '<select class="inp" id="fest"><option value="">Todos</option><option value="DISPONIBLE">Disponibles</option><option value="SEPARADO">Separados</option><option value="VENDIDO">Vendidos</option></select>') +
    L('Moneda', '<select class="inp" id="fmon"><option value="">Todas</option><option value="PEN">Soles (S/)</option><option value="USD">Dólares (US$)</option></select>') +
    L('Precio desde', '<input class="inp" id="fpmin" type="number" min="0" inputmode="decimal" placeholder="0">') + L('Precio hasta', '<input class="inp" id="fpmax" type="number" min="0" inputmode="decimal" placeholder="Sin límite">') +
    L('Área desde (m²)', '<input class="inp" id="famin" type="number" min="0" inputmode="decimal" placeholder="0">') + L('Área hasta (m²)', '<input class="inp" id="famax" type="number" min="0" inputmode="decimal" placeholder="Sin límite">');
  var map = { fq: 'q', fdep: 'dep', fproy: 'proy', fest: 'est', fmon: 'mon', fpmin: 'pmin', fpmax: 'pmax', famin: 'amin', famax: 'amax' }, tm;
  Object.keys(map).forEach(function (id) { $('#' + id).addEventListener('input', function () { PUB.f[map[id]] = this.value.trim(); clearTimeout(tm); tm = setTimeout(function () { loadLots(true); }, 400); }); });
}
ACT.pclear = function () { PUB.f = {}; ['fq', 'fdep', 'fproy', 'fest', 'fmon', 'fpmin', 'fpmax', 'famin', 'famax'].forEach(function (id) { var e = $('#' + id); if (e) e.value = ''; }); if ($('#hq')) $('#hq').value = ''; loadLots(true); };
/* Precio del lote: al contado (principal), en cuotas (opcional) y «precio a tratar» */
function num0(v) { var n = Number(String(v === undefined || v === null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
function lotPriceHtml(l) {
  var q = l.precioCuotas && l.precioCuotas > 0;
  return '<div class="price"><small>' + (q ? 'Al contado' : 'Precio') + '</small>' + money(l.precio, l.moneda) +
    (q ? '<span class="pq">En cuotas: <b>' + money(l.precioCuotas, l.moneda) + '</b></span>' : '') +
    (l.negociable ? '<span class="neg">' + ico('chat') + ' Precio negociable</span>' : '') + '</div>';
}
function lotCard(l) {
  var ov = '<span class="badge b-' + (BADGE[l.estado] || 'muted') + '">' + esc(l.estado) + '</span>', lp = !carImgs(l.media).length && lotPlanSvg(l, 1.6);
  var sold = l.estado === 'VENDIDO' || l.estado === 'BLOQUEADO';
  if (sold) ov += '<span class="sold-rb">' + (l.estado === 'VENDIDO' ? 'VENDIDO' : 'NO DISPONIBLE') + '</span>';
  return '<div class="pc' + (sold ? ' sold' : '') + '">' + (lp ? '<div class="img lplan" data-act="lot" data-id="' + esc(l.id) + '">' + lp + ov + lotPlanTag() + '</div>' : carHtml(l.media, 'lot', l.id, ov)) + '<div class="bd"><div class="t">' + esc(l.proyecto) + ' · ' + esc(l.codigo) + '</div><div class="meta"><span class="mi">' + ico('area') + fmtN(l.area, 2) + ' m²</span><span class="mi">' + ico('tag') + esc(l.codigo) + '</span></div>' + sellosHtml(l) + evChips(l.media, l.lat, l.lng) + (sold ? '<div class="sold-note">' + ico('lock') + (l.estado === 'VENDIDO' ? ' Este lote ya fue vendido' : ' Este lote no está disponible') + '</div>' : lotPriceHtml(l)) + '<div class="row"><button class="btn btn-sm ' + (sold ? '' : 'btn-primary') + '" data-act="lot" data-id="' + esc(l.id) + '">Ver ficha →</button>' + (sold ? '' : waBtn(l.contacto, 'DISPONIBILIDAD', '❓ Disponibilidad', { lot: l.id, proj: l.idProyecto })) + '</div></div></div>';
}
function drawLots() {
  var fil = Object.keys(PUB.f).some(function (k) { return PUB.f[k]; }), pr = $('#pres');
  if (pr) pr.innerHTML = '<span>' + (PUB.total ? 'Mostrando <b>' + PUB.lotes.length + '</b> de <b>' + PUB.total + '</b> lote' + (PUB.total === 1 ? '' : 's') : 'Sin resultados') + (fil ? ' con los filtros elegidos' : '') + '</span>' + (fil ? '<button type="button" class="btn btn-sm" data-act="pclear">✕ Limpiar filtros</button>' : '');
  $('#plots').innerHTML = PUB.lotes.length ? '<div class="cards">' + PUB.lotes.map(lotCard).join('') + '</div>' : '<div class="lv-empty"><span class="lv-ei">' + ico('search') + '</span><b>No encontramos lotes con esos filtros</b><span>Prueba con otro precio, área o ubicación.</span>' + (fil ? '<button type="button" class="btn btn-primary" data-act="pclear" style="margin-top:8px">Limpiar filtros</button>' : '') + '</div>';
  $('#pmore').classList.toggle('hide', PUB.lotes.length >= PUB.total); carInit($('#plots')); pcatLabel();
}
/* ===== Reproductor profesional: video, audio, HLS (.m3u8), streaming e imágenes, con el logo del sistema ===== */
var HLS_RE = /\.m3u8(\?|#|$)/i, VID_RE = /\.(mp4|m4v|mov|webm|ogv)(\?|#|$)/i, AUD_RE = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|weba)(\?|#|$)/i;
var PL_I = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>',
  vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="m16 9 5 6M21 9l-5 6"/></svg>',
  fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  fsx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  pip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="6" height="4" rx="1" fill="currentColor"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text></svg>',
  fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text></svg>'
};
function plLogo(cls) { var c = S.cfg || {}; return '<span class="' + cls + '">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="">' : logoMark()) + '</span>'; }
function plKind(m) {
  var u = m.url || '', t = m.tipo;
  if (t === 'HLS' || HLS_RE.test(u)) return t === 'AUDIO' ? 'haudio' : 'hvideo';
  if (t === 'AUDIO') return (u || m.stream) ? 'audio' : (m.preview ? 'frame' : '');
  if (t === 'VIDEO') {
    if (/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/.test(u) || /vimeo\.com\/(\d+)/.test(u)) return 'embed';
    return (u || m.stream) ? 'video' : (m.preview ? 'frame' : '');
  }
  return '';
}
function plBox(kind, src, title, fb) {
  var A = /audio$/.test(kind), c = S.cfg || {};
  var bar = '<div class="pl-bar"><input class="pl-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Posición"><div class="pl-row">' +
    '<button type="button" data-p="play" class="pl-pb" aria-label="Reproducir / pausar">' + PL_I.play + '</button>' +
    '<button type="button" data-p="back" aria-label="Retroceder 10 segundos">' + PL_I.back + '</button><button type="button" data-p="fwd" aria-label="Adelantar 10 segundos">' + PL_I.fwd + '</button>' +
    '<span class="pl-t">0:00</span><span class="pl-live"><i></i>EN VIVO</span><span class="grow"></span>' +
    '<button type="button" data-p="mute" aria-label="Silenciar">' + PL_I.vol + '</button><input class="pl-vol" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volumen">' +
    '<select class="pl-q" hidden aria-label="Calidad"></select><button type="button" data-p="spd" class="pl-sp" aria-label="Velocidad">1×</button>' +
    (A ? '' : '<button type="button" data-p="pip" hidden aria-label="Imagen en imagen">' + PL_I.pip + '</button><button type="button" data-p="fs" aria-label="Pantalla completa">' + PL_I.fs + '</button>') + '</div></div>';
  return '<div class="pl ' + (A ? 'pl-a' : 'pl-v') + '" data-pl data-noico tabindex="0" data-kind="' + kind + '" data-src="' + esc(src) + '" data-fb="' + esc(fb || '') + '" data-title="' + esc(title || '') + '">' +
    '<div class="pl-cover">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="">' : logoMark()) + '<div class="pl-ct"><b>' + esc(title || c.empresa || '') + '</b>' + (A ? '<span class="pl-eq"><i></i><i></i><i></i><i></i><i></i></span>' : '<small>' + esc(c.empresa || '') + '</small>') + '</div></div>' +
    (A ? '<audio preload="metadata" playsinline></audio>' : '<video playsinline preload="metadata"></video>' + plLogo('pl-logo')) +
    '<div class="pl-big"><button type="button" aria-label="Reproducir">' + PL_I.play + '</button></div><div class="pl-spin"></div><div class="pl-fl"></div><div class="pl-msg"></div>' + bar + '</div>';
}
function plEmbed(src, logo) { return '<div class="pl-embed"><iframe src="' + esc(src) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>' + (logo ? plLogo('pl-logo') : '') + '</div>'; }
function plItem(m) {
  var k = plKind(m), u = m.url || '', src = u || m.stream || '', nm = '<p class="pl-nm">' + esc(m.nombre || '') + '</p>', yt, vm;
  if (k === 'embed') {
    yt = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/); vm = u.match(/vimeo\.com\/(\d+)/);
    return '<div class="pl-item">' + nm + plEmbed(yt ? 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?rel=0&modestbranding=1&playsinline=1' : 'https://player.vimeo.com/video/' + vm[1] + '?title=0&byline=0&portrait=0', true) + '</div>';
  }
  if (k === 'frame') return '<div class="pl-item">' + nm + (m.tipo === 'AUDIO' ? '<iframe class="pl-fa" src="' + esc(m.preview) + '" loading="lazy"></iframe>' : plEmbed(m.preview, true)) + '</div>';
  if (k) return '<div class="pl-item">' + nm + plBox(k, src, m.nombre, m.preview) + '</div>';
  return u ? '<div class="pl-item">' + nm + '<a class="btn btn-sm" target="_blank" rel="noopener" href="' + esc(u) + '">Abrir enlace</a></div>' : '';
}
var PL_ALL = [], PL_CUR = null;
function plFmt(t) { if (!isFinite(t) || t < 0) t = 0; var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = Math.floor(t % 60); return (h ? h + ':' + ('0' + m).slice(-2) : m) + ':' + ('0' + s).slice(-2); }
function plHlsLoad(cb) {
  if (window.Hls) return cb();
  if (plHlsLoad.q) { plHlsLoad.q.push(cb); return; }
  plHlsLoad.q = [cb]; var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.8/hls.min.js';
  s.onload = s.onerror = function () { var q = plHlsLoad.q; plHlsLoad.q = null; q.forEach(function (f) { f(); }); }; document.head.appendChild(s);
}
setInterval(function () { PL_ALL = PL_ALL.filter(function (x) { if (document.documentElement.contains(x.w)) return true; try { x.hi.destroy(); } catch (e) { } return false; }); }, 5000);
function plInit(root) {
  $$('.pl[data-pl]', root || document).forEach(function (w) {
    if (w.dataset.on) return; w.dataset.on = 1;
    var kind = w.dataset.kind, hls = kind.charAt(0) === 'h', A = /audio$/.test(kind), v = $(A ? 'audio' : 'video', w), src = w.dataset.src, fb = w.dataset.fb, title = w.dataset.title;
    var hi = null, live = false, seeking = false, retries = 0, idleT, spds = [1, 1.25, 1.5, 2, 0.75], si = 0;
    function q(s) { return $(s, w); }
    var seek = q('.pl-seek'), vol = q('.pl-vol'), tt = q('.pl-t'), pb = q('[data-p=play]'), mb = q('[data-p=mute]'), sp = q('[data-p=spd]'), fsb = q('[data-p=fs]'), pip = q('[data-p=pip]'), ql = q('.pl-q'), fl = q('.pl-fl'), flT;
    function flash(t) { fl.textContent = t; fl.classList.add('on'); clearTimeout(flT); flT = setTimeout(function () { fl.classList.remove('on'); }, 700); }
    function setLive(b) { if (live === b) return; live = b; w.classList.toggle('live', b); }
    function showErr(msg) {
      if (fb) { w.outerHTML = A ? '<iframe class="pl-fa" src="' + esc(fb) + '"></iframe>' : plEmbed(fb, true); return; }
      w.classList.add('bad'); w.classList.remove('wait', 'playing'); q('.pl-msg').innerHTML = '<span>' + esc(msg) + '</span>' + (src && !/^blob:/.test(src) ? '<a class="btn btn-sm" target="_blank" rel="noopener" href="' + esc(src) + '">Abrir enlace</a>' : '');
    }
    function toggle() { if (v.paused || v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () { }); } else v.pause(); }
    function skip(d) { if (live && !isFinite(v.duration)) return; v.currentTime = Math.max(0, Math.min(isFinite(v.duration) ? v.duration : 1e9, v.currentTime + d)); flash((d > 0 ? '+' : '') + d + ' s'); }
    function ui() {
      var d = v.duration, c = v.currentTime, fin = isFinite(d) && d > 0;
      if (d === Infinity && !live) setLive(true);
      tt.textContent = fin && !live ? plFmt(c) + ' / ' + plFmt(d) : plFmt(c);
      seek.disabled = !fin || live; if (fin && !seeking && !live) { var p = c / d * 1000; seek.value = p; seek.style.setProperty('--p', (p / 10) + '%'); }
    }
    function ico2() { pb.innerHTML = v.paused ? PL_I.play : PL_I.pause; mb.innerHTML = (v.muted || v.volume === 0) ? PL_I.mute : PL_I.vol; }
    function wake() { w.classList.remove('idle'); clearTimeout(idleT); if (!A && !v.paused) idleT = setTimeout(function () { w.classList.add('idle'); }, 2800); }
    ['pointermove', 'pointerdown', 'focusin', 'keydown'].forEach(function (e) { w.addEventListener(e, wake); });
    v.addEventListener('play', function () { w.classList.add('playing', 'started'); w.classList.remove('bad'); if (PL_CUR && PL_CUR !== v) PL_CUR.pause(); PL_CUR = v; ico2(); wake(); if (navigator.mediaSession && window.MediaMetadata) { try { var c = S.cfg || {}; navigator.mediaSession.metadata = new MediaMetadata({ title: title || c.empresa || '', artist: c.empresa || '', artwork: c.logo ? [{ src: c.logo }] : [] }); } catch (e) { } } });
    ['pause', 'ended'].forEach(function (e) { v.addEventListener(e, function () { w.classList.remove('playing'); w.classList.remove('idle'); ico2(); }); });
    v.addEventListener('waiting', function () { w.classList.add('wait'); }); ['playing', 'canplay', 'seeked'].forEach(function (e) { v.addEventListener(e, function () { w.classList.remove('wait'); }); });
    ['timeupdate', 'loadedmetadata', 'durationchange'].forEach(function (e) { v.addEventListener(e, ui); });
    v.addEventListener('volumechange', function () { ico2(); vol.value = v.muted ? 0 : v.volume; vol.style.setProperty('--p', (vol.value * 100) + '%'); });
    v.addEventListener('error', function () { if (hi) return; showErr('No se pudo reproducir este archivo. Verifica el enlace y el formato.'); });
    pb.onclick = toggle; q('.pl-big').onclick = toggle;
    q('.pl-big').ondblclick = function (e) { if (A) return; var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; if (x < .35) skip(-10); else if (x > .65) skip(10); else fsb.click(); };
    q('[data-p=back]').onclick = function () { skip(-10); }; q('[data-p=fwd]').onclick = function () { skip(10); };
    mb.onclick = function () { v.muted = !v.muted; };
    vol.oninput = function () { v.muted = false; v.volume = +vol.value; };
    seek.addEventListener('input', function () { seeking = true; var d = v.duration; if (isFinite(d)) { v.currentTime = seek.value / 1000 * d; seek.style.setProperty('--p', (seek.value / 10) + '%'); } });
    seek.addEventListener('change', function () { seeking = false; });
    sp.onclick = function () { si = (si + 1) % spds.length; v.playbackRate = spds[si]; sp.textContent = spds[si] + '×'; };
    if (pip && document.pictureInPictureEnabled && v.requestPictureInPicture) { pip.hidden = false; pip.onclick = function () { if (document.pictureInPictureElement) document.exitPictureInPicture(); else v.requestPictureInPicture().catch(function () { }); }; }
    if (fsb) {
      var fake = false;
      function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
      function setFs(on) { fsb.innerHTML = on ? PL_I.fsx : PL_I.fs; }
      fsb.onclick = function () {
        if (fake) { fake = false; w.classList.remove('fake'); setFs(false); return; }
        if (fsEl() === w) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
        var rq = w.requestFullscreen || w.webkitRequestFullscreen;
        if (rq) { try { var r = rq.call(w); if (r && r.catch) r.catch(function () { fake = true; w.classList.add('fake'); setFs(true); }); } catch (e) { fake = true; w.classList.add('fake'); setFs(true); } }
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); else { fake = true; w.classList.add('fake'); setFs(true); }
      };
      document.addEventListener('fullscreenchange', function () { if (document.documentElement.contains(w)) setFs(fsEl() === w); });
    }
    w.addEventListener('keydown', function (e) {
      if (e.target !== w && e.target.tagName !== 'BUTTON') return; var k = e.key, h = true;
      if (k === ' ' || k === 'k') toggle(); else if (k === 'ArrowLeft') skip(-5); else if (k === 'ArrowRight') skip(5); else if (k === 'ArrowUp') v.volume = Math.min(1, v.volume + .1); else if (k === 'ArrowDown') v.volume = Math.max(0, v.volume - .1); else if (k === 'm') v.muted = !v.muted; else if (k === 'f' && fsb) fsb.click(); else if (k === 'Escape' && fsb && w.classList.contains('fake')) fsb.click(); else h = false;
      if (h) { e.preventDefault(); e.stopPropagation(); }
    });
    ico2(); vol.style.setProperty('--p', '100%');
    function start() {
      if (!hls) { v.src = src; return; }
      if (window.Hls && Hls.isSupported()) {
        hi = new Hls({ enableWorker: true, lowLatencyMode: true, maxBufferLength: 40 }); PL_ALL.push({ w: w, hi: hi });
        hi.loadSource(src); hi.attachMedia(v);
        hi.on(Hls.Events.MANIFEST_PARSED, function (e, d) {
          var hs = []; d.levels.forEach(function (l, i) { if (l.height) hs.push([i, l.height]); });
          if (!A && hs.length > 1) { hs.sort(function (a, b) { return b[1] - a[1]; }); ql.innerHTML = '<option value="-1">Auto</option>' + hs.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + 'p</option>'; }).join(''); ql.hidden = false; ql.onchange = function () { hi.currentLevel = +ql.value; }; }
        });
        hi.on(Hls.Events.LEVEL_LOADED, function (e, d) { setLive(!!(d.details && d.details.live)); });
        hi.on(Hls.Events.ERROR, function (e, d) {
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.NETWORK_ERROR && retries++ < 2) hi.startLoad();
          else if (d.type === Hls.ErrorTypes.MEDIA_ERROR && retries++ < 3) hi.recoverMediaError();
          else { var net = d.type === Hls.ErrorTypes.NETWORK_ERROR; hi.destroy(); showErr(net ? 'No se pudo conectar con la transmisión. El servidor debe usar https y permitir CORS (Access-Control-Allow-Origin).' : 'No se pudo reproducir la transmisión.'); }
        });
      } else if (v.canPlayType('application/vnd.apple.mpegurl')) v.src = src;
      else if (!window.Hls && !start.tried) { start.tried = 1; plHlsLoad(start); }
      else showErr('Este navegador no soporta streaming HLS.');
    }
    start();
  });
}
function attachHls(root) { plInit(root); }
function mediaHtml(ms) {
  ms = ms || []; var out = '', fotos = ms.filter(function (m) { return m.tipo === 'FOTO' && (m.thumb || m.url); });
  if (fotos.length) out += '<div class="gal">' + fotos.map(function (m) { var u = m.thumb || m.url; return '<img src="' + esc(u) + '" alt="' + esc(m.nombre) + '" loading="lazy" data-act="zoom" data-src="' + esc(u) + '">'; }).join('') + '</div>';
  ms.forEach(function (m) {
    if (m.tipo === 'FOTO') return;
    if (m.tipo === 'VIDEO' || m.tipo === 'AUDIO' || m.tipo === 'HLS') out += plItem(m);
    else if (m.view) out += '<div style="margin:6px 0"><a class="btn btn-sm" target="_blank" rel="noopener" data-keep href="' + esc(m.view) + '">' + (m.tipo === 'PLANO' ? '🗺️ Plano: ' : '📄 ') + esc(m.nombre) + '</a></div>';
  });
  return out || '<p class="muted small">Sin material multimedia por ahora.</p>';
}
ACT.zoom = function (el) {
  var imgs = $$('img[data-act=zoom]', el.parentElement), i = Math.max(0, imgs.indexOf(el)), c = S.cfg || {}, lb = document.createElement('div'); lb.className = 'lb';
  lb.innerHTML = '<div class="lb-top" data-noico><span class="lb-lg">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="">' : logoMark()) + '</span><b>' + esc(c.empresa || '') + '</b><span class="grow"></span><span class="lb-n"></span><button type="button" class="lb-btn lb-x" aria-label="Cerrar">✕</button></div><img class="lb-im" alt="">' + (imgs.length > 1 ? '<button type="button" class="lb-btn lb-nav lb-prev" aria-label="Anterior">‹</button><button type="button" class="lb-btn lb-nav lb-next" aria-label="Siguiente">›</button>' : '');
  var im = $('.lb-im', lb);
  function show(n) { i = (n + imgs.length) % imgs.length; im.classList.remove('z'); im.src = imgs[i].dataset.src.replace('w1600', 'w2400'); im.alt = imgs[i].alt || ''; $('.lb-n', lb).textContent = imgs.length > 1 ? (i + 1) + ' / ' + imgs.length : ''; }
  function close() { document.removeEventListener('keydown', key); lb.remove(); }
  function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft' && imgs.length > 1) show(i - 1); else if (e.key === 'ArrowRight' && imgs.length > 1) show(i + 1); }
  im.onclick = function (e) { e.stopPropagation(); im.classList.toggle('z'); };
  lb.onclick = function (e) { if (e.target === lb) close(); };
  $('.lb-x', lb).onclick = function (e) { e.stopPropagation(); close(); };
  if (imgs.length > 1) { $('.lb-prev', lb).onclick = function (e) { e.stopPropagation(); show(i - 1); }; $('.lb-next', lb).onclick = function (e) { e.stopPropagation(); show(i + 1); }; }
  var tx = 0; lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - tx; if (imgs.length > 1 && Math.abs(d) > 60 && !im.classList.contains('z')) show(i + (d < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener('keydown', key); show(i); document.body.appendChild(lb);
};
function mapHtml(lat, lng, name) { if (lat === '' || lat === null || lat === undefined || lng === '' || lng === null || lng === undefined) return ''; return '<h4 style="margin:14px 0 6px">📍 Ubicación</h4><iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(lat + ',' + lng) + '&z=16&output=embed" title="Mapa"></iframe><a class="small" target="_blank" rel="noopener" data-keep href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lat + ',' + lng) + '">Abrir en Google Maps</a>'; }
/* ===== Ficha pública de lote y proyecto: galería grande, datos clave, tarjeta de precio y contacto ===== */
function pdGallery(ms, cap, lot, noZoom) {
  var im = carImgs(ms), big = lot ? lotPlanSvg(lot, 2.1) : '', n = im.length + (big ? 1 : 0);
  if (!n) return '<div class="pd-hero none">' + ico('image') + '<div class="pd-shade"></div>' + cap + '</div>';
  return '<div class="pd-hero' + (big && !im.length ? ' on-plan' : '') + (noZoom ? ' nozoom' : '') + '" data-n="' + n + '">' + im.map(function (u, i) { return '<div class="pd-s' + (i ? '' : ' on') + '"><i' + (i < 2 ? ' style="background-image:' + esc(cssUrl(u)) + '"' : ' data-bg="' + esc(u) + '"') + '></i></div>'; }).join('') +
    (big ? '<div class="pd-s pd-pl' + (im.length ? '' : ' on') + '">' + big + '</div>' + lotPlanTag('lp-hero') : '') +
    '<div class="pd-shade"></div>' + cap + '<span class="pd-cnt">' + ico(im.length ? 'camera' : 'map') + '<b>1</b> / ' + n + '</span>' + (im.length && !noZoom ? '<button type="button" class="pd-zb" aria-label="Ver fotos en pantalla completa">' + ico('maximize') + '<span>Pantalla completa</span></button>' : '') +
    (n > 1 ? '<button type="button" class="pd-nav pd-prev" aria-label="Foto anterior">' + ico('arrow-left') + '</button><button type="button" class="pd-nav pd-next" aria-label="Foto siguiente">' + ico('arrow-right') + '</button>' : '') + '</div>' +
    (n > 1 ? '<div class="pd-th">' + im.map(function (u, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + ' aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(u) + '" alt="" loading="lazy"></button>'; }).join('') + (big ? '<button type="button" class="pd-tpl" aria-label="Ver ubicación en el plano">' + lotPlanSvg(lot, 1.45) + '<span>Plano</span></button>' : '') + '</div>' : '') +
    (noZoom ? '' : '<div class="pd-zl">' + im.map(function (u) { return '<img data-act="zoom" data-src="' + esc(u) + '" alt="">'; }).join('') + '</div>');
}
function pdInit(root) {
  var h = $('.pd-hero[data-n]', root); if (!h) return;
  var ss = $$('.pd-s', h), th = $$('.pd-th button', root), n = ss.length, i = 0, cnt = $('.pd-cnt b', h);
  function load(k) { var e = $('i', ss[(k + n) % n]); if (e && e.dataset.bg) { e.style.backgroundImage = cssUrl(e.dataset.bg); delete e.dataset.bg; fitOne(e); } }
  function go(k) { k = (k + n) % n; load(k); load(k + 1); ss[i].classList.remove('on'); ss[k].classList.add('on'); h.classList.toggle('on-plan', ss[k].classList.contains('pd-pl')); th.forEach(function (b, j) { b.classList.toggle('on', j === k); }); if (th[k]) th[k].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); i = k; cnt.textContent = i + 1; }
  function zoom() { var z = $$('.pd-zl img', root); if (z[i]) ACT.zoom(z[i]); }
  h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return zoom(); e.stopPropagation(); if (b.classList.contains('pd-prev')) go(i - 1); else if (b.classList.contains('pd-next')) go(i + 1); else if (b.classList.contains('pd-zb')) zoom(); });
  th.forEach(function (b, j) { b.onclick = function () { go(j); }; });
  var x0 = null; h.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  h.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45 && n > 1) go(i + (d < 0 ? 1 : -1)); }, { passive: true });
  root.addEventListener('keydown', function (e) { if (document.querySelector('.lb') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft' && n > 1) go(i - 1); else if (e.key === 'ArrowRight' && n > 1) go(i + 1); });
  load(1); fitBg(root);
}
function pdStat(icon, label, val) { return '<div class="pd-st"><i>' + ico(icon) + '</i><div><small>' + esc(label) + '</small><b>' + val + '</b></div></div>'; }
function pdDocs(ms) { var o = (ms || []).filter(function (m) { return m.tipo !== 'FOTO'; }); return o.length ? '<div class="pd-sec"><h4>' + ico('file-check') + ' Documentos y videos</h4><div class="pd-docs">' + mediaHtml(o) + '</div></div>' : ''; }
function pdMap(lat, lng) { if (lat === '' || lat == null || lng === '' || lng == null) return ''; var q = encodeURIComponent(lat + ',' + lng); return '<div class="pd-sec"><h4>' + ico('pin') + ' Ubicación</h4><iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + q + '&z=16&output=embed" title="Mapa de ubicación"></iframe><a class="pd-gm" target="_blank" rel="noopener" data-keep href="https://www.google.com/maps/search/?api=1&query=' + q + '">' + ico('map') + ' Abrir en Google Maps · Cómo llegar</a></div>'; }
function pdAdvisor(c) { if (!c) return ''; var nm = c.general ? 'Asesor comercial' : (c.nombre || 'Asesor comercial'), ini = nm.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); return '<div class="pd-adv"><span class="av">' + esc(ini) + '</span><div><small>Te atiende</small><b>' + esc(nm) + '</b><small>Respuesta rápida por WhatsApp</small></div></div>'; }
function pdTrust() { return '<div class="pd-trust pd-trow"><span>' + ico('check-circle') + ' Documentos en regla y a la vista</span><span>' + ico('check-circle') + ' Ubicación verificable con GPS</span><span>' + ico('check-circle') + ' Asesoría sin costo en todo el proceso</span></div>'; }
function pdForm(ph) { return '<details class="pd-form" open><summary>Quiero recibir información</summary><form><input class="inp" name="nombre" required maxlength="100" placeholder="Tu nombre *" autocomplete="name"><input class="inp" name="telefono" type="tel" required maxlength="20" placeholder="Tu teléfono / celular *" autocomplete="tel"><textarea class="inp" name="mensaje" maxlength="400" rows="2" placeholder="' + esc(ph) + '"></textarea><div class="err" role="alert"></div><button class="btn btn-primary" type="submit">' + ico('phone') + ' Quiero que me llamen</button></form></details>'; }
function pdVisitBtn(pid, cls) { var on = ((S.cfg && S.cfg.cal) || {}).on !== false && document.getElementById('pcal'); return on ? '<button type="button" class="btn ' + (cls || '') + '" data-act="pvisit" data-proj="' + esc(pid || '') + '">' + ico('calendar') + ' Agendar visita</button>' : ''; }
function pdBindForm(m, extra) {
  var f = $('.pd-form form', m.el); if (!f) return;
  f.onsubmit = async function (e) {
    e.preventDefault(); var er = $('.err', f), bt = $('button[type=submit]', f); er.textContent = ''; bt.disabled = true;
    try { await api('publicInquiry', Object.assign({ nombre: f.nombre.value, telefono: f.telefono.value, mensaje: f.mensaje.value }, extra)); f.outerHTML = '<div class="ok">¡Listo! Un asesor te llamará muy pronto.</div>'; toast('¡Solicitud enviada! Le contactaremos pronto.', 'ok'); }
    catch (x) { er.textContent = x.message; bt.disabled = false; }
  };
}
/* Ajusta el alto de la foto principal de la ficha a la proporción real de la imagen (se ve completa, sin franjas) */
function pdFitHero(root) {
  var h = $('.pd-hero', root), i = h && h.querySelector(':scope > .pd-s > i'); if (!h || !h.querySelector(':scope > .pd-cap') || !i) return;
  var m = String(i.style.backgroundImage || '').match(/url\(["']?(.*?)["']?\)$/); if (!m) return;
  var im = new Image(); im.onload = function () { var w = h.clientWidth, r = im.naturalWidth / im.naturalHeight; if (!w || !r) return; h.style.setProperty('--phh', Math.round(Math.max(120, Math.min(w / r, window.innerHeight * 0.64))) + 'px'); }; im.src = m[1];
}
function pdOpen(title, html) {
  var m = modal({ title: title, body: '<div class="pd" tabindex="-1">' + html + '</div>', size: 'xl', cls: 'md-pub' });
  var x = document.createElement('button'); x.type = 'button'; x.className = 'pd-x'; x.setAttribute('aria-label', 'Cerrar'); x.innerHTML = ico('x'); x.onclick = m.close; $('.md', m.el).appendChild(x);
  pdInit(m.el); attachHls(m.el); try { pdFitHero(m.el); } catch (e) {} var pd = $('.pd', m.el); try { pd.focus({ preventScroll: true }); } catch (e) {}
  return m;
}
ACT.pdavail = function (el) { // cierra la ficha del lote y abre el proyecto, con su plano y su lista de lotes
  var pid = el && el.dataset && el.dataset.proj; $$('.ov').forEach(function (o) { o.remove(); }); document.body.classList.remove('modal-open');
  if (pid && (PUB.proyectos || []).some(function (x) { return x.id === pid; })) { ACT.proj({ dataset: { id: pid } }); return; }
  PUB.f = PUB.f || {}; PUB.f.est = 'DISPONIBLE'; var fe = $('#fest'); if (fe) fe.value = 'DISPONIBLE';
  pcatOpen(true); loadLots(true); var t = document.getElementById('pcat'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
ACT.pdcall = function (el) { var pd = el.closest('.pd'), d = pd && $('.pd-form', pd); if (!d) return; d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); var n = $('[name=nombre]', d); if (n) setTimeout(function () { n.focus({ preventScroll: true }); }, 350); };
ACT.pvisit = function (el) {
  var pid = el.dataset.proj || ''; $$('.ov').forEach(function (o) { o.remove(); }); document.body.classList.remove('modal-open');
  if (PUB.cal && PUB.cal.st) { PUB.cal.st.proj = pid; PUB.cal.st.mode = 'visit'; if (PUB.cal.refreshProj) PUB.cal.refreshProj(); }
  var t = document.getElementById('pcal'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
ACT.lot = function (el) {
  var l = PUB.lotes.concat(PUB.planLots || []).filter(function (x) { return x.id === el.dataset.id; })[0]; if (!l) return;
  var proj = (PUB.proyectos || []).filter(function (p) { return p.id === l.idProyecto; })[0] || {}, loc = [proj.distrito, proj.provincia].filter(Boolean).join(', ');
  var cap = '<div class="pd-cap"><div class="pd-tags"><span class="' + (BADGE[l.estado] || '') + '">' + esc(l.estado) + '</span>' + (l.area ? '<span>' + ico('area') + fmtN(l.area, 2) + ' m²</span>' : '') + '</div><small>' + esc(l.proyecto) + '</small><h2>Lote ' + esc(l.codigo) + '</h2>' + (loc ? '<p>' + ico('pin') + esc(loc) + '</p>' : '') + '</div>';
  var ctx = { lot: l.id, proj: l.idProyecto }, c = l.contacto, ppm = l.area ? l.precio / l.area : 0, sold = l.estado === 'VENDIDO' || l.estado === 'BLOQUEADO', q = l.precioCuotas > 0;
  var alertH = sold ? '<div class="pd-alert">' + ico('lock') + '<div><b>' + (l.estado === 'VENDIDO' ? 'Este lote ya fue vendido' : 'Este lote no está disponible') + '</b><span>No se puede separar ni comprar. Mira los lotes que aún están disponibles en este proyecto.</span></div><button type="button" class="btn btn-primary" data-act="pdavail" data-proj="' + esc(l.idProyecto) + '">Ver lotes disponibles</button></div>'
    : (l.estado === 'SEPARADO' ? '<div class="pd-alert warn">' + ico('clock') + '<div><b>Este lote está separado</b><span>Otro cliente lo reservó. Si la separación vence, puede volver a estar disponible: escríbenos y te avisamos.</span></div></div>' : '');
  var html = pdGallery(l.media, cap, l) + '<div class="pd-grid"><div class="pd-main">' +
    alertH + (l.sunarp || l.indep ? sellosHtml(l, true) : '') + '<div class="pd-stats">' + pdStat('area', 'Área total', fmtN(l.area, 2) + ' m²') + (l.manzana ? pdStat('grid', 'Manzana', esc(l.manzana)) : '') + pdStat('tag', 'Lote N°', esc(l.numero || l.codigo)) + (ppm && !sold ? pdStat('dollar', 'Precio por m²', money(ppm, l.moneda)) : '') + '</div>' +
    (l.descripcion ? '<div class="pd-sec"><h4>' + ico('home') + ' Sobre este lote</h4><p>' + esc(l.descripcion) + '</p></div>' : '') +
    (evid(l.media, l.lat, l.lng).length ? '<div class="pd-sec">' + evPanel(l.media, l.lat, l.lng) + '</div>' : '') + pdTrust() + pdDocs(l.media) +
    '</div><aside class="pd-side"><div class="pd-card' + (sold ? ' sold' : '') + '"><div class="pd-price">' + (sold ? '<small>Estado</small><b>' + (l.estado === 'VENDIDO' ? 'VENDIDO' : 'NO DISPONIBLE') + '</b><span>' + fmtN(l.area, 2) + ' m²</span>' :
      '<small>' + (q ? 'Precio al contado' : 'Precio total') + '</small><b>' + money(l.precio, l.moneda) + '</b>' + (q ? '<em class="pd-m2 pd-q">En cuotas: ' + money(l.precioCuotas, l.moneda) + '</em>' : '') + (l.negociable ? '<em class="pd-neg">' + ico('chat') + ' Precio negociable</em>' : '') + (ppm ? '<span>' + money(ppm, l.moneda) + ' por m² al contado · ' + fmtN(l.area, 2) + ' m²</span>' : '')) + '</div>' +
    (sold ? '<div class="pd-cta"><button type="button" class="btn btn-primary" data-act="pdavail" data-proj="' + esc(l.idProyecto) + '">' + ico('grid') + ' Ver lotes disponibles</button>' + (l.idProyecto && proj.id ? '<button type="button" class="btn" data-act="proj" data-id="' + esc(l.idProyecto) + '">' + ico('building') + ' Ver proyecto</button>' : '') + '</div></div></aside></div>' :
    '<div class="pd-cta">' + waBtn(c, 'CONTACTAR', ico('chat') + ' Escribir por WhatsApp', ctx) + pdVisitBtn(l.idProyecto, 'btn-primary') + '<div class="pd-sub">' + waBtn(c, 'DISPONIBILIDAD', ico('help') + ' Disponibilidad', ctx) + (l.idProyecto && proj.id ? '<button type="button" class="btn" data-act="proj" data-id="' + esc(l.idProyecto) + '">' + ico('building') + ' Ver proyecto</button>' : waBtn(c, 'VENDEDOR', ico('user') + ' Asesor', ctx)) + '</div></div>' +
    pdAdvisor(c) + pdForm('¿Qué te gustaría saber de este lote? (opcional)') + '</div></aside></div>') +
    '<div class="pd-full">' + pdMap(l.lat, l.lng) + '</div>' +
    (sold ? '<div class="pd-bar"><button type="button" class="btn btn-primary" data-act="pdavail" data-proj="' + esc(l.idProyecto) + '">' + ico('grid') + ' Ver lotes disponibles</button></div>' : '<div class="pd-bar">' + waBtn(c, 'CONTACTAR', ico('chat') + ' WhatsApp', ctx) + (pdVisitBtn(l.idProyecto, 'btn-primary') || '<button type="button" class="btn btn-primary" data-act="pdcall">' + ico('phone') + ' Que me llamen</button>') + '</div>');
  var m = pdOpen('Ficha del lote ' + l.codigo, html); pdBindForm(m, { idLote: l.id });
};
ACT.proj = async function (el) {
  var p = PUB.proyectos.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!p) return;
  $$('.ov').forEach(function (o) { if ($('.md-pub', o)) o.remove(); }); // el proyecto reemplaza a la ficha abierta
  var loc = [p.direccion, p.distrito, p.provincia, p.departamento].filter(Boolean).join(', '), ctx = { proj: p.id }, c = p.contacto, nd = Number(p.disponibles) || 0;
  var cap = '<div class="pd-cap"><div class="pd-tags">' + (p.destacado ? '<span class="star">' + ico('star') + ' Destacado</span>' : '') + (nd ? '<span class="ok">' + nd + (nd === 1 ? ' lote disponible' : ' lotes disponibles') + '</span>' : '') + '</div><small>Proyecto</small><h2>' + esc(p.nombre) + '</h2>' + (loc ? '<p>' + ico('pin') + esc(loc) + '</p>' : '') + '</div>';
  var nf = carImgs(p.media).length, ph = carImgs(p.media);
  var top = pdGallery(p.media, cap, null, true); // foto del proyecto arriba (sin pantalla completa)
  var planSec = p.plano ? '<div class="pd-sec"><h4>' + ico('map') + ' Plano de lotes</h4><div class="pd-hero pd-planhero" data-pplan="' + esc(p.id) + '"><div class="pcp-in"><div class="sk" style="position:absolute;inset:0;margin:0;border-radius:0"></div></div><span class="pcp-hint">' + ico('map') + ' Toca un lote para ver su ficha</span><button type="button" class="pcp-full pd-fs" data-act="planfs" data-id="' + esc(p.id) + '">' + ico('maximize') + ' Pantalla completa</button></div></div>' : '';
  var html = top + '<div class="pd-grid"><div class="pd-main">' +
    (p.sunarp || p.indep ? '<div class="pd-sec">' + sellosHtml(p, true) + '</div>' : '') +
    '<div class="pd-stats">' + pdStat('grid', 'Disponibles', nd + (nd === 1 ? ' lote' : ' lotes')) + (p.desde ? pdStat('dollar', 'Lotes desde', moneyR(p.desde, p.moneda)) : '') + (p.desdeM2 ? pdStat('tag', 'Desde por m²', moneyR(p.desdeM2, p.moneda)) : '') + (p.distrito ? pdStat('pin', 'Distrito', esc(p.distrito)) : '') + (!p.desdeM2 && nf ? pdStat('camera', 'Fotos reales', nf + (nf === 1 ? ' foto' : ' fotos')) : '') + '</div>' +
    (p.descripcion ? '<div class="pd-sec"><h4>' + ico('home') + ' Sobre el proyecto</h4><p>' + esc(p.descripcion) + '</p></div>' : '') +
    (evid(p.media, p.lat, p.lng).length ? '<div class="pd-sec">' + evPanel(p.media, p.lat, p.lng) + '</div>' : '') + pdTrust() + pdDocs(p.media) +
    '</div><aside class="pd-side"><div class="pd-card"><div class="pd-price"><small>' + (p.desde ? 'Lotes desde' : 'Proyecto') + '</small><b>' + (p.desde ? moneyR(p.desde, p.moneda) : esc(p.nombre)) + '</b>' + (p.desdeM2 ? '<em class="pd-m2">Solo ' + moneyR(p.desdeM2, p.moneda) + ' por m²</em>' : '') + '<span>' + (nd ? nd + (nd === 1 ? ' lote disponible' : ' lotes disponibles') + ' ahora' : 'Consulta disponibilidad') + '</span></div>' +
    '<div class="pd-cta">' + waBtn(c, 'CONTACTAR', ico('chat') + ' Escribir por WhatsApp', ctx) + pdVisitBtn(p.id, 'btn-primary') + '<div class="pd-sub">' + waBtn(c, 'DISPONIBILIDAD', ico('help') + ' Disponibilidad', ctx) + waBtn(c, 'VENDEDOR', ico('user') + ' Asesor', ctx) + '</div></div>' +
    pdAdvisor(c) + pdForm('¿Qué te gustaría saber del proyecto? (opcional)') + '</div></aside></div>' +
    '<div class="pd-full">' + planSec +
    '<div class="pd-sec"><h4>' + ico('grid') + ' Lotes del proyecto</h4><div id="pl"><div class="sk"></div></div></div>' + pdMap(p.lat, p.lng) + '</div>' +
    '<div class="pd-bar">' + waBtn(c, 'CONTACTAR', ico('chat') + ' WhatsApp', ctx) + (pdVisitBtn(p.id, 'btn-primary') || '<button type="button" class="btn btn-primary" data-act="pdcall">' + ico('phone') + ' Que me llamen</button>') + '</div>';
  var m = pdOpen('Proyecto ' + p.nombre, html); pdBindForm(m, { idProyecto: p.id }); if (p.plano) mountCardPlans(m.el);
  try { var r = await api('publicCatalog', { idProyecto: p.id, size: 60, soloLotes: true }, true); r.lotes.forEach(function (l) { if (!PUB.lotes.some(function (x) { return x.id === l.id; })) PUB.lotes.push(l); }); $('#pl', m.el).innerHTML = r.lotes.length ? '<div class="cards">' + r.lotes.map(lotCard).join('') + '</div>' : '<p class="muted">Pronto publicaremos los lotes de este proyecto. Escríbenos para conocer la disponibilidad.</p>'; carInit($('#pl', m.el)); } catch (e) { $('#pl', m.el).innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
};

/* ====================================================================== panel (shell, menús, rutas) */
var PAGES = {}, CUR = null;
function isAdmin() { return S.user && S.user.ROL === 'ADMIN'; }
var MENU = {
  ADMIN: [['dashboard', '📊', 'Dashboard'], ['calendario', '📅', 'Calendario'], ['proyectos', '🏗️', 'Proyectos'], ['lotes', '📐', 'Lotes'], ['planos', '🗺️', 'Planos de lotes'], ['vendedores', '👥', 'Vendedores y usuarios'], ['clientes', '🧑‍💼', 'Clientes'], ['separaciones', '🔖', 'Separaciones'], ['ventas', '💰', 'Ventas'], ['pagos', '🧾', 'Pagos y vouchers'], ['comisiones', '💵', 'Comisiones'], ['liquidaciones', '📑', 'Liquidaciones'], ['contratos', '📄', 'Contratos'], ['multimedia', '🖼️', 'Multimedia y documentos'], ['whatsapp', '📱', 'Contactos WhatsApp'], ['control', '📈', 'Control y actividades'], ['notificaciones', '🔔', 'Notificaciones'], ['visitas', '🌐', 'Visitas web'], ['config', '⚙️', 'Configuración'], ['ia', '🧠', 'Centro de IA'], ['auditoria', '🛡️', 'Auditoría']],
  VENDEDOR: [['dashboard', '📊', 'Inicio'], ['registro', '📝', 'Registro rápido'], ['voucher', '📷', 'Escanear voucher'], ['calendario', '📅', 'Calendario'], ['lotes', '📐', 'Lotes'], ['planos', '🗺️', 'Planos de lotes'], ['proyectos', '🏗️', 'Proyectos'], ['clientes', '🧑‍💼', 'Mis clientes'], ['separaciones', '🔖', 'Mis separaciones'], ['ventas', '💰', 'Mis ventas'], ['pagos', '🧾', 'Mis pagos'], ['comisiones', '💵', 'Mis comisiones'], ['contratos', '📄', 'Contratos'], ['archivos', '📁', 'Mis archivos'], ['actividades', '📈', 'Mis actividades']]
};
var MENU_GROUPS = {
  ADMIN: [['Principal', ['dashboard', 'visitas', 'calendario']], ['Catálogo', ['proyectos', 'lotes', 'planos', 'multimedia']], ['Ventas', ['clientes', 'separaciones', 'ventas', 'contratos']], ['Finanzas', ['pagos', 'comisiones', 'liquidaciones']], ['Equipo', ['vendedores', 'control', 'whatsapp']], ['Sistema', ['notificaciones', 'ia', 'auditoria', 'config']]],
  VENDEDOR: [['Principal', ['dashboard', 'registro', 'voucher', 'calendario']], ['Catálogo', ['proyectos', 'lotes', 'planos']], ['Mis ventas', ['clientes', 'separaciones', 'ventas', 'contratos']], ['Finanzas', ['pagos', 'comisiones']], ['Mi trabajo', ['actividades', 'archivos']]]
};
function navHtml(m, role, item) {
  var by = {}, used = {}; m.forEach(function (x) { by[x[0]] = x; });
  var h = (MENU_GROUPS[role] || []).map(function (g) {
    var its = g[1].map(function (r) { used[r] = 1; return by[r]; }).filter(Boolean); if (!its.length) return '';
    return '<div class="nav-g"><div class="nav-h" data-noico>' + esc(g[0]) + '</div>' + its.map(item).join('') + '</div>';
  }).join('');
  var rest = m.filter(function (x) { return !used[x[0]]; }); if (rest.length) h += '<div class="nav-g"><div class="nav-h" data-noico>Otros</div>' + rest.map(item).join('') + '</div>';
  return h;
}
var BOTTOM = { ADMIN: ['dashboard', 'pagos', 'ventas', 'control'], VENDEDOR: ['dashboard', 'registro', 'voucher', 'ventas'] };
function enterApp() {
  var stb = document.getElementById('story'); if (stb) stb.remove();
  document.body.className = ''; S.mustChange = S.user.DEBE_CAMBIAR_CLAVE === 'SI'; S.sellers = null; S.banks = null; S.route = 'dashboard';
  var m = MENU[S.user.ROL], bn = BOTTOM[S.user.ROL];
  function item(x) { return '<button class="nav-i" data-act="nav" data-r="' + x[0] + '"><span class="ic">' + x[1] + '</span><span class="tx">' + esc(x[2]) + '</span></button>'; }
  var bottom = bn.map(function (r) { var x = m.filter(function (y) { return y[0] === r; })[0]; return '<button class="bn' + (r === 'voucher' ? ' cta' : '') + '" data-act="nav" data-r="' + r + '" data-bn="' + r + '"><span class="ic">' + x[1] + '</span><span>' + esc(x[2].replace('Registro rápido', 'Registrar').replace('Mis ', '').replace('Escanear ', 'Scan ').replace('Pagos y ', '').replace('Control y actividades', 'Control')) + '</span></button>'; });
  bottom.splice(Math.min(2, bottom.length), 0, ''); bottom = bottom.filter(Boolean);
  $('#app').innerHTML = '<div class="shell' + (store('side') === '1' ? ' collapsed' : '') + '" id="shell"><div class="drawer-bg" data-act="drawer"></div><aside class="side"><div class="brand">' + brandHtml() + '</div><nav>' + navHtml(m, S.user.ROL, item) + '<div class="nav-g"><div class="nav-h" data-noico>Sitio</div><button class="nav-i" data-act="home"><span class="ic">🌐</span><span class="tx">Ver catálogo público</span></button></div></nav></aside><div class="main">' + avisoAppHtml() + '<header class="top"><button class="btn btn-sm btn-ghost" data-act="drawer" id="burger" aria-label="Menú">☰</button><h2 id="ptitle"></h2><button class="btn btn-sm" data-act="theme" title="Modo claro/oscuro" aria-label="Modo claro/oscuro">🌓</button><button class="usrchip" data-act="account" aria-label="Mi cuenta"><span class="av">' + esc((S.user.NOMBRE_COMPLETO || '?').trim().charAt(0).toUpperCase()) + '</span><span class="un">' + esc(S.user.NOMBRE_COMPLETO.split(' ')[0]) + '<small>' + (S.user.ROL === 'ADMIN' ? 'Administrador' : 'Vendedor') + '</small></span></button></header><main id="content"></main></div><nav class="bottom">' + bottom.join('') + '<button class="bn" data-act="drawer"><span class="ic">☰</span><span>Más</span></button></nav></div>';
  route('dashboard');
  if (S.mustChange) changePwdDialog(true); else prefetchApp();
}
ACT.nav = function (el) { route(el.dataset.r); $('#shell').classList.remove('show-drawer'); };
ACT.drawer = function () { if (window.innerWidth > 900) ACT.collapse(); else $('#shell').classList.toggle('show-drawer'); };
ACT.collapse = function () { var s = $('#shell'); s.classList.toggle('collapsed'); store('side', s.classList.contains('collapsed') ? '1' : '0'); };
ACT.account = function () {
  var m = modal({ title: 'Mi cuenta', body: '<p><b>' + esc(S.user.NOMBRE_COMPLETO) + '</b><br><span class="muted">' + esc(S.user.CORREO) + '</span><br>' + badge(S.user.ROL) + '</p><div class="row"><button class="btn" id="a1">🔑 Cambiar contraseña</button><button class="btn btn-danger" id="a2">Cerrar sesión</button></div>' });
  $('#a1', m.el).onclick = function () { m.close(); changePwdDialog(false); }; $('#a2', m.el).onclick = function () { m.close(); doLogout(); };
};
function route(name) {
  var m = MENU[S.user.ROL], it = m.filter(function (x) { return x[0] === name; })[0]; if (!it) { name = 'dashboard'; it = m[0]; }
  destroyCharts(); S.route = name; CUR = null; if (S.cleanup) { try { S.cleanup(); } catch (e) {} S.cleanup = null; }
  $$('.nav-i').forEach(function (b) { b.classList.toggle('on', b.dataset.r === name); }); $$('.bn').forEach(function (b) { b.classList.toggle('on', b.dataset.bn === name); });
  $('#ptitle').textContent = it[2]; var box = $('#content'); box.innerHTML = ''; window.scrollTo(0, 0);
  try { var pr = PAGES[name](box); if (pr && pr.catch) pr.catch(function (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }); } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
}
async function sellersOpts(all) { if (!S.sellers) S.sellers = await api('sellersLite', {}, true); return S.sellers.filter(function (s) { return all || s.activo; }).map(function (s) { return { v: s.id, l: s.nombre + (s.activo ? '' : ' (inactivo)') }; }); }
async function projOpts() { var r = await api('projectsLite', {}, true); return r.map(function (x) { return { v: x.id, l: x.nombre + (x.estado === 'ACTIVO' ? '' : ' (inactivo)') }; }); }
async function bankList() { if (!S.banks) S.banks = await api('banksList', {}, true); return S.banks.filter(function (b) { return b.ESTADO === 'ACTIVO'; }).map(function (b) { return b.NOMBRE; }); }
async function clientOpts(idV) { var r = await api('clientsLite', { idVendedor: idV || '' }, true); return r.map(function (c) { return { v: c.id, l: c.nombre + ' · ' + c.dni }; }); }
function fsel(name, opts, ph) { return '<select class="inp" data-f="' + name + '" style="max-width:200px"><option value="">' + esc(ph) + '</option>' + optsHtml(opts, '') + '</select>'; }
function fval(b, n) { var e = $('[data-f=' + n + ']', b); return e ? e.value : ''; }
function mp(o) { return 'S/ ' + fmtN(o.PEN) + '<br><span class="small muted">US$ ' + fmtN(o.USD) + '</span>'; }

/* ====================================================================== planos interactivos de lotes
   Imagen del plano + contorno de cada lote. El color sale en vivo del estado real del lote. */
var PLAN_COL = { DISPONIBLE: '#16a34a', SEPARADO: '#f59e0b', VENDIDO: '#dc2626', BLOQUEADO: '#64748b' };
var PLAN_LBL = { DISPONIBLE: 'Disponible', SEPARADO: 'Separado', VENDIDO: 'Vendido', BLOQUEADO: 'No disponible' };
var PLAN_ORD = ['DISPONIBLE', 'SEPARADO', 'VENDIDO', 'BLOQUEADO'];
function polyCenter(v) {
  var a = 0, cx = 0, cy = 0;
  for (var i = 0, j = v.length - 1; i < v.length; j = i++) { var f = v[j][0] * v[i][1] - v[i][0] * v[j][1]; a += f; cx += (v[j][0] + v[i][0]) * f; cy += (v[j][1] + v[i][1]) * f; }
  if (Math.abs(a) < 1e-6) { var sx = 0, sy = 0; v.forEach(function (q) { sx += q[0]; sy += q[1]; }); return [sx / v.length, sy / v.length]; }
  return [cx / (3 * a), cy / (3 * a)];
}
function polyBox(v) { var b = [Infinity, Infinity, -Infinity, -Infinity]; v.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }); return b; }
function planFitW(wrap, pl, vh) { var cw = wrap.clientWidth || 600; return Math.max(Math.min(cw - 2, window.innerHeight * vh * pl.w / pl.h), 120); }
function planZoom(wrap, svg, pl, z, vh) { // ancho en px = ajuste × zoom; conserva el centro visible
  var cx = (wrap.scrollLeft + wrap.clientWidth / 2) / (wrap.scrollWidth || 1), cy = (wrap.scrollTop + wrap.clientHeight / 2) / (wrap.scrollHeight || 1);
  svg.style.width = Math.round(planFitW(wrap, pl, vh) * z) + 'px';
  wrap.scrollLeft = cx * wrap.scrollWidth - wrap.clientWidth / 2; wrap.scrollTop = cy * wrap.scrollHeight - wrap.clientHeight / 2;
}
function polyPts(v) { return v.map(function (q) { return q[0] + ',' + q[1]; }).join(' '); }
/* lots: [{ id, codigo, estado, area, precio, moneda, poly }] ; o.act = data-act para clic (página pública) ; o.sel = id resaltado */
function planSvg(pl, lots, o) {
  o = o || {};
  var w = pl.w, h = pl.h, M = Math.max(w, h), sw = (M / 480).toFixed(1), s = '', t = '';
  lots.forEach(function (l) {
    if (!l.poly || l.poly.length < 3) return;
    var c = PLAN_COL[l.estado] || PLAN_COL.BLOQUEADO, sel = o.sel === l.id;
    s += '<polygon class="lt' + (sel ? ' sel' : '') + '" data-lid="' + esc(l.id) + '" data-st="' + esc(l.estado) + '" points="' + polyPts(l.poly) + '" fill="' + c + '" fill-opacity=".42" stroke="' + (sel ? '#111' : c) + '" stroke-width="' + (sel ? sw * 2.2 : sw) + '" stroke-linejoin="round"' + (o.act ? ' data-act="' + o.act + '" data-id="' + esc(l.id) + '"' : '') + '><title>Lote ' + esc(l.codigo) + ' · ' + esc(PLAN_LBL[l.estado] || l.estado) + '</title></polygon>';
    var ct = polyCenter(l.poly), b = polyBox(l.poly), bw = b[2] - b[0], bh = b[3] - b[1], code = String(l.codigo || '');
    var fs = Math.max(Math.min(bw / Math.max(code.length * 0.62, 2.4), bh / 3.2, M / 34), M / 170);
    t += '<text class="lc" data-st="' + esc(l.estado) + '" x="' + ct[0].toFixed(1) + '" y="' + (ct[1] + fs * 0.25).toFixed(1) + '" font-size="' + fs.toFixed(1) + '" stroke-width="' + (fs / 5).toFixed(1) + '" text-anchor="middle" fill="#111">' + esc(code) + '</text>';
    if (l.area && bh > fs * 2.8) t += '<text class="lc" data-st="' + esc(l.estado) + '" x="' + ct[0].toFixed(1) + '" y="' + (ct[1] + fs * 1.15).toFixed(1) + '" font-size="' + (fs * 0.55).toFixed(1) + '" stroke-width="' + (fs / 8).toFixed(1) + '" text-anchor="middle" fill="#222">' + fmtN(l.area, 2) + ' m²</text>';
  });
  return '<svg class="plv-svg" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" fill="#f4f1ea"/><image href="' + esc(pl.img) + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none"/>' + s + t + (o.extraSvg || '') + '</svg>';
}
/* Visor: leyenda con conteo (clic para ocultar/mostrar estados), zoom, vista 3D y ficha al pasar el mouse */
function planMount(host, pl, lots, o) {
  o = o || {};
  var cnt = {}, byId = {}, z = 1; lots.forEach(function (l) { byId[l.id] = l; if (l.poly) cnt[l.estado] = (cnt[l.estado] || 0) + 1; });
  host.innerHTML = '<div class="plv" data-noico><div class="plv-bar"><div class="plv-lg">' + PLAN_ORD.filter(function (k) { return cnt[k]; }).map(function (k) { return '<button type="button" data-st="' + k + '" title="Mostrar u ocultar"><i style="background:' + PLAN_COL[k] + '"></i>' + PLAN_LBL[k] + ' · ' + cnt[k] + '</button>'; }).join('') + '</div><span class="grow"></span>' +
    '<div class="plv-zm"><button type="button" class="btn btn-sm" data-z="-1" aria-label="Alejar">−</button><button type="button" class="btn btn-sm" data-z="0">Ajustar</button><button type="button" class="btn btn-sm" data-z="1" aria-label="Acercar">+</button><button type="button" class="btn btn-sm" data-3d>Vista 3D</button></div></div>' +
    '<div class="plv-wrap">' + planSvg(pl, lots, o) + '<div class="plv-tip hide"></div></div>' + (o.note ? '<div class="small muted">' + o.note + '</div>' : '') + '</div>';
  var wrap = $('.plv-wrap', host), svg = $('svg', wrap), tip = $('.plv-tip', wrap);
  function setZ(nz) { z = Math.min(Math.max(nz, 1), 6); planZoom(wrap, svg, pl, z, o.vh || 0.74); }
  setZ(1);
  $$('[data-z]', host).forEach(function (b) { b.onclick = function () { var d = Number(b.dataset.z); setZ(d ? z * (d > 0 ? 1.5 : 1 / 1.5) : 1); }; });
  $('[data-3d]', host).onclick = function () { var on = wrap.classList.toggle('d3'); this.textContent = on ? 'Vista 2D' : 'Vista 3D'; };
  $$('.plv-lg button', host).forEach(function (b) { b.onclick = function () { var off = b.classList.toggle('off'); $$('[data-st="' + b.dataset.st + '"]', svg).forEach(function (x) { x.classList.toggle('off', off); }); }; });
  wrap.addEventListener('mousemove', function (e) {
    var p = e.target.closest && e.target.closest('.lt'), l = p && byId[p.dataset.lid];
    if (!l || p.classList.contains('off')) { tip.classList.add('hide'); return; }
    var r = wrap.getBoundingClientRect();
    tip.innerHTML = '<b>Lote ' + esc(l.codigo) + '</b> ' + badge(l.estado) + '<br>' + (l.area ? fmtN(l.area, 2) + ' m²' : '') + (l.precio ? ' · ' + money(l.precio, l.moneda) : '') + '<br><span class="muted">' + (o.tipHint || 'Clic para ver detalles') + '</span>';
    tip.style.left = Math.min(e.clientX - r.left + wrap.scrollLeft + 14, wrap.scrollLeft + wrap.clientWidth - 220) + 'px'; tip.style.top = (e.clientY - r.top + wrap.scrollTop + 14) + 'px'; tip.classList.remove('hide');
  });
  wrap.addEventListener('mouseleave', function () { tip.classList.add('hide'); });
  if (o.onLot) wrap.addEventListener('click', function (e) { var p = e.target.closest && e.target.closest('.lt'); if (p && byId[p.dataset.lid] && !p.classList.contains('off')) o.onLot(byId[p.dataset.lid]); });
  return { wrap: wrap, svg: svg, setZ: setZ };
}
function planFromPublic(lots) { return lots.map(function (l) { return { id: l.id, codigo: l.codigo, estado: l.estado, area: l.area, precio: l.precio, moneda: l.moneda, poly: l.poly }; }); }
function planFromPanel(lots) { return lots.map(function (l) { return { id: l.ID_LOTE, codigo: l.CODIGO_LOTE, estado: l.ESTADO, area: l.AREA_M2, precio: l.PRECIO, moneda: l.MONEDA, poly: l.poly, row: l }; }); }

/* ---- página pública: sección «Plano interactivo» y plano dentro de la ficha del proyecto */
async function pubPlanLoad(host, idp) {
  host.innerHTML = '<div class="sk" style="height:320px"></div>';
  try {
    var r = await api('publicPlan', { idProyecto: idp }, true);
    PUB.planLots = (PUB.planLots || []).filter(function (x) { return x.idProyecto !== idp; }).concat(r.lotes);
    planMount(host, r.plano, planFromPublic(r.lotes), { act: 'lot', tipHint: 'Toque o haga clic para ver la ficha', note: 'Los colores muestran el estado real de cada lote. Toque un lote para ver su ficha, fotos y contacto. Plano referencial.' });
  } catch (e) { host.innerHTML = '<div class="card muted">' + esc(e.message) + '</div>'; }
}
/* Plano interactivo dentro de la tarjeta del proyecto (reemplaza la foto): cada lote con el color de su estado; al tocarlo se abre su ficha */
/* Plano en pantalla completa: zoom (+ / − / rueda), arrastrar para moverse, leyenda y clic en el lote para ver su ficha */
ACT.planfs = async function (el) {
  var idp = el.dataset.id, pr = (PUB.proyectos || []).filter(function (x) { return x.id === idp; })[0] || {};
  var ov = document.createElement('div'); ov.className = 'pfs'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Plano en pantalla completa');
  ov.innerHTML = '<div class="pfs-h" data-noico><div class="pfs-t"><b>' + esc(pr.nombre || 'Plano de lotes') + '</b><small>Plano de lotes · toca un lote para ver su ficha</small></div><button type="button" class="pfs-x" aria-label="Cerrar pantalla completa">' + ico('x') + '</button></div><div class="pfs-b"><div class="sk" style="height:60vh"></div></div>';
  document.body.appendChild(ov); document.body.classList.add('modal-open');
  function close() { document.removeEventListener('keydown', key); if (document.fullscreenElement === ov && document.exitFullscreen) { try { document.exitFullscreen(); } catch (x) {} } ov.remove(); if (!document.querySelector('.ov')) document.body.classList.remove('modal-open'); }
  function key(e) { if (e.key !== 'Escape' || document.querySelector('.lb')) return; var all = $$('.ov'), top = all[all.length - 1]; if (top && (ov.compareDocumentPosition(top) & Node.DOCUMENT_POSITION_FOLLOWING)) return; close(); }
  document.addEventListener('keydown', key); $('.pfs-x', ov).onclick = close;
  if (ov.requestFullscreen) { try { var fr = ov.requestFullscreen(); if (fr && fr.catch) fr.catch(function () {}); } catch (x) {} }
  document.addEventListener('fullscreenchange', function fc() { if (!document.fullscreenElement) { document.removeEventListener('fullscreenchange', fc); } });
  try {
    var r = await api('publicPlan', { idProyecto: idp }, true);
    PUB.planLots = (PUB.planLots || []).filter(function (x) { return x.idProyecto !== idp; }).concat(r.lotes);
    var ctl = planMount($('.pfs-b', ov), r.plano, planFromPublic(r.lotes), { act: 'lot', vh: 0.8, tipHint: 'Toque o haga clic para ver la ficha', note: 'Use + y − (o la rueda del mouse) para acercar, y arrastre para moverse por el plano.' });
    var w = ctl.wrap, drag = null;
    w.addEventListener('wheel', function (e) { if (!e.ctrlKey && Math.abs(e.deltaY) < 1) return; e.preventDefault(); var b = $('.pfs [data-z="' + (e.deltaY < 0 ? 1 : -1) + '"]'); if (b) b.click(); }, { passive: false });
    w.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.target.closest('.lt')) return; drag = { x: e.clientX, y: e.clientY, l: w.scrollLeft, t: w.scrollTop }; w.classList.add('grab'); });
    window.addEventListener('pointermove', function (e) { if (!drag) return; w.scrollLeft = drag.l - (e.clientX - drag.x); w.scrollTop = drag.t - (e.clientY - drag.y); });
    window.addEventListener('pointerup', function () { drag = null; w.classList.remove('grab'); });
  } catch (x) { $('.pfs-b', ov).innerHTML = '<div class="card err">' + esc(x.message) + '</div>'; }
};
function mountCardPlans(root) {
  $$('[data-pplan]', root).forEach(async function (box) {
    var idp = box.dataset.pplan, inn = $('.pcp-in', box);
    try {
      var r = await api('publicPlan', { idProyecto: idp }, true);
      PUB.planLots = (PUB.planLots || []).filter(function (x) { return x.idProyecto !== idp; }).concat(r.lotes);
      var pl = r.plano; box.style.setProperty('--par', pl.w + ' / ' + pl.h);
      inn.innerHTML = '<div class="pcp-bg" style="background-image:' + esc(cssUrl(pl.img)) + '"></div>' + planSvg(pl, planFromPublic(r.lotes), { act: 'lot' }).replace('class="plv-svg"', 'class="plv-svg pcp-svg" preserveAspectRatio="xMidYMid meet"');
      var cnt = {}; r.lotes.forEach(function (l) { cnt[l.estado] = (cnt[l.estado] || 0) + 1; });
      var lg = document.createElement('div'); lg.className = 'pcp-lg'; lg.innerHTML = PLAN_ORD.filter(function (k) { return cnt[k]; }).map(function (k) { return '<span><i style="background:' + PLAN_COL[k] + '"></i>' + esc(PLAN_LBL[k] || k) + ' · ' + cnt[k] + '</span>'; }).join(''); box.appendChild(lg);
    } catch (e) { inn.innerHTML = '<div class="pcp-err">' + ico('map') + ' Plano no disponible</div>'; }
  });
}
function drawPlans() { // el plano ahora va dentro de la tarjeta del proyecto: la sección aparte queda vacía y oculta
  var box0 = $('#pplan'); if (box0) box0.innerHTML = ''; pubNavShow('pplan', false); PUB.planKey = ''; return;
  var box = $('#pplan'); if (!box) return;
  var ps = PUB.proyectos.filter(function (p) { return p.plano; });
  pubNavShow('pplan', !!ps.length);
  if (!ps.length) { box.innerHTML = ''; PUB.planKey = ''; return; }
  var key = ps.map(function (p) { return p.id; }).join(','); if (PUB.planKey === key && $('#pplv')) return; PUB.planKey = key;
  var cur = ps.some(function (p) { return p.id === PUB.planCur; }) ? PUB.planCur : ps[0].id; PUB.planCur = cur;
  box.innerHTML = '<div class="sec-h"><div><span class="eyebrow dark">🗺️ Paso 2 · También en el plano</span><h2>Ubica tu lote en el plano</h2><p class="muted">Verde: disponible · Amarillo: separado · Rojo: vendido. Toca un lote para ver su ficha.</p></div></div>' +
    (ps.length > 1 ? '<div class="plv-tabs">' + ps.map(function (p) { return '<button type="button" class="' + (p.id === cur ? 'on' : '') + '" data-pp="' + esc(p.id) + '">' + esc(p.nombre) + '</button>'; }).join('') + '</div>' : '<h3 style="margin:0 0 10px">' + esc(ps[0].nombre) + '</h3>') +
    '<div class="card" id="pplv"></div>';
  icoScan(box);
  $$('[data-pp]', box).forEach(function (b) { b.onclick = function () { PUB.planCur = b.dataset.pp; $$('[data-pp]', box).forEach(function (x) { x.classList.toggle('on', x === b); }); pubPlanLoad($('#pplv'), b.dataset.pp); }; });
  pubPlanLoad($('#pplv'), cur);
}

/* ---- panel: página «Planos de lotes» (admin y vendedor) */
PAGES.planos = async function (box) {
  var A = isAdmin(), pre = S.planProj, po, ls; S.planProj = null;
  try { var rr = await Promise.all([projOpts(), api('plansList', {}, true)]); po = rr[0]; ls = rr[1]; } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; return; }
  var ready = {}; ls.forEach(function (x) { if (x.listo) ready[x.idProyecto] = 1; });
  if (!A) po = po.filter(function (o) { return ready[o.v]; });
  if (!po.length) { box.innerHTML = '<div class="card center muted" style="padding:30px">' + (A ? 'Aún no hay proyectos.' : 'Todavía no hay planos publicados. Cuando la administración cargue el plano de un proyecto aparecerá aquí.') + '</div>'; return; }
  var sel = pre && po.some(function (o) { return o.v === pre; }) ? pre : ((po.filter(function (o) { return ready[o.v]; })[0] || po[0]).v);
  box.innerHTML = '<div class="card"><div class="row" style="align-items:flex-end"><label class="f" style="flex:1;min-width:220px;margin:0"><span class="lt">Proyecto</span><select id="pq">' + po.map(function (o) { return '<option value="' + esc(o.v) + '"' + (o.v === sel ? ' selected' : '') + '>' + esc(o.l) + (A ? (ready[o.v] ? ' · con plano' : ' · sin plano') : '') + '</option>'; }).join('') + '</select></label>' + (A ? '<button class="btn btn-primary" id="ped">✏️ Editar plano</button>' : '') + '<button class="btn" id="prf">↻ Actualizar</button><button class="btn btn-primary" id="ppdf">📄 Descargar PDF (estado actual)</button></div></div><div class="card" id="pv" style="margin-top:12px"></div>';
  var host = $('#pv', box);
  async function load() {
    host.innerHTML = '<div class="sk" style="height:320px"></div>';
    try {
      var d = await api('planGet', { idProyecto: sel });
      if (!d.plano || !d.plano.img || !d.lotes.some(function (l) { return l.poly; })) { host.innerHTML = '<div class="center muted" style="padding:30px">Este proyecto aún no tiene plano' + (d.plano && d.plano.img ? ' con lotes dibujados' : '') + '.' + (A ? '<br><br><button class="btn btn-primary" id="ped2">✏️ Crear / completar plano</button>' : '') + '</div>'; if (A) $('#ped2', host).onclick = function () { planEditor(sel, load); }; return; }
      var faltan = d.lotes.filter(function (l) { return !l.poly; }).length;
      planMount(host, d.plano, planFromPanel(d.lotes), { tipHint: 'Clic para ver opciones', note: 'Colores en vivo según el estado de cada lote.' + (A && faltan ? ' <b>' + faltan + ' lote(s) aún sin dibujar.</b>' : '') + (A && !d.plano.publico ? ' <b>Este plano no se muestra en la página pública.</b>' : ''), onLot: function (l) { planLotInfo(l.row, load); } });
    } catch (e) { host.innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }
  }
  $('#pq', box).onchange = function () { sel = this.value; load(); };
  $('#prf', box).onclick = load;
  $('#ppdf', box).onclick = function () { planPdf(sel, this); };
  if (A) $('#ped', box).onclick = function () { planEditor(sel, load); };
  CUR = { reload: load }; // tras separar o vender desde el plano, se recarga con el estado nuevo
  icoScan(box); load();
};
/* ===== Plano en PDF con el estado actual (para imprimir). Se dibuja en el navegador y se arma un PDF A4 sin librerías externas. */
function pdfFromJpegs(pages, PW_, PH_) { // pages: [{ data: Uint8Array JPEG, w, h }] → Blob PDF (A4 vertical por defecto; imagen a página completa)
  var W = PW_ || 595.28, H = PH_ || 841.89, chunks = [], off = 0, xref = [], enc = function (s) { var b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
  function put(x) { var b = typeof x === 'string' ? enc(x) : x; chunks.push(b); off += b.length; }
  function obj(n, body) { xref[n] = off; put(n + ' 0 obj\n'); body(); put('\nendobj\n'); }
  var n = pages.length, kids = []; for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1, function () { put('<< /Type /Catalog /Pages 2 0 R >>'); });
  obj(2, function () { put('<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>'); });
  pages.forEach(function (pg, i) {
    var po = 3 + i * 3, co = po + 1, io = po + 2, cs = 'q ' + W.toFixed(2) + ' 0 0 ' + H.toFixed(2) + ' 0 0 cm /Im' + i + ' Do Q';
    obj(po, function () { put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W.toFixed(2) + ' ' + H.toFixed(2) + '] /Resources << /XObject << /Im' + i + ' ' + io + ' 0 R >> >> /Contents ' + co + ' 0 R >>'); });
    obj(co, function () { put('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream'); });
    obj(io, function () { put('<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.data.length + ' >>\nstream\n'); put(pg.data); put('\nendstream'); });
  });
  var total = 3 + n * 3, xo = off, x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
  for (var k = 1; k < total; k++) x += ('0000000000' + xref[k]).slice(-10) + ' 00000 n \n';
  put(x + 'trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xo + '\n%%EOF');
  return new Blob(chunks, { type: 'application/pdf' });
}
function canvasJpeg(cv) { var b64 = cv.toDataURL('image/jpeg', 0.9).split(',')[1], bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return { data: u, w: cv.width, h: cv.height }; }
async function planPdf(idp, btn) {
  var old = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = 'Generando PDF…'; }
  try {
    var r = await api('planReport', { idProyecto: idp }), im = await loadImg(r.plano.img);
    var PW = 1240, PH = 1754, M = 70, FF = getComputedStyle(document.body).fontFamily || 'sans-serif', COL = PLAN_COL, pages = [];
    var cnt = {}, area = {}; r.lotes.forEach(function (l) { cnt[l.estado] = (cnt[l.estado] || 0) + 1; area[l.estado] = (area[l.estado] || 0) + l.area; });
    var fecha = new Date().toLocaleString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    function page() { var cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; var c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, PW, PH); return { cv: cv, c: c }; }
    function txt(c, s, x, y, size, opt) { opt = opt || {}; c.font = (opt.w || 600) + ' ' + size + 'px ' + FF; c.fillStyle = opt.col || '#111827'; c.textAlign = opt.al || 'left'; c.textBaseline = 'alphabetic'; if (opt.max) { while (c.measureText(s).width > opt.max && s.length > 3) s = s.slice(0, -2) + '…'; } c.fillText(s, x, y); }
    function head(c, sub) {
      c.fillStyle = '#0f2a43'; c.fillRect(0, 0, PW, 150);
      txt(c, r.empresa, M, 62, 30, { w: 800, col: '#fff', max: PW - 2 * M - 360 });
      txt(c, r.proyecto + (r.ubicacion ? ' · ' + r.ubicacion : ''), M, 104, 22, { w: 500, col: '#cfe0ee', max: PW - 2 * M - 360 });
      txt(c, sub, PW - M, 62, 22, { w: 800, col: '#f5a524', al: 'right' });
      txt(c, 'Estado al ' + fecha, PW - M, 102, 20, { w: 600, col: '#fff', al: 'right' });
    }
    function foot(c, i, n) { c.fillStyle = '#e5e7eb'; c.fillRect(M, PH - 70, PW - 2 * M, 2); txt(c, 'Generado por ' + (r.por || '') + ' · Documento referencial: el estado puede cambiar después de esta fecha.', M, PH - 36, 16, { w: 500, col: '#6b7280', max: PW - 2 * M - 140 }); txt(c, 'Página ' + i + ' de ' + n, PW - M, PH - 36, 16, { w: 700, col: '#6b7280', al: 'right' }); }
    // ---- página 1: plano con colores
    var p1 = page(), c = p1.c; head(c, 'PLANO DE LOTES');
    var ord = PLAN_ORD.filter(function (k) { return cnt[k]; }), lx = M, ly = 200;
    ord.forEach(function (k) { var lbl = (PLAN_LBL[k] || k) + ': ' + cnt[k], w; c.font = '700 22px ' + FF; w = c.measureText(lbl).width + 60; c.fillStyle = '#f3f4f6'; c.beginPath(); c.roundRect ? c.roundRect(lx, ly - 30, w, 44, 22) : c.rect(lx, ly - 30, w, 44); c.fill(); c.fillStyle = COL[k]; c.fillRect(lx + 18, ly - 15, 16, 16); txt(c, lbl, lx + 44, ly, 22, { w: 700 }); lx += w + 14; });
    txt(c, 'Total: ' + r.lotes.length + ' lotes', PW - M, ly, 22, { w: 700, al: 'right', col: '#374151' });
    var top = 250, avW = PW - 2 * M, avH = PH - top - 110, sc = Math.min(avW / r.plano.w, avH / r.plano.h), dw = r.plano.w * sc, dh = r.plano.h * sc, ox = M + (avW - dw) / 2, oy = top + (avH - dh) / 2;
    c.save(); c.drawImage(im, ox, oy, dw, dh); c.strokeStyle = '#d1d5db'; c.lineWidth = 2; c.strokeRect(ox, oy, dw, dh);
    r.lotes.forEach(function (l) {
      if (!l.poly || l.poly.length < 3) return; var col = COL[l.estado] || '#64748b';
      c.beginPath(); l.poly.forEach(function (q, i) { var X = ox + q[0] * sc, Y = oy + q[1] * sc; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.closePath();
      c.globalAlpha = 0.42; c.fillStyle = col; c.fill(); c.globalAlpha = 1; c.lineWidth = 3; c.strokeStyle = col; c.stroke();
      var ct = polyCenter(l.poly), b = polyBox(l.poly), fs = Math.max(14, Math.min(34, (b[2] - b[0]) * sc / 4, (b[3] - b[1]) * sc / 3)), X = ox + ct[0] * sc, Y = oy + ct[1] * sc;
      c.font = '800 ' + fs + 'px ' + FF; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = fs / 4; c.strokeStyle = '#fff'; c.strokeText(l.codigo, X, Y); c.fillStyle = '#111'; c.fillText(l.codigo, X, Y);
      var st = PLAN_LBL[l.estado] || l.estado; c.font = '700 ' + Math.round(fs * 0.5) + 'px ' + FF; c.lineWidth = fs / 7; c.strokeText(st, X, Y + fs * 0.75); c.fillStyle = col; c.fillText(st, X, Y + fs * 0.75);
    });
    c.restore(); pages.push(p1);
    // ---- páginas siguientes: tabla de lotes
    var cols = [['Lote', 110], ['Área m²', 120], ['Precio', 170], ['Estado', 150], ['Cliente', 300], ['Pagado', 220]], rowH = 46, perPage = Math.floor((PH - 360 - 90) / rowH), list = r.lotes;
    for (var s = 0; s < list.length; s += perPage) {
      var pg = page(), k = pg.c; head(k, 'DETALLE DE LOTES');
      var y = 210; ord.forEach(function (st, i) { var bx = M + i * 270; k.fillStyle = '#f9fafb'; k.fillRect(bx, y - 40, 256, 84); k.fillStyle = COL[st]; k.fillRect(bx, y - 40, 8, 84); txt(k, PLAN_LBL[st] || st, bx + 24, y - 8, 18, { w: 700, col: '#6b7280' }); txt(k, cnt[st] + ' lote(s) · ' + fmtN(area[st], 2) + ' m²', bx + 24, y + 26, 20, { w: 800 }); });
      y = 320; var x = M; k.fillStyle = '#0f2a43'; k.fillRect(M, y - 32, PW - 2 * M, 46); cols.forEach(function (cl) { txt(k, cl[0], x + 12, y, 18, { w: 800, col: '#fff' }); x += cl[1]; });
      list.slice(s, s + perPage).forEach(function (l, i) {
        y += rowH; if (i % 2) { k.fillStyle = '#f9fafb'; k.fillRect(M, y - 32, PW - 2 * M, rowH); }
        var pct = l.pagado != null && l.total ? Math.min(100, Math.round(l.pagado / l.total * 100)) : null, vals = [l.codigo, fmtN(l.area, 2), money(l.precio, l.moneda), PLAN_LBL[l.estado] || l.estado, l.cliente || '—', pct == null ? '—' : money(l.pagado, l.moneda) + ' (' + pct + '%)'];
        x = M; vals.forEach(function (v, j) { if (j === 3) { k.fillStyle = COL[l.estado] || '#64748b'; k.beginPath(); k.arc(x + 18, y - 7, 7, 0, 7); k.fill(); txt(k, v, x + 32, y, 18, { w: 700 }); } else txt(k, String(v), x + 12, y, 18, { w: j === 0 ? 800 : 500, max: cols[j][1] - 18 }); x += cols[j][1]; });
        if (pct != null) { k.fillStyle = '#e5e7eb'; k.fillRect(M + PW - 2 * M - 214, y + 6, 200, 5); k.fillStyle = pct >= 100 ? '#16a34a' : '#f59e0b'; k.fillRect(M + PW - 2 * M - 214, y + 6, 2 * pct, 5); }
      });
      pages.push(pg);
    }
    pages.forEach(function (p, i) { foot(p.c, i + 1, pages.length); });
    var blob = pdfFromJpegs(pages.map(function (p) { return canvasJpeg(p.cv); })), name = 'Plano_' + String(r.proyecto).replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g, '_') + '_' + today() + '.pdf';
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    toast('PDF descargado: ' + name + '. Ábralo e imprímalo.', 'ok');
  } catch (e) { fail(e); } finally { if (btn) { btn.disabled = false; btn.textContent = old; } }
}
/* ===== Ticket de venta en PDF (A5): constancia de pagos aprobados para entregar al cliente ===== */
async function saleTicketPdf(idVenta) {
  toast('Generando ticket…');
  try {
    var r = await api('saleTicket', { id: idVenta }), v = r.venta, e = r.empresa, FF = getComputedStyle(document.body).fontFamily || 'sans-serif';
    var PW = 1166, PH = 1654, M = 64, cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; var c = cv.getContext('2d');
    function t(s, x, y, size, o) { o = o || {}; c.font = (o.w || 500) + ' ' + size + 'px ' + FF; c.fillStyle = o.col || '#111827'; c.textAlign = o.al || 'left'; s = String(s == null ? '' : s); if (o.max) while (c.measureText(s).width > o.max && s.length > 3) s = s.slice(0, -2) + '…'; c.fillText(s, x, y); }
    function line(y, col) { c.fillStyle = col || '#e5e7eb'; c.fillRect(M, y, PW - 2 * M, 2); }
    function dash(y) { c.strokeStyle = '#cbd5e1'; c.setLineDash([10, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(M, y); c.lineTo(PW - M, y); c.stroke(); c.setLineDash([]); }
    function kv(k, val, x, y, w) { t(k, x, y, 19, { w: 600, col: '#6b7280' }); t(val || '—', x, y + 30, 23, { w: 700, max: w }); }
    c.fillStyle = '#fff'; c.fillRect(0, 0, PW, PH);
    // encabezado
    c.fillStyle = '#0f2a43'; c.fillRect(0, 0, PW, 190);
    t(e.comercial || e.nombre, M, 70, 36, { w: 800, col: '#fff', max: PW - 2 * M - 330 });
    t([e.nombre !== e.comercial ? e.nombre : '', e.ruc ? 'RUC ' + e.ruc : ''].filter(Boolean).join(' · '), M, 110, 20, { col: '#cfe0ee', max: PW - 2 * M - 330 });
    t([e.direccion, e.telefono, e.correo].filter(Boolean).join(' · '), M, 145, 18, { col: '#cfe0ee', max: PW - 2 * M });
    t('TICKET DE VENTA', PW - M, 70, 26, { w: 800, col: '#f5a524', al: 'right' }); t(v.codigo, PW - M, 108, 24, { w: 700, col: '#fff', al: 'right' });
    // sello de estado
    var paid = v.estado === 'PAGADA', pct = v.total ? Math.min(100, Math.round(v.pagado / v.total * 100)) : 0, y = 250;
    c.fillStyle = paid ? '#dcfce7' : '#fef3c7'; c.beginPath(); c.roundRect ? c.roundRect(M, y - 40, PW - 2 * M, 96, 18) : c.rect(M, y - 40, PW - 2 * M, 96); c.fill();
    t(paid ? '✔ LOTE PAGADO AL 100%' : 'PAGO EN CUOTAS · ' + pct + '% PAGADO', M + 28, y + 4, 30, { w: 800, col: paid ? '#15803d' : '#b45309' });
    t(paid ? 'Venta cancelada en su totalidad' : 'Saldo pendiente: ' + money(v.saldo, v.moneda), M + 28, y + 40, 20, { w: 600, col: paid ? '#166534' : '#92400e' });
    t('Emitido: ' + new Date().toLocaleString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }), PW - M - 28, y + 4, 18, { w: 600, col: '#374151', al: 'right' });
    // cliente y lote
    y = 380; t('CLIENTE', M, y, 20, { w: 800, col: '#0f2a43' }); line(y + 14, '#0f2a43');
    var cw = (PW - 2 * M) / 2; kv('Nombre', r.cliente.nombre, M, y + 56, cw - 20); kv('DNI', r.cliente.dni, M + cw, y + 56, cw - 20); kv('Teléfono', r.cliente.telefono, M, y + 136, cw - 20); kv('Correo', r.cliente.correo, M + cw, y + 136, cw - 20);
    y = 620; t('LOTE', M, y, 20, { w: 800, col: '#0f2a43' }); line(y + 14, '#0f2a43');
    kv('Proyecto', r.lote.proyecto, M, y + 56, cw - 20); kv('Lote', (r.lote.manzana ? 'Mz ' + r.lote.manzana + ' · ' : '') + r.lote.codigo + ' · ' + fmtN(r.lote.area, 2) + ' m²', M + cw, y + 56, cw - 20);
    kv('Ubicación', r.lote.ubicacion, M, y + 136, PW - 2 * M);
    y = 860; t('VENTA', M, y, 20, { w: 800, col: '#0f2a43' }); line(y + 14, '#0f2a43');
    var c3 = (PW - 2 * M) / 3; kv('Fecha de venta', v.fecha, M, y + 56, c3 - 20); kv('Modalidad', v.modalidad === 'CUOTAS' ? 'En cuotas' + (v.cuotas ? ' (' + v.cuotas + ')' : '') : 'Al contado', M + c3, y + 56, c3 - 20); kv('Asesor', v.vendedor, M + 2 * c3, y + 56, c3 - 20);
    // pagos
    y = 1010; t('PAGOS APROBADOS', M, y, 20, { w: 800, col: '#0f2a43' }); line(y + 14, '#0f2a43'); y += 52;
    var ps = r.pagos.slice(-10);
    if (!ps.length) { t('Aún no hay pagos aprobados.', M, y, 20, { col: '#6b7280' }); y += 40; }
    if (r.pagos.length > 10) { t('(Se muestran los últimos 10 de ' + r.pagos.length + ' pagos)', M, y, 17, { col: '#6b7280' }); y += 34; }
    ps.forEach(function (pg, i) { if (i % 2) { c.fillStyle = '#f9fafb'; c.fillRect(M, y - 30, PW - 2 * M, 44); } t(pg.fecha, M + 12, y, 20, { w: 600 }); t([pg.banco, pg.operacion ? 'Op. ' + pg.operacion : ''].filter(Boolean).join(' · ') || pg.tipo || '', M + 200, y, 20, { col: '#374151', max: 560 }); t(money(pg.monto, pg.moneda), PW - M - 12, y, 20, { w: 700, al: 'right' }); y += 44; });
    // totales
    y = Math.max(y + 10, 1380); dash(y - 34);
    t('Precio total', M, y, 22, { w: 600, col: '#374151' }); t(money(v.total, v.moneda), PW - M, y, 22, { w: 700, al: 'right' });
    t('Total pagado', M, y + 44, 24, { w: 700, col: '#15803d' }); t(money(v.pagado, v.moneda), PW - M, y + 44, 24, { w: 800, col: '#15803d', al: 'right' });
    t('Saldo pendiente', M, y + 88, 24, { w: 700, col: paid ? '#374151' : '#b45309' }); t(money(v.saldo, v.moneda), PW - M, y + 88, 24, { w: 800, col: paid ? '#374151' : '#b45309', al: 'right' });
    c.fillStyle = '#e5e7eb'; c.fillRect(M, y + 112, PW - 2 * M, 12); c.fillStyle = paid ? '#16a34a' : '#f59e0b'; c.fillRect(M, y + 112, (PW - 2 * M) * pct / 100, 12);
    // pie
    line(PH - 96); t('Constancia interna de pagos aprobados. No reemplaza al comprobante de pago tributario ni al contrato de compraventa.', M, PH - 62, 16, { col: '#6b7280', max: PW - 2 * M });
    t('Emitido por ' + (r.por || '') + ' · ' + (e.comercial || e.nombre), M, PH - 34, 16, { col: '#6b7280', max: PW - 2 * M });
    var blob = pdfFromJpegs([canvasJpeg(cv)], 419.53, 595.28), name = 'Ticket_' + v.codigo + '_' + String(r.cliente.nombre || '').replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g, '_') + '.pdf';
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    toast('Ticket descargado: ' + name, 'ok');
  } catch (x) { fail(x); }
}
function planLotInfo(r, reload) {
  var A = isAdmin(), acts = [];
  if (r.ESTADO === 'DISPONIBLE') acts.push(['sep', 'Separar', 'btn-ok']);
  if (r.ESTADO === 'DISPONIBLE' || r.ESTADO === 'SEPARADO') acts.push(['sale', 'Vender', 'btn-primary']);
  var m = modal({ title: 'Lote ' + r.CODIGO_LOTE, body: '<div class="row" style="justify-content:space-between"><div class="muted small">' + esc(r.PROYECTO_NOMBRE) + '</div>' + badge(r.ESTADO) + '</div><table class="tbl" style="margin-top:8px"><tbody><tr><td>Precio</td><td class="right"><b>' + money(r.PRECIO, r.MONEDA) + '</b></td></tr><tr><td>Área</td><td class="right">' + fmtN(r.AREA_M2, 2) + ' m²</td></tr>' + (r.MANZANA ? '<tr><td>Manzana</td><td class="right">' + esc(r.MANZANA) + '</td></tr>' : '') + '<tr><td>Número</td><td class="right">' + esc(r.NUMERO) + '</td></tr><tr><td>Vendedor asignado</td><td class="right">' + esc(r.VENDEDOR_NOMBRE || '—') + '</td></tr></tbody></table>',
    foot: '<button class="btn" data-x>Cerrar</button>' + acts.map(function (a) { return '<button class="btn ' + a[2] + '" data-a="' + a[0] + '">' + a[1] + '</button>'; }).join('') });
  $('[data-x]', m.el).onclick = m.close;
  $$('[data-a]', m.el).forEach(function (b) { b.onclick = function () { m.close(); if (b.dataset.a === 'sep') sepForm(r); else saleForm(r); }; });
}

/* ---- editor del administrador: subir imagen del plano y dibujar el contorno de cada lote con clics */
async function pdfFirstPage(file, maxDim) {
  await loadPdfJs();
  var doc = await window.pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise, pg = await doc.getPage(1), v1 = pg.getViewport({ scale: 1 });
  var vp = pg.getViewport({ scale: Math.min(maxDim / Math.max(v1.width, v1.height), 8) }), c = document.createElement('canvas'), ctx = c.getContext('2d');
  c.width = Math.floor(vp.width); c.height = Math.floor(vp.height); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: ctx, viewport: vp }).promise;
  return await new Promise(function (r) { c.toBlob(r, 'image/jpeg', 0.9); });
}
async function planEditor(idp, onDone) {
  var d; try { d = await api('planGet', { idProyecto: idp }); } catch (e) { fail(e); return; }
  var pl = d.plano, polys = {}, st = { sel: '', draw: null, dirty: false, z: 1, q: '' }, lotsById = {};
  d.lotes.forEach(function (l) { lotsById[l.ID_LOTE] = l; if (l.poly) polys[l.ID_LOTE] = l.poly.map(function (q) { return q.slice(); }); });
  var m = modal({ title: 'Plano de lotes · ' + d.proyecto, size: 'xl', sticky: true,
    body: '<div class="plv-ed" data-noico><div class="plv-main"><div class="plv-bar"><button type="button" class="btn btn-sm btn-primary" id="pe_img"></button><input type="file" id="pe_f" accept="image/*,application/pdf" class="hide"><button type="button" class="btn btn-sm pe-auto" id="pe_auto" title="Dibuja todos los lotes de una vez con el archivo de contornos">⚡ Dibujar automático</button><input type="file" id="pe_af" accept=".txt,.csv,.tsv,text/plain,text/csv" class="hide"><span class="grow"></span><div class="plv-zm"><button type="button" class="btn btn-sm" data-z="-1">−</button><button type="button" class="btn btn-sm" data-z="0">Ajustar</button><button type="button" class="btn btn-sm" data-z="1">+</button></div></div><div id="pe_msg" class="plv-draw"></div><div class="plv-wrap pe" id="pe_w"></div></div>' +
      '<div class="plv-side"><div class="small" id="pe_prog"></div><input class="inp" id="pe_q" placeholder="Buscar lote…"><div id="pe_l" class="plv-list"></div></div></div>',
    foot: '<label class="chk" style="margin-right:auto"><input type="checkbox" id="pe_pub"> Mostrar en la página pública</label>' + (pl ? '<button class="btn btn-danger" id="pe_del">Eliminar plano</button>' : '') + '<button class="btn" id="pe_x">Cerrar</button><button class="btn btn-primary" id="pe_s">💾 Guardar plano</button>' });
  var E = m.el, wrap = $('#pe_w', E), msg = $('#pe_msg', E), list = $('#pe_l', E);
  $('#pe_pub', E).checked = pl ? pl.publico : true;
  $('#pe_pub', E).onchange = function () { st.dirty = true; };
  function svgEl() { return $('svg', wrap); }
  function toImg(e) { var s = svgEl(), pt = s.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var q = pt.matrixTransform(s.getScreenCTM().inverse()); return [Math.round(Math.min(Math.max(q.x, 0), pl.w) * 10) / 10, Math.round(Math.min(Math.max(q.y, 0), pl.h) * 10) / 10]; }
  function unit() { var s = svgEl(); return s ? pl.w / s.getBoundingClientRect().width : 1; } // unidades de imagen por píxel de pantalla
  function snap(p) { // se pega a una esquina cercana de otro lote, para que los lotes vecinos compartan esquinas
    var best = null, lim = 11 * unit(), bd = lim;
    Object.keys(polys).forEach(function (id) { if (st.draw && id === st.draw.id) return; polys[id].forEach(function (q) { var dd = Math.hypot(q[0] - p[0], q[1] - p[1]); if (dd < bd) { bd = dd; best = q; } }); });
    return best ? best.slice() : p;
  }
  function lotsView() { return d.lotes.map(function (l) { return { id: l.ID_LOTE, codigo: l.CODIGO_LOTE, estado: l.ESTADO, area: l.AREA_M2, poly: st.draw && st.draw.id === l.ID_LOTE ? null : polys[l.ID_LOTE] || null }; }); }
  function draw() {
    $('#pe_img', E).textContent = pl ? '🖼️ Cambiar imagen' : '⬆ Subir imagen del plano';
    if (!pl) { wrap.innerHTML = '<div class="center muted" style="padding:50px 20px">Suba la imagen del plano: foto, JPG, PNG, WEBP o PDF.<br>Luego elija cada lote de la lista y marque sus esquinas con clics.</div>'; renderMsg(); renderList(); return; }
    var u = Math.max(pl.w, pl.h) / 450, ex = '';
    if (st.draw && st.draw.pts.length) {
      var P = st.draw.pts;
      ex += '<polyline points="' + polyPts(P) + '" fill="rgba(108,92,231,.18)" stroke="#6c5ce7" stroke-width="' + (u * 1.6).toFixed(1) + '" stroke-dasharray="' + (u * 4).toFixed(1) + ' ' + (u * 2).toFixed(1) + '"/>';
      P.forEach(function (q, i) { ex += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (u * (i === 0 ? 4.2 : 2.8)).toFixed(1) + '" fill="' + (i === 0 ? '#fff' : '#6c5ce7') + '" stroke="#6c5ce7" stroke-width="' + (u * 1.4).toFixed(1) + '"/>'; });
    }
    var sl = wrap.scrollLeft, stp = wrap.scrollTop;
    wrap.innerHTML = planSvg(pl, lotsView(), { sel: st.draw ? '' : st.sel, extraSvg: ex });
    var s = svgEl(); s.style.width = Math.round(planFitW(wrap, pl, 0.64) * st.z) + 'px'; wrap.scrollLeft = sl; wrap.scrollTop = stp;
    wrap.classList.toggle('drawing', !!st.draw);
    renderMsg(); renderList();
  }
  function renderMsg() {
    if (!d.lotes.length) { msg.innerHTML = '<b>Este proyecto aún no tiene lotes registrados.</b> Primero cree los lotes en «Lotes → Nuevo lote», eligiendo el proyecto <b>' + esc(d.proyecto) + '</b>, y luego vuelva aquí para dibujarlos.' + (pl ? '' : ' Puede subir la imagen del plano desde ya.') + '<div class="row" style="margin-top:6px"><button type="button" class="btn btn-sm btn-primary" data-m="lotes">📐 Ir a crear los lotes</button></div>'; $('[data-m=lotes]', msg).onclick = function () { S.lotFilter = idp; closeEd().then(function () { if (!document.body.contains(E)) route('lotes'); }); }; return; }
    if (!pl) { msg.innerHTML = 'Paso 1: suba la imagen del plano.'; return; }
    if (st.draw) {
      var L = lotsById[st.draw.id], n = st.draw.pts.length;
      msg.innerHTML = 'Dibujando el lote <b>' + esc(L.CODIGO_LOTE) + '</b> · ' + n + ' punto(s). Haga clic en cada esquina, en orden. Para cerrar, clic en el primer punto o «Terminar». <div class="row" style="margin-top:6px"><button type="button" class="btn btn-sm" data-m="undo"' + (n ? '' : ' disabled') + '>↶ Deshacer punto</button><button type="button" class="btn btn-sm btn-primary" data-m="fin"' + (n >= 3 ? '' : ' disabled') + '>✓ Terminar</button><button type="button" class="btn btn-sm btn-ghost" data-m="cancel">Cancelar</button></div>';
    } else {
      var nx = d.lotes.filter(function (l) { return !polys[l.ID_LOTE]; })[0];
      msg.innerHTML = (Object.keys(polys).length < d.lotes.length ? '<b>¿Tiene el archivo de lotes con contornos?</b> Pulse <b>⚡ Dibujar automático</b> y elíjalo: se dibujan y guardan todos los lotes de una vez.<br>' : '') + 'O elija un lote de la lista y pulse <b>Dibujar</b>; luego haga clic en cada esquina del lote sobre el plano. Use <b>+</b> para acercar y ser más preciso. Las esquinas cercanas a otro lote se unen solas.' + (nx ? '<div class="row" style="margin-top:6px"><button type="button" class="btn btn-sm btn-primary" data-m="next">✏️ Dibujar siguiente: ' + esc(nx.CODIGO_LOTE) + '</button></div>' : '<div style="margin-top:6px"><b>✓ Todos los lotes están dibujados.</b> No olvide guardar.</div>');
    }
    $$('[data-m]', msg).forEach(function (b) { b.onclick = function () { var a = b.dataset.m; if (a === 'undo') undo(); else if (a === 'fin') finish(); else if (a === 'cancel') { st.draw = null; draw(); } else if (a === 'next') { var nx2 = d.lotes.filter(function (l) { return !polys[l.ID_LOTE]; })[0]; if (nx2) startDraw(nx2.ID_LOTE); } }; });
  }
  function renderList() {
    var q = st.q.toLowerCase(), done = d.lotes.filter(function (l) { return polys[l.ID_LOTE]; }).length;
    $('#pe_prog', E).innerHTML = '<b>' + done + ' de ' + d.lotes.length + '</b> lotes dibujados' + (st.dirty ? ' · <span style="color:#d97706">cambios sin guardar</span>' : '');
    list.innerHTML = d.lotes.filter(function (l) { return !q || String(l.CODIGO_LOTE).toLowerCase().indexOf(q) >= 0; }).map(function (l) {
      var has = !!polys[l.ID_LOTE], on = st.sel === l.ID_LOTE || (st.draw && st.draw.id === l.ID_LOTE);
      return '<div class="plv-li' + (on ? ' on' : '') + '" data-id="' + esc(l.ID_LOTE) + '"><i style="background:' + (PLAN_COL[l.ESTADO] || '#64748b') + '"></i><div class="grow"><b>' + esc(l.CODIGO_LOTE) + '</b><div class="small muted">' + esc(PLAN_LBL[l.ESTADO] || l.ESTADO) + ' · ' + (has ? '✓ dibujado' : 'sin dibujar') + '</div></div><button type="button" class="btn btn-sm' + (has ? '' : ' btn-primary') + '" data-dr' + (pl ? '' : ' disabled') + '>' + (has ? 'Redibujar' : 'Dibujar') + '</button>' + (has ? '<button type="button" class="btn btn-sm btn-ghost" data-rm title="Quitar contorno">✕</button>' : '') + '</div>';
    }).join('') || '<div class="muted small">Sin lotes. Registre primero los lotes del proyecto.</div>';
    $$('.plv-li', list).forEach(function (row) {
      var id = row.dataset.id;
      row.onclick = function (e) { if (e.target.closest('button')) return; if (st.draw) return; st.sel = id; draw(); };
      var dr = $('[data-dr]', row); if (dr) dr.onclick = function () { startDraw(id); };
      var rm = $('[data-rm]', row); if (rm) rm.onclick = function () { delete polys[id]; st.dirty = true; if (st.sel === id) st.sel = ''; draw(); };
    });
    var on = $('.plv-li.on', list); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  }
  function startDraw(id) { if (!pl) return; st.draw = { id: id, pts: [] }; st.sel = id; draw(); }
  function undo() { if (st.draw && st.draw.pts.length) { st.draw.pts.pop(); draw(); } }
  function finish() { if (!st.draw || st.draw.pts.length < 3) return; polys[st.draw.id] = st.draw.pts; st.sel = st.draw.id; st.draw = null; st.dirty = true; draw(); }
  wrap.addEventListener('click', function (e) {
    if (!pl || !svgEl()) return;
    if (st.draw) {
      var p = toImg(e), P = st.draw.pts;
      if (P.length >= 3 && Math.hypot(P[0][0] - p[0], P[0][1] - p[1]) < 12 * unit()) { finish(); return; }
      if (P.length >= 60) { toast('Máximo 60 puntos por lote', 'err'); return; }
      P.push(snap(p)); draw(); return;
    }
    var g = e.target.closest && e.target.closest('.lt'); if (g) { st.sel = g.dataset.lid; draw(); }
  });
  function key(e) {
    if (!document.body.contains(E)) { document.removeEventListener('keydown', key); return; }
    if (!st.draw || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ''))) return;
    if (e.key === 'Enter') { e.preventDefault(); finish(); } else if (e.key === 'Escape') { e.preventDefault(); st.draw = null; draw(); } else if (e.key === 'Backspace' || (e.key === 'z' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); undo(); }
  }
  document.addEventListener('keydown', key);
  $$('[data-z]', E).forEach(function (b) { b.onclick = function () { var dz = Number(b.dataset.z), s = svgEl(); if (!s) return; st.z = dz ? Math.min(Math.max(st.z * (dz > 0 ? 1.5 : 1 / 1.5), 1), 8) : 1; planZoom(wrap, s, pl, st.z, 0.64); }; });
  $('#pe_q', E).oninput = function () { st.q = this.value; renderList(); };
  $('#pe_img', E).onclick = function () { $('#pe_f', E).click(); };
  // Dibujo automático: lee el archivo de lotes (columna «Contorno», coordenadas relativas 0–1) y dibuja y guarda todos los lotes de una vez
  $('#pe_auto', E).onclick = function () { if (!pl) { toast('Primero suba la imagen del plano', 'err'); return; } if (!d.lotes.length) { toast('Primero registre los lotes del proyecto', 'err'); return; } $('#pe_af', E).click(); };
  $('#pe_af', E).onchange = function (e) {
    var f = e.target.files[0]; e.target.value = ''; if (!f) return;
    var rd = new FileReader();
    rd.onload = async function () {
      var rows = bulkParse(String(rd.result || '').replace(/^\uFEFF/, '')).filter(function (r) { return r.contorno && r.contorno.length >= 3; });
      if (!rows.length) { toast('El archivo no tiene contornos. Use el archivo de lotes con la columna «Contorno».', 'err'); return; }
      var byCode = {}; d.lotes.forEach(function (l) { byCode[String(l.CODIGO_LOTE).toUpperCase()] = l.ID_LOTE; });
      var ok = 0, miss = [];
      rows.forEach(function (r) {
        var id = byCode[('L' + r.numero).toUpperCase()] || byCode[String(r.numero).toUpperCase()];
        if (!id) { miss.push('L' + r.numero); return; }
        if (r.contorno.some(function (q) { return !(q[0] >= 0 && q[0] <= 1 && q[1] >= 0 && q[1] <= 1); })) { miss.push('L' + r.numero); return; }
        polys[id] = r.contorno.map(function (q) { return [Math.round(q[0] * pl.w * 10) / 10, Math.round(q[1] * pl.h * 10) / 10]; }); ok++;
      });
      if (!ok) { toast('Ningún lote del archivo coincide con los lotes de este proyecto (' + miss.join(', ') + ').', 'err'); return; }
      st.draw = null; st.sel = ''; st.dirty = true; draw();
      try { var r = await api('planSave', { idProyecto: idp, poligonos: polys, publico: $('#pe_pub', E).checked }); st.dirty = false; draw(); toast('⚡ ' + ok + ' lote(s) dibujados y guardados automáticamente' + (miss.length ? ' · no encontrados: ' + miss.join(', ') : ''), 'ok'); }
      catch (x) { fail(x); }
    };
    rd.readAsText(f, 'UTF-8');
  };
  $('#pe_f', E).onchange = async function (e) {
    var f = e.target.files[0]; e.target.value = ''; if (!f) return;
    var b = $('#pe_img', E); b.disabled = true; b.textContent = 'Procesando imagen…';
    try {
      var blob = f.type === 'application/pdf' ? await pdfFirstPage(f, 3600) : await imgToBlob(f, 4000, 0.9);
      var u = URL.createObjectURL(blob), im; try { im = await loadImg(u); } finally { URL.revokeObjectURL(u); }
      b.textContent = 'Subiendo imagen…';
      var r = await api('planImageUpload', { idProyecto: idp, mime: 'image/jpeg', ancho: im.naturalWidth || im.width, alto: im.naturalHeight || im.height, base64: await fileToB64(blob) });
      if (pl && (pl.w !== r.plano.w || pl.h !== r.plano.h)) { var sx = r.plano.w / pl.w, sy = r.plano.h / pl.h; Object.keys(polys).forEach(function (k) { polys[k] = polys[k].map(function (q) { return [Math.round(q[0] * sx * 10) / 10, Math.round(q[1] * sy * 10) / 10]; }); }); }
      pl = r.plano; st.draw = null; st.z = 1; toast('Imagen del plano guardada', 'ok'); draw();
    } catch (x) { fail(x); } finally { b.disabled = false; draw(); }
  };
  async function closeEd() {
    if (st.dirty && !await ask({ title: 'Cambios sin guardar', msg: 'Hay cambios en el plano que no se guardaron. ¿Cerrar de todos modos?', danger: true, ok: 'Cerrar sin guardar' })) return;
    document.removeEventListener('keydown', key); m.close(); if (onDone) onDone();
  }
  $('.x', E).onclick = closeEd; $('#pe_x', E).onclick = closeEd;
  $('#pe_s', E).onclick = async function () {
    if (!pl) { toast('Primero suba la imagen del plano', 'err'); return; }
    if (st.draw) { toast('Termine o cancele el lote que está dibujando', 'err'); return; }
    var b = this; b.disabled = true;
    try { var r = await api('planSave', { idProyecto: idp, poligonos: polys, publico: $('#pe_pub', E).checked }); st.dirty = false; toast('Plano guardado: ' + r.lotes + ' lote(s) dibujados', 'ok'); draw(); } catch (x) { fail(x); } finally { b.disabled = false; }
  };
  var del = $('#pe_del', E); if (del) del.onclick = async function () {
    if (!await ask({ title: 'Eliminar plano', html: '¿Eliminar el plano de <b>' + esc(d.proyecto) + '</b>? Se borran la imagen y los contornos dibujados. Los lotes no se modifican.', danger: true, ok: 'Eliminar plano' })) return;
    try { await api('planDelete', { idProyecto: idp }); st.dirty = false; toast('Plano eliminado', 'ok'); closeEd(); } catch (x) { fail(x); }
  };
  icoScan(E.querySelector('.md-f')); draw();
}

/* ====================================================================== calendario de disponibilidad
   Vista mensual tipo Google Calendar. Público: solo ve si cada fecha está libre o reservada.
   Administrador: crea, edita, duplica y elimina eventos. Vendedor: consulta (solo lectura). */
var CAL_MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
var CAL_DOW = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
var CAL_TIPO = { RESERVA: 'Reservado', BLOQUEO: 'No disponible' };
var CAL_ST = { free: 'Libre', part: 'Parcialmente reservado', pend: 'Por confirmar', res: 'Reservado', blk: 'No disponible', past: 'Fecha pasada', full: 'Completo', late: 'Sin horarios hoy', closed: 'Sin atención' };
var CAL_COL = { free: 'var(--cal-free)', part: 'var(--cal-part)', pend: 'var(--cal-pend)', res: 'var(--cal-res)', blk: 'var(--cal-blk)', past: 'var(--muted)', full: 'var(--cal-res)', late: 'var(--muted)', closed: 'var(--muted)' };
var CAL_COLORS = [{ v: '', l: 'Automático (según el estado)' }, { v: '#6c5ce7', l: 'Violeta' }, { v: '#2563eb', l: 'Azul' }, { v: '#0d9488', l: 'Turquesa' }, { v: '#16a34a', l: 'Verde' }, { v: '#f59e0b', l: 'Ámbar' }, { v: '#ea580c', l: 'Naranja' }, { v: '#dc2626', l: 'Rojo' }, { v: '#db2777', l: 'Rosa' }, { v: '#475569', l: 'Gris' }];
function dIso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function dParse(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function dAdd(s, n) { var d = dParse(s); d.setDate(d.getDate() + n); return dIso(d); }
function dLong(s) { var t = dParse(s).toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); }
function dShort(s) { return dParse(s).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' }); }
function calDay(evs, d) {
  var on = evs.filter(function (e) { return e.inicio <= d && d <= e.fin; }), full = on.filter(function (e) { return e.todo; });
  function has(f) { return full.some(f); }
  var st = has(function (e) { return e.estado !== 'PENDIENTE' && e.tipo === 'RESERVA'; }) ? 'res' : has(function (e) { return e.estado !== 'PENDIENTE'; }) ? 'blk' : full.length ? 'pend' : (on.length ? 'part' : 'free');
  return { evs: on, st: st };
}
function calPend(e) { return e.estado === 'PENDIENTE'; }
function calEvCol(e) { return calPend(e) ? CAL_COL.pend : e.color || (e.tipo === 'BLOQUEO' ? CAL_COL.blk : e.todo ? CAL_COL.res : CAL_COL.part); }
function calLbl(e) { return e.titulo || (calPend(e) ? 'Por confirmar' : CAL_TIPO[e.tipo]); }
function calWhen(e) { return (e.inicio !== e.fin ? dShort(e.inicio) + ' → ' + dShort(e.fin) + ' · ' : '') + (e.todo ? 'Todo el día' : e.hi + ' – ' + e.hf); }
function calBadge(st) { return '<span class="cal-bd" style="background:' + CAL_COL[st] + '">' + CAL_ST[st] + '</span>'; }
/* o: { mode: 'pub'|'panel', load(desde, hasta) → Promise<eventos>, onDay(fecha, info), projects() → [{id,nombre}], tools: html } */
function calView(host, o) {
  var t0 = today(), st = { y: +t0.slice(0, 4), m: +t0.slice(5, 7) - 1, v: 'mes', proj: '', evs: [], seq: 0 }, pub = o.mode === 'pub';
  var lg = (pub ? ['free', 'part', 'pend', 'res', 'blk'] : ['res', 'part', 'pend', 'blk']).map(function (k) { return '<span><i style="background:' + CAL_COL[k] + '"></i>' + CAL_ST[k] + '</span>'; }).join('');
  host.innerHTML = '<div class="cal" data-noico><div class="cal-h"><div class="cal-nv"><button type="button" class="btn btn-sm" data-cn="-1" aria-label="Mes anterior">‹</button><button type="button" class="btn btn-sm" data-cn="0">Hoy</button><button type="button" class="btn btn-sm" data-cn="1" aria-label="Mes siguiente">›</button></div><b class="cal-t"></b><span class="grow"></span>' +
    '<select class="inp cal-p hide" aria-label="Proyecto"></select><div class="cal-vw"><button type="button" data-cv="mes" class="on">Mes</button><button type="button" data-cv="lista">Lista</button></div>' + (o.tools || '') + '</div>' +
    '<div class="cal-lg">' + lg + (pub ? (S.cfg && S.cfg.cal && S.cfg.cal.sol === false ? '' : '<span class="small">· Toque una fecha libre para elegirla</span>') : '<span class="small">· Toque un día para ver ' + (isAdmin() ? 'y gestionar ' : '') + 'sus eventos</span>') + '</div><div class="cal-b"></div></div>';
  var body = $('.cal-b', host), sel = $('.cal-p', host);
  function range() {
    var first = new Date(st.y, st.m, 1), off = (first.getDay() + 6) % 7, dim = new Date(st.y, st.m + 1, 0).getDate(), rows = Math.ceil((off + dim) / 7), a = dAdd(dIso(first), -off);
    return { a: a, b: dAdd(a, rows * 7 - 1), n: rows * 7, first: dIso(first), last: dIso(new Date(st.y, st.m, dim)) };
  }
  function vis() { return st.evs.filter(function (e) { return !st.proj || !e.idProyecto || e.idProyecto === st.proj; }); }
  function refreshProj() {
    var ps = o.projects ? o.projects() : [];
    if (st.proj && !ps.some(function (p) { return p.id === st.proj; })) st.proj = '';
    sel.innerHTML = '<option value="">Todos los proyectos</option>' + ps.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === st.proj ? ' selected' : '') + '>' + esc(p.nombre) + '</option>'; }).join('');
    sel.classList.toggle('hide', ps.length < 2);
  }
  async function load() {
    var R = range(), seq = ++st.seq;
    $('.cal-t', host).textContent = CAL_MES[st.m] + ' ' + st.y;
    body.innerHTML = '<div class="sk" style="height:260px"></div>';
    try { var evs = await o.load(R.a, R.b); if (seq !== st.seq) return; st.evs = evs || []; draw(); }
    catch (e) { if (seq === st.seq) body.innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }
  }
  function draw() {
    var R = range(), V = vis(), h = '';
    if (st.v === 'mes') {
      h = '<div class="cal-g">' + CAL_DOW.map(function (d) { return '<div class="cal-w">' + d + '</div>'; }).join('');
      for (var i = 0; i < R.n; i++) {
        var d = dAdd(R.a, i), info = calDay(V, d), out = d < R.first || d > R.last, past = d < t0, inner = '<span class="cal-n">' + (+d.slice(8)) + '</span>';
        if (pub) { if (!past) inner += '<span class="cal-s">' + CAL_ST[info.st] + '</span>'; }
        else {
          if (info.st !== 'free') inner += '<i class="cal-dot" style="background:' + CAL_COL[info.st] + '"></i>';
          info.evs.slice(0, 3).forEach(function (e) { inner += '<span class="cal-ev" style="--c:' + calEvCol(e) + '">' + (e.todo ? '' : e.hi + ' ') + esc(e.titulo) + '</span>'; });
          if (info.evs.length > 3) inner += '<span class="cal-more">+' + (info.evs.length - 3) + ' más</span>';
        }
        h += '<button type="button" class="cal-d st-' + info.st + (calCfgC().dias.indexOf(dParse(d).getDay()) < 0 ? ' closed' : '') + (out ? ' out' : '') + (past ? ' past' : '') + (d === t0 ? ' tod' : '') + '" data-d="' + d + '" title="' + esc(dLong(d) + (past && pub ? '' : ' · ' + CAL_ST[info.st])) + '">' + inner + '</button>';
      }
      h += '</div>';
    } else {
      var items = [];
      for (var d2 = R.first; d2 <= R.last; d2 = dAdd(d2, 1)) {
        var inf = calDay(V, d2); if (!inf.evs.length || (pub && d2 < t0)) continue;
        items.push('<button type="button" class="cal-li' + (d2 < t0 ? ' past' : '') + '" data-d="' + d2 + '"><div class="cal-ld"><b>' + (+d2.slice(8)) + '</b><small>' + CAL_DOW[(dParse(d2).getDay() + 6) % 7] + '</small></div><div class="grow">' +
          inf.evs.map(function (e) { return '<div class="cal-le"><i style="background:' + calEvCol(e) + '"></i><span class="muted">' + (e.todo ? 'Todo el día' : e.hi + ' – ' + e.hf) + '</span><b>' + esc(calLbl(e)) + '</b>' + (e.proyecto ? '<span class="muted">· ' + esc(e.proyecto) + '</span>' : '') + '</div>'; }).join('') + '</div>' + calBadge(inf.st) + '</button>');
      }
      h = items.length ? '<div class="cal-list">' + items.join('') + '</div>' : '<div class="lv-empty"><span class="lv-ei">' + ico('calendar') + '</span><b>Sin reservas en ' + CAL_MES[st.m].toLowerCase() + '</b><span>' + (pub ? 'Todas las fechas de este mes están libres.' : 'No hay eventos registrados en este mes.') + '</span></div>';
    }
    body.innerHTML = h;
    $$('[data-d]', body).forEach(function (b) { b.onclick = function () { o.onDay(b.dataset.d, calDay(vis(), b.dataset.d)); }; });
  }
  $$('[data-cn]', host).forEach(function (b) { b.onclick = function () { var n = Number(b.dataset.cn); if (!n) { st.y = +t0.slice(0, 4); st.m = +t0.slice(5, 7) - 1; } else { st.m += n; if (st.m < 0) { st.m = 11; st.y--; } if (st.m > 11) { st.m = 0; st.y++; } } load(); }; });
  $$('[data-cv]', host).forEach(function (b) { b.onclick = function () { st.v = b.dataset.cv; $$('[data-cv]', host).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }; });
  sel.onchange = function () { st.proj = sel.value; draw(); };
  refreshProj(); load();
  return { reload: load, refreshProj: refreshProj, st: st };
}
/* ---- página pública */
function drawPubCal() {
  var box = $('#pcal'), c = (S.cfg && S.cfg.cal) || {}; if (!box) return;
  var on = c.on !== false; pubNavShow('pcal', on);
  if (!on) { box.innerHTML = ''; PUB.cal = null; return; }
  box.innerHTML = '<div class="sec-h"><div><span class="eyebrow dark">📅 Paso 3 · Agenda tu visita</span><h2>' + esc(c.titulo || 'Agenda tu visita') + '</h2>' + (c.texto ? '<p class="muted">' + esc(c.texto) + '</p>' : '') + '</div></div><div id="pcalv"></div>';
  PUB.cal = pubBooking($('#pcalv'));
}
/* ---- página pública: agenda de visitas (elige día → horario → datos) */
function calCfgC() {
  var c = (S.cfg && S.cfg.cal) || {}, h0 = /^\d{2}:\d{2}$/.test(c.hi || '') ? c.hi : '09:00', h1 = /^\d{2}:\d{2}$/.test(c.hf || '') ? c.hf : '18:00';
  if (h1 <= h0) { h0 = '09:00'; h1 = '18:00'; }
  return { hi: h0, hf: h1, dur: Number(c.dur) >= 15 ? Number(c.dur) : 60, dias: Array.isArray(c.dias) && c.dias.length ? c.dias : [0, 1, 2, 3, 4, 5, 6], sol: c.sol !== false, on: c.on !== false };
}
function tMin(t) { var p = String(t).split(':'); return +p[0] * 60 + +p[1]; }
function minT(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
function nowHM() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
function calSlotsBase() { var c = calCfgC(), out = [], a = tMin(c.hi), b = tMin(c.hf); for (var m = a; m + c.dur <= b; m += c.dur) out.push([minT(m), minT(m + c.dur)]); return out; }
/* Disponibilidad real de un día para el visitante: horarios libres y ocupados según las reservas */
function calAvail(evs, d, proj) {
  var c = calCfgC(), t0 = today(), on = evs.filter(function (e) { return e.inicio <= d && d <= e.fin && (!proj || !e.idProyecto || e.idProyecto === proj); });
  var full = on.filter(function (e) { return e.todo; }), now = nowHM();
  var slots = calSlotsBase().map(function (s) {
    var why = full.length || on.some(function (e) { return !e.todo && s[0] < e.hf && e.hi < s[1]; }) ? 'busy' : (d === t0 && s[0] <= now ? 'past' : '');
    return { hi: s[0], hf: s[1], free: !why, why: why };
  });
  var nFree = slots.filter(function (s) { return s.free; }).length, st;
  if (d < t0) st = 'past';
  else if (c.dias.indexOf(dParse(d).getDay()) < 0) st = 'closed';
  else if (full.length) st = full.some(function (e) { return !calPend(e) && e.tipo === 'RESERVA'; }) ? 'res' : full.some(function (e) { return !calPend(e); }) ? 'blk' : 'pend';
  else if (!nFree) st = on.length ? (on.every(calPend) ? 'pend' : 'full') : 'late';
  else st = on.length ? 'part' : 'free';
  return { evs: on, slots: slots, nFree: nFree, st: st, ok: st === 'free' || st === 'part' };
}
function pubBooking(host) {
  var t0 = today(), st = { y: +t0.slice(0, 4), m: +t0.slice(5, 7) - 1, evs: [], seq: 0, sel: '', slot: null, step: 'slots', proj: '', loaded: false, done: null, err: '', mode: 'visit' };
  var LG = [['free', 'Disponible'], ['part', 'Pocos horarios'], ['pend', 'Por confirmar'], ['res', 'Reservado'], ['closed', 'Sin atención']];
  host.innerHTML = '<div class="bkw" data-noico><div class="bkw-cal"><div class="bkw-h"><b class="bkw-t"></b><button type="button" class="bkw-hoy" data-bn="0">Hoy</button><button type="button" class="bkw-nav" data-bn="-1" aria-label="Mes anterior">' + ico('arrow-left') + '</button><button type="button" class="bkw-nav" data-bn="1" aria-label="Mes siguiente">' + ico('arrow-right') + '</button></div>' +
    '<div class="bkw-g" role="grid"></div><div class="bkw-lg">' + LG.map(function (x) { return '<span><i class="dt-' + x[0] + '"></i>' + x[1] + '</span>'; }).join('') + '</div></div><div class="bkw-side" aria-live="polite"></div></div>';
  var grid = $('.bkw-g', host), side = $('.bkw-side', host);
  function projs() { return (PUB.proyectos || []).map(function (p) { return { id: p.id, nombre: p.nombre }; }); }
  function minYM() { return +t0.slice(0, 4) * 12 + (+t0.slice(5, 7) - 1); }
  function curYM() { return st.y * 12 + st.m; }
  function monthDays() { var n = new Date(st.y, st.m + 1, 0).getDate(), out = []; for (var i = 1; i <= n; i++) out.push(dIso(new Date(st.y, st.m, i))); return out; }
  function av(d) { return calAvail(st.evs, d, st.proj); }
  async function load(keepSel) {
    var ds = monthDays(), seq = ++st.seq; st.loaded = false;
    $('.bkw-t', host).textContent = CAL_MES[st.m] + ' ' + st.y;
    $('[data-bn="-1"]', host).disabled = curYM() <= minYM(); $('[data-bn="1"]', host).disabled = curYM() >= minYM() + 11;
    drawGrid(); renderSide();
    try { var r = await api('publicCalendar', { desde: ds[0], hasta: ds[ds.length - 1] }, true); if (seq !== st.seq) return; st.evs = r.eventos || []; st.loaded = true; st.err = ''; }
    catch (e) { if (seq !== st.seq) return; st.loaded = true; st.evs = []; st.err = e.message; }
    if (!keepSel || st.sel.slice(0, 7) !== ds[0].slice(0, 7) || !av(st.sel).ok) { if (!st.done) { st.sel = (ds.filter(function (d) { return av(d).ok; })[0]) || ''; st.slot = null; st.step = 'slots'; } }
    drawGrid(); renderSide();
  }
  function drawGrid() {
    var first = new Date(st.y, st.m, 1), off = (first.getDay() + 6) % 7, h = CAL_DOW.map(function (w) { return '<span class="bkw-w">' + w + '</span>'; }).join('');
    for (var i = 0; i < off; i++) h += '<span></span>';
    monthDays().forEach(function (d) {
      var a = st.loaded ? av(d) : { st: d < t0 ? 'past' : 'load', nFree: 0, ok: false }, dis = a.st === 'past' || a.st === 'closed' || a.st === 'load';
      var tip = dLong(d) + ' · ' + (a.st === 'load' ? 'Cargando…' : CAL_ST[a.st] + (a.ok ? ' (' + a.nFree + ' horario' + (a.nFree === 1 ? '' : 's') + ' libre' + (a.nFree === 1 ? '' : 's') + ')' : ''));
      h += '<button type="button" class="bkw-d s-' + a.st + (d === t0 ? ' tod' : '') + (d === st.sel ? ' sel' : '') + '" data-d="' + d + '"' + (dis ? ' disabled' : '') + ' title="' + esc(tip) + '" aria-label="' + esc(tip) + '"><span>' + (+d.slice(8)) + '</span><i></i></button>';
    });
    grid.innerHTML = h;
    $$('[data-d]', grid).forEach(function (b) { b.onclick = function () { st.sel = b.dataset.d; st.slot = null; st.step = 'slots'; st.done = null; st.mode = 'visit'; drawGrid(); renderSide(); if (window.innerWidth < 900) side.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }
  function nextAvail() {
    var ds = monthDays().filter(function (d) { return d > st.sel && av(d).ok; });
    if (ds.length) { st.sel = ds[0]; st.slot = null; st.step = 'slots'; drawGrid(); renderSide(); return; }
    if (curYM() < minYM() + 11) { st.m++; if (st.m > 11) { st.m = 0; st.y++; } st.sel = ''; load(false); }
  }
  function renderSide() {
    var c = calCfgC(), ps = projs(), h = '';
    if (st.done && st.done.info) {
      side.innerHTML = '<div class="bkw-done"><span class="ic">' + ico('check') + '</span><h3>¡Gracias, ' + esc(st.done.nombre) + '!</h3><p>Recibimos tu solicitud de información' + (st.done.proy ? ' sobre <b>' + esc(st.done.proy) + '</b>' : '') + '.</p><div class="bkw-note">' + ico('phone') + '<span>Un asesor te contactará al <b>' + esc(st.done.tel) + '</b>. Si quieres, también puedes elegir el día de tu visita.</span></div><button type="button" class="btn btn-lg" data-again>' + ico('calendar') + ' Agendar una visita</button></div>';
      $('[data-again]', side).onclick = function () { st.done = null; st.mode = 'visit'; renderSide(); };
      return;
    }
    if (st.done) {
      var D = st.done;
      side.innerHTML = '<div class="bkw-done"><span class="ic">' + ico('check') + '</span><h3>¡Listo, ' + esc(D.nombre) + '!</h3><p>Separamos tu visita para el<br><b>' + esc(dLong(D.fecha)) + '</b><br>de <b>' + esc(D.hi) + '</b> a <b>' + esc(D.hf) + '</b>' + (D.proy ? '<br>' + esc(D.proy) : '') + '</p><div class="bkw-note">' + ico('clock') + '<span>Tu horario ya aparece como <b>«Por confirmar»</b> en el calendario. Un asesor te llamará al <b>' + esc(D.tel) + '</b> para confirmarlo.</span></div>' + (PUB.lastProof ? '<button type="button" class="btn btn-lg btn-primary vp-btn" data-act="vproof">' + ico('file-check') + ' Ver mi constancia</button>' : '') + '<button type="button" class="btn btn-lg" data-again>Elegir otra fecha</button></div>';
      $('[data-again]', side).onclick = function () { st.done = null; st.sel = (monthDays().filter(function (d) { return av(d).ok; })[0]) || ''; drawGrid(); renderSide(); };
      return;
    }
    h += '<div class="bkw-tabs" role="tablist"><button type="button" role="tab" data-md="visit"' + (st.mode === 'visit' ? ' class="on" aria-selected="true"' : '') + '>' + ico('calendar') + ' Agendar visita</button><button type="button" role="tab" data-md="info"' + (st.mode === 'info' ? ' class="on" aria-selected="true"' : '') + '>' + ico('chat') + ' Solo quiero información</button></div>';
    if (st.mode === 'info') {
      h += '<form class="bkw-form" novalidate><p class="small muted" style="margin:0">Déjanos tus datos y un asesor te contactará para resolver tus dudas. No necesitas elegir fecha.</p>' +
        '<label class="f"><span class="lt">Nombre completo <span class="rq">*</span></span><input name="nombre" maxlength="100" autocomplete="name" required></label>' +
        '<div class="bkw-two"><label class="f"><span class="lt">Teléfono / celular <span class="rq">*</span></span><input name="telefono" type="tel" maxlength="20" inputmode="tel" autocomplete="tel" required></label><label class="f"><span class="lt">Correo</span><input name="correo" type="email" maxlength="100" autocomplete="email" placeholder="Para enviarte tu constancia"></label></div>' +
        (ps.length ? '<label class="f"><span class="lt">Proyecto de interés</span><select name="idProyecto"><option value="">Cualquiera</option>' + ps.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === st.proj ? ' selected' : '') + '>' + esc(p.nombre) + '</option>'; }).join('') + '</select></label>' : '') +
        '<label class="f"><span class="lt">¿Qué te gustaría saber? (opcional)</span><textarea name="mensaje" maxlength="400" rows="2" placeholder="Ej.: precios, formas de pago, financiamiento"></textarea></label>' +
        '<label class="chk lg-chk"><input type="checkbox" name="ok"> <span>He leído y acepto el <a href="#" data-act="legal" data-doc="datos">Tratamiento de mis datos personales</a>.</span></label><label class="chk lg-chk"><input type="checkbox" name="okcom"> <span>He leído y acepto la <a href="#" data-act="legal" data-doc="com">Política para envío de comunicaciones comerciales</a> (opcional).</span></label><div class="err" role="alert"></div>' +
        '<button class="btn btn-primary btn-lg" type="submit">' + ico('chat') + ' Solicitar información</button></form>';
      side.innerHTML = h; bindTabs();
      var fi = $('.bkw-form', side);
      fi.onsubmit = async function (e) {
        e.preventDefault(); var er = $('.err', fi); er.textContent = '';
        var nombre = fi.nombre.value.trim(), tel = fi.telefono.value.trim(), pid = fi.idProyecto ? fi.idProyecto.value : '';
        if (!nombre) { er.textContent = 'Ingresa tu nombre'; fi.nombre.focus(); return; }
        if (tel.replace(/\D/g, '').length < 7) { er.textContent = 'Ingresa un teléfono válido'; fi.telefono.focus(); return; }
        if (!fi.ok.checked) { er.textContent = 'Acepta el Tratamiento de tus datos personales para continuar'; return; }
        var b = $('button[type=submit]', fi); b.disabled = true; b.textContent = 'Enviando…';
        try {
          await apiRaw('publicInquiry', { nombre: nombre, telefono: tel, correo: fi.correo.value.trim(), idProyecto: pid, mensaje: fi.mensaje.value.trim() || 'Solicitud de información desde la página' });
          st.done = { info: true, nombre: nombre.split(' ')[0], tel: tel, proy: pid ? (ps.filter(function (p) { return p.id === pid; })[0] || {}).nombre : '' };
          toast('¡Solicitud enviada! Te contactaremos pronto.', 'ok'); renderSide();
        } catch (x) { er.textContent = x.message || 'No se pudo enviar. Intenta de nuevo.'; b.disabled = false; b.innerHTML = ico('chat') + ' Solicitar información'; }
      };
      return;
    }
    if (ps.length > 1) h += '<label class="f bkw-pf"><span class="lt">Proyecto que deseas visitar</span><select class="bkw-p"><option value="">Cualquiera</option>' + ps.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === st.proj ? ' selected' : '') + '>' + esc(p.nombre) + '</option>'; }).join('') + '</select></label>';
    if (!st.loaded) { side.innerHTML = h + '<div class="sk" style="height:22px;width:60%"></div><div class="sk" style="height:120px"></div>'; bindP(); return; }
    if (st.err) { side.innerHTML = h + '<div class="bkw-empty">' + esc(st.err) + '</div>'; bindP(); return; }
    if (!st.sel) {
      side.innerHTML = h + '<div class="bkw-empty"><span class="ic">' + ico('calendar') + '</span><b>No quedan fechas disponibles en ' + CAL_MES[st.m].toLowerCase() + '</b><span>Revisa el mes siguiente.</span>' + (curYM() < minYM() + 11 ? '<button type="button" class="btn btn-primary" data-nx>Ver ' + CAL_MES[(st.m + 1) % 12].toLowerCase() + ' →</button>' : '') + '</div>';
      bindP(); var nx = $('[data-nx]', side); if (nx) nx.onclick = function () { st.m++; if (st.m > 11) { st.m = 0; st.y++; } load(false); };
      return;
    }
    var a = av(st.sel);
    h += '<div class="bkw-dh"><span class="bkw-k">Fecha elegida</span><div class="bkw-date">' + esc(dLong(st.sel)) + '</div></div>';
    if (st.step === 'form' && st.slot) {
      var pn = st.proj ? (ps.filter(function (p) { return p.id === st.proj; })[0] || {}).nombre : '';
      h += '<div class="bkw-sum">' + ico('clock') + '<div class="grow"><b>' + esc(st.slot.hi) + ' – ' + esc(st.slot.hf) + '</b><span>' + c.dur + ' minutos' + (pn ? ' · ' + esc(pn) : '') + '</span></div><button type="button" class="bkw-chg">Cambiar</button></div>' +
        '<form class="bkw-form" novalidate><label class="f"><span class="lt">Nombre completo <span class="rq">*</span></span><input name="nombre" maxlength="100" autocomplete="name" required></label>' +
        '<div class="bkw-two"><label class="f"><span class="lt">Teléfono / celular <span class="rq">*</span></span><input name="telefono" type="tel" maxlength="20" inputmode="tel" autocomplete="tel" required></label><label class="f"><span class="lt">Correo</span><input name="correo" type="email" maxlength="100" autocomplete="email" placeholder="Para enviarte tu constancia"></label></div>' +
        aseSelect() + '<label class="f"><span class="lt">Mensaje (opcional)</span><textarea name="mensaje" maxlength="400" rows="2" placeholder="Ej.: iré con mi familia"></textarea></label>' +
        '<label class="chk lg-chk"><input type="checkbox" name="ok"> <span>He leído y acepto el <a href="#" data-act="legal" data-doc="datos">Tratamiento de mis datos personales</a>.</span></label><label class="chk lg-chk"><input type="checkbox" name="okcom"> <span>He leído y acepto la <a href="#" data-act="legal" data-doc="com">Política para envío de comunicaciones comerciales</a> (opcional).</span></label><div class="err" role="alert"></div>' +
        '<button class="btn btn-primary btn-lg" type="submit">' + ico('check') + ' Separar mi visita</button></form>';
      side.innerHTML = h; bindP();
      $('.bkw-chg', side).onclick = function () { st.step = 'slots'; renderSide(); };
      var f = $('.bkw-form', side); setTimeout(function () { try { f.nombre.focus({ preventScroll: true }); } catch (e) {} }, 50);
      f.onsubmit = async function (e) {
        e.preventDefault(); var er = $('.err', f); er.textContent = '';
        var nombre = f.nombre.value.trim(), tel = f.telefono.value.trim();
        if (!nombre) { er.textContent = 'Ingresa tu nombre'; f.nombre.focus(); return; }
        if (tel.replace(/\D/g, '').length < 7) { er.textContent = 'Ingresa un teléfono válido'; f.telefono.focus(); return; }
        if (!f.ok.checked) { er.textContent = 'Acepta el Tratamiento de tus datos personales para continuar'; return; }
        var b = $('button[type=submit]', f); b.disabled = true; b.textContent = 'Separando…';
        try {
          var cmail = f.correo.value.trim(), rr = await api('publicCalendarSubmit', { fecha: st.sel, todoElDia: 'NO', horaInicio: st.slot.hi, horaFin: st.slot.hf, nombre: nombre, telefono: tel, correo: cmail, idProyecto: st.proj, idVendedor: f.idVendedor ? f.idVendedor.value : '', mensaje: f.mensaje.value.trim(), sid: S.sid });
          st.done = { nombre: nombre.split(' ')[0], fecha: st.sel, hi: st.slot.hi, hf: st.slot.hf, tel: tel, proy: pn }; st.slot = null; st.step = 'slots';
          toast('¡Visita separada! Te llamaremos para confirmarla.', 'ok'); load(true); refreshLeadDates(); visitProof(rr, { nombre: nombre, tel: tel, correo: cmail });
        } catch (x) { er.textContent = x.message || 'No se pudo enviar. Intenta de nuevo.'; b.disabled = false; b.innerHTML = ico('check') + ' Separar mi visita'; load(true); }
      };
      return;
    }
    if (a.ok) {
      h += '<div class="bkw-k">' + (c.sol ? 'Elige un horario' : 'Horarios disponibles') + ' <span class="bkw-n">' + a.nFree + ' libre' + (a.nFree === 1 ? '' : 's') + '</span></div><div class="bkw-slots">' +
        a.slots.map(function (s, i) { var on = st.slot && st.slot.hi === s.hi; return '<button type="button" class="bkw-slot' + (on ? ' on' : '') + (s.free ? '' : ' x') + '" data-sl="' + i + '"' + (s.free && c.sol ? '' : ' disabled') + ' title="' + (s.free ? 'Disponible: ' + s.hi + ' a ' + s.hf : s.why === 'past' ? 'Esta hora ya pasó' : 'Horario ocupado') + '">' + s.hi + '</button>'; }).join('') + '</div>' +
        '<div class="bkw-hint">' + ico('clock') + ' Visitas de ' + c.dur + ' minutos · Atención de ' + c.hi + ' a ' + c.hf + '</div>' +
        (c.sol ? '<button type="button" class="btn btn-primary btn-lg bkw-go"' + (st.slot ? '' : ' disabled') + '>' + (st.slot ? 'Continuar con ' + st.slot.hi + ' →' : 'Elige un horario para continuar') + '</button>' : '<div class="bkw-note">' + ico('phone') + '<span>Para separar una visita, comunícate con un asesor.</span></div>');
    } else {
      var msg = { res: 'Este día ya está reservado.', blk: 'Este día no hay atención.', pend: 'Este día ya fue solicitado y está por confirmarse.', full: 'Todos los horarios de este día ya están ocupados.', late: 'Ya no quedan horarios disponibles hoy.', closed: 'Este día no hay atención.', past: 'Esta fecha ya pasó.' }[a.st] || '';
      h += '<div class="bkw-empty"><span class="ic">' + ico('calendar') + '</span><b>' + esc(msg) + '</b><button type="button" class="btn btn-primary" data-nxa>Ver la próxima fecha disponible →</button></div>';
    }
    side.innerHTML = h; bindP();
    $$('[data-sl]', side).forEach(function (b) { b.onclick = function () { st.slot = a.slots[+b.dataset.sl]; renderSide(); }; });
    var go = $('.bkw-go', side); if (go) go.onclick = function () { if (st.slot) { st.step = 'form'; renderSide(); } };
    var nxa = $('[data-nxa]', side); if (nxa) nxa.onclick = nextAvail;
  }
  function bindTabs() { $$('[data-md]', side).forEach(function (b) { b.onclick = function () { st.mode = b.dataset.md; renderSide(); }; }); }
  function bindP() { bindTabs(); var p = $('.bkw-p', side); if (p) p.onchange = function () { st.proj = p.value; st.slot = null; st.step = 'slots'; if (st.sel && !av(st.sel).ok) st.sel = (monthDays().filter(function (d) { return av(d).ok; })[0]) || ''; drawGrid(); renderSide(); }; }
  $$('[data-bn]', host).forEach(function (b) { b.onclick = function () { var n = +b.dataset.bn; if (!n) { st.y = +t0.slice(0, 4); st.m = +t0.slice(5, 7) - 1; } else { st.m += n; if (st.m < 0) { st.m = 11; st.y--; } if (st.m > 11) { st.m = 0; st.y++; } } st.done = null; st.sel = ''; load(false); }; });
  load(false);
  return { reload: function () { load(true); }, refreshProj: function () { if (st.loaded) renderSide(); }, setMode: function (m) { st.mode = m; st.done = null; renderSide(); }, st: st };
}
/* ---- formulario de la portada: fecha y hora de visita opcionales (solo fechas y horas libres) */
var LEADC = { evs: null };
async function refreshLeadDates() {
  var box = $('#leadvt'), c = calCfgC(); if (!box) return;
  if (!c.on || !c.sol || !calSlotsBase().length) { box.classList.add('hide'); return; }
  try { var t0 = today(), r = await api('publicCalendar', { desde: t0, hasta: dAdd(t0, 30) }, true); LEADC.evs = r.eventos || []; } catch (e) { box.classList.add('hide'); return; }
  drawLeadDates();
}
function drawLeadDates() {
  var f = $('#lead'), box = $('#leadvt'); if (!f || !box || !f.vfecha || !LEADC.evs) return;
  var proj = f.idProyecto ? f.idProyecto.value : '', t0 = today(), cur = f.vfecha.value, opts = [];
  for (var i = 0; i <= 30; i++) { var d = dAdd(t0, i), a = calAvail(LEADC.evs, d, proj); if (a.ok) opts.push('<option value="' + d + '"' + (d === cur ? ' selected' : '') + '>' + esc(dParse(d).toLocaleDateString('es-PE', { weekday: 'short', day: 'numeric', month: 'short' })) + (a.st === 'part' || a.nFree <= 2 ? ' · pocos horarios' : '') + '</option>'); }
  f.vfecha.innerHTML = '<option value="">Sin fecha por ahora</option>' + opts.join('');
  box.classList.toggle('hide', !opts.length);
  drawLeadHours();
}
function drawLeadHours() {
  var f = $('#lead'); if (!f || !f.vhora) return;
  var d = f.vfecha.value, cur = f.vhora.value;
  if (!d || !LEADC.evs) { f.vhora.innerHTML = '<option value="">—</option>'; f.vhora.disabled = true; return; }
  var a = calAvail(LEADC.evs, d, f.idProyecto ? f.idProyecto.value : '');
  f.vhora.innerHTML = '<option value="">Elige la hora</option>' + a.slots.filter(function (s) { return s.free; }).map(function (s) { var v = s.hi + '|' + s.hf; return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + s.hi + ' – ' + s.hf + '</option>'; }).join('');
  f.vhora.disabled = false;
}
/* ---- panel: página «Calendario» */
PAGES.calendario = async function (box) {
  var A = isAdmin(), po = [];
  try { po = await projOpts(); } catch (e) {}
  box.innerHTML = (A ? '<div id="calpq"></div>' : '') + '<div class="card" id="calv"></div><p class="small muted" style="margin-top:10px">' + (A ? 'Los visitantes de la página pública solo ven si cada fecha está libre o reservada. El título y la descripción se publican únicamente en los eventos donde usted lo permita; la nota interna nunca se publica.' : 'Calendario de reservas administrado por la inmobiliaria (solo lectura).') + '</p>';
  var cv = calView($('#calv', box), {
    mode: 'panel',
    projects: function () { return po.map(function (x) { return { id: x.v, nombre: x.l }; }); },
    tools: A ? '<button type="button" class="btn btn-sm btn-primary" data-cnew>' + ico('plus') + ' Nuevo evento</button><button type="button" class="btn btn-sm" data-ccfg>' + ico('settings') + ' Ajustes</button>' : '',
    load: function (a, b) { return api('calendarList', { desde: a, hasta: b }).then(function (r) { return r.eventos; }); },
    onDay: function (d, info) { calDayPanel(d, info, { reload: function () { if (cv.reloadAll) cv.reloadAll(); else cv.reload(); } }); }
  });
  var reloadAll = function () { cv.reload(); if (A) calPendingBox($('#calpq', box), reloadAll); };
  cv.reloadAll = reloadAll;
  CUR = { reload: reloadAll };
  if (A) {
    calPendingBox($('#calpq', box), reloadAll);
    $('[data-cnew]', box).onclick = function () { var t = today(), cm = cv.st.y + '-' + ('0' + (cv.st.m + 1)).slice(-2); calEventForm(null, t.slice(0, 7) === cm ? t : cm + '-01', reloadAll); };
    $('[data-ccfg]', box).onclick = calSettings;
  }
};
function calContact(e) {
  var c = e.contacto; if (!c) return '';
  var dg = String(c.telefono || '').replace(/\D/g, ''), wa = dg.length === 9 ? '51' + dg : dg;
  return '<div class="small" style="margin-top:2px">' + ico('user') + ' <b>' + esc(c.nombre || '') + '</b>' + (c.telefono ? ' · <a href="tel:' + esc(c.telefono) + '" data-keep>' + esc(c.telefono) + '</a> · <a href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener" data-keep>WhatsApp</a>' : '') + (c.correo ? ' · <a href="mailto:' + esc(c.correo) + '" data-keep>' + esc(c.correo) + '</a>' : '') + '</div>' + (c.mensaje ? '<div class="small muted">«' + esc(c.mensaje) + '»</div>' : '');
}
async function calConfirm(e, done) { try { var cr = await api('calendarConfirm', { id: e.id }); toast('Fecha confirmada: ahora aparece como «Reservado»' + (cr && cr.correoCliente ? '. Se envió el correo de confirmación al cliente.' : ''), 'ok'); if (done) done(); } catch (x) { fail(x); } }
async function calReject(e, done) {
  if (!await ask({ title: 'Rechazar solicitud', html: '¿Rechazar la fecha solicitada por <b>' + esc((e.contacto && e.contacto.nombre) || e.titulo) + '</b> (' + esc(dLong(e.inicio)) + ', ' + esc(calWhen(e)) + ')?<br><span class="small muted">La fecha volverá a quedar libre en la página pública. Avise al cliente por teléfono o WhatsApp.</span>', danger: true, ok: 'Rechazar y liberar' })) return;
  try { await api('calendarDelete', { id: e.id }); toast('Solicitud rechazada: la fecha quedó libre', 'ok'); if (done) done(); } catch (x) { fail(x); }
}
async function calPendingBox(host, reload) {
  if (!host) return;
  try {
    var r = await api('calendarPending', {}, true);
    if (!r.length) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="card" style="margin-bottom:12px;border-color:var(--cal-pend)"><h3 style="margin-bottom:8px">' + ico('bell') + ' ' + r.length + ' fecha(s) elegida(s) por visitantes, por confirmar</h3><div class="cal-pq">' + r.map(function (e, i) {
      return '<div class="cal-it"><i style="background:var(--cal-pend)"></i><div class="grow"><b>' + esc(dLong(e.inicio)) + '</b> · ' + esc(e.todo ? 'Todo el día' : e.hi + ' – ' + e.hf) + (e.proyecto ? ' · ' + esc(e.proyecto) : '') + calContact(e) + '</div><div class="acts"><button type="button" class="btn btn-sm btn-ok" data-pc="' + i + '">' + ico('check') + ' Confirmar</button><button type="button" class="btn btn-sm btn-danger" data-pr="' + i + '">Rechazar</button></div></div>';
    }).join('') + '</div></div>';
    $$('[data-pc]', host).forEach(function (b) { b.onclick = function () { calConfirm(r[+b.dataset.pc], reload); }; });
    $$('[data-pr]', host).forEach(function (b) { b.onclick = function () { calReject(r[+b.dataset.pr], reload); }; });
  } catch (e) { host.innerHTML = ''; }
}
function calDayPanel(d, info, cv) {
  var A = isAdmin();
  var body = '<div class="row" style="justify-content:space-between"><b>' + esc(dLong(d)) + '</b>' + calBadge(info.st) + '</div>' + (info.evs.length ? '<div style="margin-top:8px">' + info.evs.map(function (e, i) {
    return '<div class="cal-it"><i style="background:' + calEvCol(e) + '"></i><div class="grow"><b>' + esc(e.titulo) + '</b> <span class="badge b-' + (calPend(e) ? 'warn' : e.tipo === 'BLOQUEO' ? 'muted' : 'danger') + '">' + (calPend(e) ? 'Por confirmar' : CAL_TIPO[e.tipo]) + '</span><div class="small muted">' + esc(calWhen(e)) + (e.proyecto ? ' · ' + esc(e.proyecto) : ' · Todos los proyectos') + '</div>' +
      (A ? '<div class="small muted">' + (e.publico ? '🌐 El público ve el título y la descripción' : '🔒 El público solo ve «' + CAL_TIPO[e.tipo] + '»') + '</div>' : '') +
      (e.desc ? '<div class="small" style="margin-top:2px">' + esc(e.desc) + '</div>' : '') + (e.contacto ? calContact(e) : (e.nota ? '<div class="small muted" style="margin-top:2px"><b>Nota interna:</b> ' + esc(e.nota) + '</div>' : '')) + '</div>' +
      (A ? '<div class="acts">' + (calPend(e) ? '<button type="button" class="btn btn-sm btn-ok" data-cok="' + i + '">Confirmar</button><button type="button" class="btn btn-sm btn-danger" data-crj="' + i + '">Rechazar</button>' : '') + '<button type="button" class="btn btn-sm" data-ce="' + i + '">Editar</button><button type="button" class="btn btn-sm" data-cd="' + i + '">Duplicar</button><button type="button" class="btn btn-sm btn-danger" data-cx="' + i + '" aria-label="Eliminar">' + ico('trash') + '</button></div>' : '') + '</div>';
  }).join('') + '</div>' : '<p class="muted" style="margin-top:10px">Sin eventos: esta fecha está libre.</p>');
  var m = modal({ title: 'Calendario', size: 'w', body: body, foot: '<button type="button" class="btn" data-cc>Cerrar</button>' + (A ? '<button type="button" class="btn btn-primary" data-cn2>' + ico('plus') + ' Nuevo evento este día</button>' : '') });
  $('[data-cc]', m.el).onclick = m.close;
  if (!A) return;
  $('[data-cn2]', m.el).onclick = function () { m.close(); calEventForm(null, d, cv.reload); };
  $$('[data-ce]', m.el).forEach(function (b) { b.onclick = function () { m.close(); calEventForm(info.evs[+b.dataset.ce], d, cv.reload); }; });
  $$('[data-cd]', m.el).forEach(function (b) { b.onclick = function () { m.close(); calEventForm(info.evs[+b.dataset.cd], d, cv.reload, true); }; });
  $$('[data-cok]', m.el).forEach(function (b) { b.onclick = function () { calConfirm(info.evs[+b.dataset.cok], function () { m.close(); cv.reload(); }); }; });
  $$('[data-crj]', m.el).forEach(function (b) { b.onclick = function () { calReject(info.evs[+b.dataset.crj], function () { m.close(); cv.reload(); }); }; });
  $$('[data-cx]', m.el).forEach(function (b) { b.onclick = function () { var e = info.evs[+b.dataset.cx]; delRow('calendarDelete', { id: e.id }, 'el evento «' + e.titulo + '» (' + calWhen(e) + ')', { reload: function () { m.close(); cv.reload(); } }); }; });
}
async function calEventForm(e, d, reload, dup) {
  var po = []; try { po = await projOpts(); } catch (x) {}
  var v = e ? { TITULO: e.titulo, TIPO: e.tipo, ID_PROYECTO: e.idProyecto, FECHA_INICIO: e.inicio, FECHA_FIN: e.fin, TODO_EL_DIA: e.todo ? 'SI' : 'NO', HORA_INICIO: e.hi || '09:00', HORA_FIN: e.hf || '10:00', COLOR: e.color, MOSTRAR_TITULO: e.publico ? 'SI' : 'NO', DESCRIPCION: e.desc, NOTA_INTERNA: e.nota }
    : { TIPO: 'RESERVA', FECHA_INICIO: d, FECHA_FIN: d, TODO_EL_DIA: 'SI', HORA_INICIO: '09:00', HORA_FIN: '10:00', COLOR: '', MOSTRAR_TITULO: 'NO' };
  formModal({
    title: e && !dup ? 'Editar evento' : (dup ? 'Duplicar evento' : 'Nuevo evento'), submitText: e && !dup ? 'Guardar cambios' : 'Crear evento', values: v,
    fields: [{ k: 'TITULO', l: 'Título', req: 1, full: 1, max: 120, ph: 'Ej.: Visita guiada al proyecto' }, { k: 'TIPO', l: 'Tipo', type: 'select', noEmpty: 1, opts: [{ v: 'RESERVA', l: 'Reservado' }, { v: 'BLOQUEO', l: 'No disponible (feriado, cierre, mantenimiento…)' }] }, { k: 'ID_PROYECTO', l: 'Proyecto (vacío = todos)', type: 'select', opts: po },
      { k: 'FECHA_INICIO', l: 'Desde', type: 'date', req: 1 }, { k: 'FECHA_FIN', l: 'Hasta', type: 'date', help: 'Igual a «Desde» si es un solo día' },
      { k: 'TODO_EL_DIA', l: 'Todo el día (la fecha queda reservada completa)', type: 'checkbox', full: 1 }, { k: 'HORA_INICIO', l: 'Hora de inicio', type: 'time' }, { k: 'HORA_FIN', l: 'Hora de fin', type: 'time' },
      { k: 'COLOR', l: 'Color en el panel', type: 'select', noEmpty: 1, opts: CAL_COLORS }, { k: 'MOSTRAR_TITULO', l: 'Mostrar título y descripción en la página pública', type: 'checkbox', full: 1 },
      { k: 'DESCRIPCION', l: 'Descripción (se publica solo si marcó la opción anterior)', type: 'textarea', max: 600, full: 1 }, { k: 'NOTA_INTERNA', l: 'Nota interna (solo administradores, nunca se publica)', type: 'textarea', max: 600, full: 1 }],
    after: function (form) {
      var td = form.elements.TODO_EL_DIA, hs = [form.elements.HORA_INICIO, form.elements.HORA_FIN];
      function sync() { hs.forEach(function (x) { x.closest('label').hidden = td.checked; x.required = !td.checked; }); }
      td.addEventListener('change', sync); sync();
      form.elements.FECHA_INICIO.addEventListener('change', function () { var f = form.elements.FECHA_FIN; if (!f.value || f.value < this.value) f.value = this.value; });
    },
    onSubmit: async function (x) {
      var p = { TITULO: x.TITULO, TIPO: x.TIPO, ID_PROYECTO: x.ID_PROYECTO, FECHA_INICIO: x.FECHA_INICIO, FECHA_FIN: x.FECHA_FIN || x.FECHA_INICIO, TODO_EL_DIA: x.TODO_EL_DIA, HORA_INICIO: x.TODO_EL_DIA === 'SI' ? '' : x.HORA_INICIO, HORA_FIN: x.TODO_EL_DIA === 'SI' ? '' : x.HORA_FIN, COLOR: x.COLOR, MOSTRAR_TITULO: x.MOSTRAR_TITULO, DESCRIPCION: x.DESCRIPCION, NOTA_INTERNA: x.NOTA_INTERNA };
      if (p.FECHA_FIN < p.FECHA_INICIO) throw new Error('La fecha «Hasta» no puede ser anterior a «Desde»');
      if (p.TODO_EL_DIA !== 'SI' && (!p.HORA_INICIO || !p.HORA_FIN || p.HORA_FIN <= p.HORA_INICIO)) throw new Error('La hora de fin debe ser posterior a la hora de inicio');
      if (e && !dup) p.ID_EVENTO = e.id;
      var r = await api('calendarSave', p);
      toast(e && !dup ? 'Evento actualizado' : 'Evento creado', 'ok');
      if (r.cruces) toast('Atención: este evento se cruza con ' + r.cruces + ' evento(s) en las mismas fechas u horario.', 'err');
      if (reload) reload();
    }
  });
}
function calSettings() {
  var c = (S.cfg && S.cfg.cal) || {}, k = calCfgC(), DN = [[1, 'Lun'], [2, 'Mar'], [3, 'Mié'], [4, 'Jue'], [5, 'Vie'], [6, 'Sáb'], [0, 'Dom']];
  formModal({
    title: 'Ajustes del calendario', size: 'w', values: { CALENDARIO_PUBLICO: c.on === false ? 'NO' : 'SI', CALENDARIO_SOLICITUDES: c.sol === false ? 'NO' : 'SI', CALENDARIO_TITULO: c.titulo || '', CALENDARIO_TEXTO: c.texto || '', CALENDARIO_HORA_INICIO: k.hi, CALENDARIO_HORA_FIN: k.hf, CALENDARIO_DURACION: String(k.dur) },
    fields: [{ k: 'CALENDARIO_PUBLICO', l: 'Mostrar la agenda en la página pública', type: 'checkbox', full: 1 }, { k: 'CALENDARIO_SOLICITUDES', l: 'Permitir que los visitantes separen un horario libre (queda «Por confirmar» hasta que usted lo confirme)', type: 'checkbox', full: 1 },
      { k: 'CALENDARIO_HORA_INICIO', l: 'Atención desde', type: 'time', req: 1 }, { k: 'CALENDARIO_HORA_FIN', l: 'Atención hasta', type: 'time', req: 1 },
      { k: 'CALENDARIO_DURACION', l: 'Duración de cada visita', type: 'select', noEmpty: 1, opts: [{ v: '15', l: '15 minutos' }, { v: '30', l: '30 minutos' }, { v: '45', l: '45 minutos' }, { v: '60', l: '1 hora' }, { v: '90', l: '1 hora y media' }, { v: '120', l: '2 horas' }, { v: '180', l: '3 horas' }, { v: '240', l: '4 horas' }] },
      { k: 'dias', type: 'html', html: '<span class="lt" style="font-size:12px;font-weight:600">Días de atención</span><div class="row" style="margin-top:6px">' + DN.map(function (x) { return '<label class="chk"><input type="checkbox" data-dw value="' + x[0] + '"' + (k.dias.indexOf(x[0]) >= 0 ? ' checked' : '') + '> ' + x[1] + '</label>'; }).join('') + '</div>' },
      { k: 'CALENDARIO_TITULO', l: 'Título de la sección', full: 1, max: 120 }, { k: 'CALENDARIO_TEXTO', l: 'Texto de la sección', type: 'textarea', max: 300, full: 1 },
      { k: 'nota', type: 'html', html: '<p class="small muted" style="margin:0">Los colores de la agenda se cambian en Configuración → Colores de la página pública. Para bloquear un día puntual (feriado, cierre) cree un evento «No disponible».</p>' }],
    onSubmit: async function (v, m, form) {
      var dias = $$('[data-dw]:checked', form).map(function (x) { return x.value; });
      if (!dias.length) throw new Error('Elija al menos un día de atención');
      if (v.CALENDARIO_HORA_FIN <= v.CALENDARIO_HORA_INICIO) throw new Error('La hora «Atención hasta» debe ser posterior a «Atención desde»');
      v.CALENDARIO_DIAS = dias.join(',');
      await api('configSave', { values: v }); await refreshBrand(); toast('Ajustes del calendario guardados', 'ok'); if (CUR) CUR.reload();
    }
  });
}

/* ---------------------------------------------------------------- dashboard */
PAGES.dashboard = async function (box) {
  /* Panel simple: lo esencial en palabras claras (pensado para el dueño / gerencia) */
  box.innerHTML = '<div class="db-big">' + '<div class="db-k"><div class="sk"></div><div class="sk"></div></div>'.repeat(3) + '</div>';
  try {
    var d = await api('dashboard', {}), A = isAdmin(), L = d.lotes, tot = d.totalLotes || 0;
    // Dinero: soles siempre; dólares solo si hay montos en dólares
    function m(o) { o = o || {}; var t = moneyR(o.PEN, 'PEN'); if (num(o.USD) > 0) t += num(o.PEN) > 0 ? '<small> + ' + moneyR(o.USD, 'USD') + '</small>' : ''; return num(o.PEN) > 0 || !(num(o.USD) > 0) ? t : moneyR(o.USD, 'USD'); }
    function mTxt(o) { return m(o).replace(/<[^>]+>/g, ''); }
    function big(ic, l, v, s, cls) { return '<div class="db-k ' + (cls || '') + '"><div class="db-ic">' + ico(ic) + '</div><div class="db-l">' + esc(l) + '</div><div class="db-v">' + v + '</div>' + (s ? '<div class="db-s">' + s + '</div>' : '') + '</div>'; }
    function pl(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }
    var nombre = esc((S.user.NOMBRE_COMPLETO || '').split(' ')[0]), hoy = new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var mes = new Date().toLocaleDateString('es-PE', { month: 'long' }).toLowerCase();
    var h = '<div class="db-head"><div><h3>Hola, ' + nombre + '</h3><p class="muted">' + esc(hoy.charAt(0).toUpperCase() + hoy.slice(1)) + '</p></div>' +
      (A ? '' : '<button class="btn btn-primary" data-act="nav" data-r="voucher">📷 Registrar un pago</button>') + '</div>';

    // 1) Resumen en una frase
    h += '<div class="card db-sum">📌 En ' + esc(mes) + (A ? ' se vendieron ' : ' vendiste ') + '<b>' + pl(d.ventasMes, 'lote', 'lotes') + '</b>' + (d.ventasMes ? ' por <b>' + mTxt(d.importeVendidoMes) + '</b>' : '') +
      ' y ' + (A ? 'se cobraron' : 'cobraste') + ' <b>' + mTxt(d.ingresos.mes) + '</b>. ' + (A ? 'Quedan' : 'Te quedan') + ' <b>' + pl(L.DISPONIBLE, 'lote disponible', 'lotes disponibles') + '</b> para vender.</div>';

    // 2) Los tres números del mes
    h += '<div class="db-big">' +
      big('tag', 'Lotes vendidos en ' + mes, d.ventasMes, 'Desde el inicio: ' + d.ventasTotal) +
      big('trending', 'Monto vendido en ' + mes, m(d.importeVendidoMes), 'Precio total de los lotes vendidos') +
      big('check-circle', 'Dinero cobrado en ' + mes, m(d.ingresos.mes), 'Hoy: ' + mTxt(d.ingresos.hoy), 'ok') + '</div>';

    // 3) Avance de lotes (una sola barra)
    var pv = tot ? Math.round(L.VENDIDO * 100 / tot) : 0;
    function seg(n, c) { return n ? '<i style="width:' + (n * 100 / tot) + '%;background:' + c + '"></i>' : ''; }
    function lg(c, t, n) { return '<span><i style="background:' + c + '"></i>' + t + ': <b>' + n + '</b></span>'; }
    h += '<div class="db-row"><div class="card db-lots"><h3>Avance de venta de lotes</h3><p class="db-p"><b>' + L.VENDIDO + ' de ' + tot + '</b> lotes vendidos (' + pv + '%)</p>' +
      '<div class="db-bar">' + (tot ? seg(L.VENDIDO, '#3b82c4') + seg(L.SEPARADO, '#e9a23b') + seg(L.DISPONIBLE, '#2a9d5c') + seg(L.BLOQUEADO, '#9aa3b2') : '') + '</div>' +
      '<div class="db-lg">' + lg('#3b82c4', 'Vendidos', L.VENDIDO) + lg('#e9a23b', 'Separados', L.SEPARADO) + lg('#2a9d5c', 'Disponibles', L.DISPONIBLE) + (L.BLOQUEADO ? lg('#9aa3b2', 'Bloqueados', L.BLOQUEADO) : '') + '</div></div>';

    // 4) Dinero por cobrar
    h += '<div class="card db-owe"><h3>Dinero por cobrar</h3><div class="db-v">' + m(d.saldos) + '</div><p class="muted small">Lo que ' + (A ? 'los clientes aún deben' : 'tus clientes aún deben') + ' de los lotes vendidos.</p>' +
      '<div class="db-mini"><span>Cobrado desde el inicio</span><b>' + mTxt(d.ingresos.total) + '</b></div></div></div>';

    // 5) Pendientes de atender
    var todo = [];
    if (d.comprobantesPorValidar) todo.push(['receipt', pl(d.comprobantesPorValidar, 'pago', 'pagos') + (A ? ' por revisar y aprobar' : ' en revisión por la administración'), mTxt(d.pagosPendientesMonto), 'pagos', A ? 'Revisar' : 'Ver']);
    if (!A && d.separacionesActivas) todo.push(['bookmark', pl(d.separacionesActivas, 'separación activa', 'separaciones activas'), 'Convierte en venta antes de que venzan', 'separaciones', 'Ver']);
    if (A && (num(d.comisionesHabilitadas.PEN) || num(d.comisionesHabilitadas.USD))) todo.push(['percent', 'Comisiones listas para pagar a vendedores', mTxt(d.comisionesHabilitadas), 'comisiones', 'Ver']);
    if (!A && (num(d.comisionesHabilitadas.PEN) || num(d.comisionesHabilitadas.USD))) todo.push(['percent', 'Tu comisión lista para cobrar', mTxt(d.comisionesHabilitadas), 'comisiones', 'Ver']);
    h += '<div class="db-row"><div class="card"><h3>Pendientes de atender</h3>' + (todo.length ? todo.map(function (t) { return '<div class="db-todo"><span class="db-ic">' + ico(t[0]) + '</span><div><b>' + esc(t[1]) + '</b><div class="small muted">' + esc(t[2]) + '</div></div><button class="btn btn-sm" data-act="nav" data-r="' + t[3] + '">' + t[4] + '</button></div>'; }).join('') : '<p class="db-ok">✓ Todo al día. No hay nada pendiente.</p>') + '</div>';

    // 6) Vendedores del mes (solo administrador) o actividad (vendedor)
    if (A) {
      var vs = (d.series.vendedores || []);
      h += '<div class="card"><h3>Ventas por vendedor en ' + esc(mes) + '</h3>' + (vs.length ? vs.map(function (v, i) { return '<div class="db-sel"><span class="db-pos">' + (i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1)) + '</span><b>' + esc(v.nombre) + '</b><span class="muted">' + pl(v.n, 'lote', 'lotes') + ' · ' + mTxt(v) + '</span></div>'; }).join('') : '<p class="muted">Aún no hay ventas este mes.</p>') + '</div></div>';
    } else {
      h += '<div class="card"><h3>Mis clientes</h3><div class="db-v">' + d.clientes + '</div><p class="muted small">Actividades registradas hoy: <b>' + d.actividadesHoy + '</b></p><button class="btn btn-sm" data-act="nav" data-r="registro">📝 Registrar actividad</button></div></div>';
    }

    // 7) Un solo gráfico: dinero cobrado por mes
    var s = d.series, usd = s.ingresosUSD.some(function (x) { return x > 0; }), hay = usd || s.ingresosPEN.some(function (x) { return x > 0; });
    var meses = s.meses.map(function (x) { var p = x.split('-'); return new Date(+p[0], +p[1] - 1, 1).toLocaleDateString('es-PE', { month: 'short' }).replace('.', ''); });
    h += '<div class="card"><h3>Dinero cobrado por mes (últimos 6 meses)</h3>' + (hay ? '<div class="chartbox"><canvas id="c1"></canvas></div>' : '<p class="muted">Aún no hay pagos aprobados en los últimos 6 meses. Cuando se aprueben vouchers, aquí verá cuánto se cobró cada mes.</p>') + '</div>';
    if (A && d.equivalentes && d.equivalentes.tipoCambio && usd) h += '<p class="muted small">Tipo de cambio registrado: ' + esc(d.equivalentes.tipoCambio) + ' · Total cobrado en soles (equivalente): S/ ' + fmtN(d.equivalentes.ingresosTotalPEN, 0) + '</p>';
    box.innerHTML = h;
    var ds = [{ label: 'Soles (S/)', data: s.ingresosPEN, backgroundColor: '#2a9d5c' }];
    if (usd) ds.push({ label: 'Dólares (US$)', data: s.ingresosUSD, backgroundColor: '#3b82c4', yAxisID: 'y1' });
    if (hay) mkChart('c1', { type: 'bar', data: { labels: meses, datasets: ds }, options: { plugins: { legend: { display: usd } }, scales: usd ? { y: { beginAtZero: true }, y1: { beginAtZero: true, position: 'right', grid: { drawOnChartArea: false } } } : { y: { beginAtZero: true } } } });
  } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
};

/* ---------------------------------------------------------------- proyectos */
PAGES.proyectos = function (box) {
  var A = isAdmin();
  CUR = ListView(box, {
    action: 'projectsList', searchPh: 'Buscar proyecto…', filters: A ? '<select class="inp" data-f="estado" style="max-width:150px"><option value="">Todos</option><option>ACTIVO</option><option>INACTIVO</option></select>' : '',
    toolbar: A ? '<button class="btn btn-primary" data-act="newproj">＋ Nuevo proyecto</button>' : '', params: function (b) { return { estado: fval(b, 'estado') }; },
    cols: [{ t: 'Proyecto', f: function (r) { return '<b>' + esc(r.NOMBRE) + '</b>' + (r.DESTACADO === 'SI' ? ' ⭐' : ''); } }, { t: 'Ubicación', f: function (r) { return esc([r.DISTRITO, r.PROVINCIA, r.DEPARTAMENTO].filter(Boolean).join(', ')); } }, { t: 'Vendedor', f: function (r) { return esc(r.VENDEDOR_NOMBRE || '—'); } }, { t: 'Lotes (D/S/V/B)', f: function (r) { return r.LOTES.DISPONIBLE + ' / ' + r.LOTES.SEPARADO + ' / ' + r.LOTES.VENDIDO + ' / ' + r.LOTES.BLOQUEADO; } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }],
    actions: function (r) { var a = [['📐 Lotes', 'lots'], ['🗺️ Plano', 'plan']]; if (A) a.push(['Editar', 'edit'], [r.DESTACADO === 'SI' ? '★ Quitar destacado' : '☆ Destacar', 'star'], ['📷 Multimedia', 'media'], [r.ESTADO === 'ACTIVO' ? 'Desactivar' : 'Activar', 'tog'], ['🗑 Eliminar', 'del', 'btn-danger']); return a; },
    on: { lots: function (r) { S.lotFilter = r.ID_PROYECTO; route('lotes'); }, plan: function (r) { if (A) planEditor(r.ID_PROYECTO); else { S.planProj = r.ID_PROYECTO; route('planos'); } }, del: function (r, c) { delRow('projectDelete', { id: r.ID_PROYECTO }, 'el proyecto «' + r.NOMBRE + '»', c, 'También se eliminan sus lotes y su multimedia. Solo es posible si no tiene separaciones, ventas ni pagos.'); }, edit: function (r) { projectForm(r); }, star: async function (r, c) { try { var v = Object.assign({}, r); v.DESTACADO = r.DESTACADO === 'SI' ? 'NO' : 'SI'; await api('projectSave', v); toast(v.DESTACADO === 'SI' ? 'Proyecto destacado en la página pública' : 'Proyecto quitado de destacados', 'ok'); c.reload(); } catch (e) { fail(e); } }, media: function (r) { mediaManager('PROYECTO', r.ID_PROYECTO, r.NOMBRE); }, tog: async function (r, c) { try { await api('projectToggle', { id: r.ID_PROYECTO }); c.reload(); } catch (e) { fail(e); } } }
  });
};
ACT.newproj = function () { projectForm(null); };
async function projectForm(r) {
  var so = await sellersOpts();
  formModal({
    title: r ? 'Editar proyecto' : 'Nuevo proyecto', values: r || {}, fields: [{ k: 'NOMBRE', l: 'Nombre', req: 1, full: 1 }, { k: 'DESCRIPCION', l: 'Descripción', type: 'textarea', max: 3000, full: 1 }, { k: 'DIRECCION', l: 'Dirección', full: 1 }, { k: 'DEPARTAMENTO', l: 'Departamento' }, { k: 'PROVINCIA', l: 'Provincia' }, { k: 'DISTRITO', l: 'Distrito' }, { type: 'geo' }, { k: 'ID_VENDEDOR_ASIGNADO', l: 'Vendedor responsable', type: 'select', opts: so }, { k: 'DESTACADO', l: 'Proyecto destacado en la página pública', type: 'checkbox' }, { type: 'html', html: '<div class="sello-help"><b>Sellos legales</b> (se muestran al público como garantía; marque solo lo que esté vigente)</div>' }, { k: 'SUNARP', l: 'Registrado en SUNARP', type: 'checkbox' }, { k: 'TITULO_INDEPENDIZADO', l: 'Título independizado (cada lote con su propia partida)', type: 'checkbox' }, { k: 'PARTIDA_REGISTRAL', l: 'N° de partida registral (opcional)', ph: 'Ej. 12345678', help: 'Se muestra junto al sello de SUNARP' }],
    onSubmit: async function (v) { if (r) v.ID_PROYECTO = r.ID_PROYECTO; await api('projectSave', v); toast('Proyecto guardado', 'ok'); if (CUR) CUR.reload(); }
  });
}
/* ---------------------------------------------------------------- lotes */
PAGES.lotes = async function (box) {
  var A = isAdmin(), po = await projOpts(), pre = S.lotFilter; S.lotFilter = null;
  var f = '<select class="inp" data-f="proy" style="max-width:220px"><option value="">Todos los proyectos</option>' + optsHtml(po, pre || '') + '</select><select class="inp" data-f="estado" style="max-width:150px"><option value="">Todos</option><option' + (A ? '' : ' selected') + '>DISPONIBLE</option><option>SEPARADO</option><option>VENDIDO</option><option>BLOQUEADO</option></select>';
  CUR = ListView(box, {
    action: 'lotsList', searchPh: 'Buscar lote…', filters: f, toolbar: A ? '<button class="btn btn-primary" data-act="newlot">＋ Nuevo lote</button><button class="btn" data-act="bulklots">📥 Carga masiva</button><button class="btn" data-act="assign">👤 Asignar vendedor</button>' : '', params: function (b) { return { idProyecto: fval(b, 'proy'), estado: fval(b, 'estado') }; },
    cols: [{ t: 'Proyecto', k: 'PROYECTO_NOMBRE' }, { t: 'Lote', f: function (r) { return '<b>' + esc(r.CODIGO_LOTE) + '</b>'; } }, { t: 'Área', f: function (r) { return fmtN(r.AREA_M2) + ' m²'; } }, { t: 'Precio', f: function (r) { return money(r.PRECIO, r.MONEDA) + (num0(r.PRECIO_CUOTAS) > 0 ? '<div class="small muted">Cuotas: ' + money(r.PRECIO_CUOTAS, r.MONEDA) + '</div>' : '') + (r.PRECIO_NEGOCIABLE === 'SI' ? '<div class="small" style="color:var(--warn)">A tratar</div>' : ''); } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO) + (A && r.MOTIVO_BLOQUEO ? '<div class="small muted">' + esc(r.MOTIVO_BLOQUEO) + '</div>' : ''); } }, { t: 'En el plano', f: function (r) { var m = { OK: ['ok', 'Dibujado'], SIN_CONTORNO: ['warn', 'Sin dibujar'], SIN_IMAGEN: ['muted', 'Proyecto sin plano'], NO_PUBLICO: ['warn', 'Plano no público'] }[r.EN_PLANO] || ['muted', '—']; return '<span class="badge b-' + m[0] + '">' + m[1] + '</span>'; } }, { t: 'Vendedor asignado', f: function (r) { return esc(r.VENDEDOR_NOMBRE || '—'); } }],
    actions: function (r) { var a = []; if (r.ESTADO === 'DISPONIBLE') a.push(['Separar', 'sep', 'btn-ok']); if (r.ESTADO === 'DISPONIBLE' || r.ESTADO === 'SEPARADO') a.push(['Vender', 'sale', 'btn-primary']); if (A) { a.push(['Editar', 'edit'], ['📷', 'media']); if (r.ESTADO === 'DISPONIBLE') a.push(['🔒 Bloquear', 'block']); if (r.ESTADO === 'BLOQUEADO') a.push(['🔓 Liberar', 'free']); a.push(['🗑 Eliminar', 'del', 'btn-danger']); } return a; },
    on: {
      del: function (r, c) { delRow('lotDelete', { id: r.ID_LOTE }, 'el lote ' + r.CODIGO_LOTE + ' (' + r.PROYECTO_NOMBRE + ')', c, 'Solo es posible si el lote no tiene separaciones, ventas ni pagos.'); },
      sep: function (r) { sepForm(r); }, sale: function (r) { saleForm(r); }, edit: function (r) { lotForm(r); }, media: function (r) { mediaManager('LOTE', r.ID_LOTE, 'Lote ' + r.CODIGO_LOTE); },
      block: async function (r, c) { var m = await ask({ title: 'Bloquear lote ' + r.CODIGO_LOTE, msg: 'El lote dejará de estar disponible para separación y venta.', input: 'Motivo del bloqueo', danger: true, ok: 'Bloquear' }); if (!m) return; try { await api('lotSetState', { idLote: r.ID_LOTE, accion: 'BLOQUEAR', motivo: m }); c.reload(); } catch (e) { fail(e); } },
      free: async function (r, c) { if (!await ask({ title: 'Liberar lote', msg: '¿Liberar el lote ' + r.CODIGO_LOTE + ' y dejarlo DISPONIBLE?', ok: 'Liberar' })) return; try { await api('lotSetState', { idLote: r.ID_LOTE, accion: 'LIBERAR' }); c.reload(); } catch (e) { fail(e); } }
    }
  });
};
ACT.newlot = function () { lotForm(null); };
/* Carga masiva de lotes: pegar una tabla (Excel/Sheets) → revisar y completar precios → guardar. Contorno opcional para el plano. */
function bulkParse(txt) {
  var lines = String(txt || '').replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); }); if (!lines.length) return [];
  var sep = lines[0].indexOf('\t') >= 0 ? '\t' : (lines[0].indexOf(';') >= 0 ? ';' : ',');
  function n(v) { v = String(v || '').trim().replace(/[^\d.,-]/g, ''); if (/,\d{1,2}$/.test(v) && v.indexOf('.') < 0) v = v.replace(',', '.'); return v.replace(/,/g, ''); }
  return lines.filter(function (l) { return !/^\s*(n[uú]mero|lote|n°|nro)\b/i.test(l); }).map(function (l) {
    var c = l.split(sep).map(function (x) { return x.trim(); });
    var poly = (c[5] || '').trim() ? c[5].trim().split(/\s+/).map(function (pt) { var q = pt.split(','); return [parseFloat(q[0]), parseFloat(q[1])]; }) : null;
    return { numero: String(c[0] || '').replace(/^0+(?=\d)/, ''), area: n(c[1]), precio: n(c[2]), moneda: (c[3] || '').toUpperCase().replace('S/', 'PEN').replace('US$', 'USD').replace('SOLES', 'PEN').replace('DOLARES', 'USD').replace('DÓLARES', 'USD'), descripcion: c[4] || '', contorno: poly };
  }).filter(function (r) { return r.numero; });
}
ACT.bulklots = async function () {
  var po = await projOpts(), rows = [];
  var m = modal({ title: 'Carga masiva de lotes', sub: 'Pegue la tabla, revise y complete los precios, y guarde', icon: 'download', size: 'xl', body:
    '<div class="grid"><label class="f"><span class="lt">Proyecto <span class="rq">*</span></span><select id="bk_p"><option value="">— Seleccione —</option>' + optsHtml(po, '') + '</select></label><label class="f"><span class="lt">Moneda por defecto</span><select id="bk_m"><option value="USD">Dólares (US$)</option><option value="PEN">Soles (S/)</option></select></label>' +
    '<div class="full row" style="align-items:center"><button type="button" class="btn btn-primary btn-sm" id="bk_fb">📁 Subir archivo de lotes (.txt / .csv)</button><input type="file" id="bk_f" accept=".txt,.csv,.tsv,text/plain,text/csv" class="hide"><span class="small muted">o pegue la tabla abajo</span></div>' +
    '<label class="f full"><span class="lt">Tabla de lotes (desde Excel, Google Sheets o el archivo que le dieron)</span><textarea id="bk_t" rows="6" style="font-family:ui-monospace,Consolas,monospace;font-size:12px" placeholder="Número [tab] Área m² [tab] Precio [tab] Moneda [tab] Descripción [tab] Contorno (opcional)"></textarea><span class="small muted">Columnas: <b>Número</b> · <b>Área m²</b> · <b>Precio</b> (puede dejarlo vacío y escribirlo abajo) · Moneda (USD o PEN) · Descripción · Contorno del plano (opcional). Si el lote ya existe en el proyecto, se actualiza.</span></label></div>' +
    '<div id="bk_prev" style="margin-top:12px"></div><div class="err" id="bk_err" role="alert"></div>',
    foot: '<button class="btn" data-c>Cancelar</button><button class="btn btn-primary" id="bk_go" disabled>Guardar lotes</button>' });
  var t = $('#bk_t', m.el), pv = $('#bk_prev', m.el), go = $('#bk_go', m.el), er = $('#bk_err', m.el), ps = $('#bk_p', m.el), mo = $('#bk_m', m.el), exist = {};
  $('[data-c]', m.el).onclick = m.close;
  $('#bk_fb', m.el).onclick = function () { $('#bk_f', m.el).click(); };
  $('#bk_f', m.el).onchange = function (e) { var fl = e.target.files[0]; e.target.value = ''; if (!fl) return; var rd = new FileReader(); rd.onload = function () { t.value = String(rd.result || '').replace(/^\uFEFF/, ''); draw(); toast('Archivo cargado: ' + bulkParse(t.value).length + ' lote(s)', 'ok'); }; rd.readAsText(fl, 'UTF-8'); };
  async function loadExist() { exist = {}; if (!ps.value) return draw(); try { var r = await api('lotsList', { idProyecto: ps.value, size: 200 }, true); (r.rows || []).forEach(function (l) { exist[String(l.CODIGO_LOTE)] = l; }); } catch (e) {} draw(); }
  function code(r) { return 'L' + r.numero; }
  function draw() {
    rows = bulkParse(t.value); er.textContent = '';
    if (!rows.length) { pv.innerHTML = ''; go.disabled = true; return; }
    var cur = mo.value;
    pv.innerHTML = '<div class="tblw"><table class="tbl"><thead><tr><th>Lote</th><th class="right">Área m²</th><th>Precio <span class="rq">*</span></th><th>Moneda</th><th>Descripción</th><th>Plano</th><th></th></tr></thead><tbody>' + rows.map(function (r, i) {
      var ex = exist[code(r)], pr = r.precio || (ex ? String(ex.PRECIO) : '');
      return '<tr><td><b>' + esc(code(r)) + '</b></td><td class="right">' + fmtN(r.area, 2) + '</td><td><input class="inp" data-pi="' + i + '" inputmode="decimal" style="max-width:130px" value="' + esc(pr) + '" placeholder="' + (ex ? 'Sin cambio' : 'Escriba el precio') + '"></td><td><select class="inp" data-mi="' + i + '" style="max-width:90px">' + optsHtml(['USD', 'PEN'], r.moneda || (ex && ex.MONEDA) || cur) + '</select></td><td class="small" style="max-width:320px">' + esc(r.descripcion || '—') + '</td><td>' + (r.contorno ? '<span class="badge b-ok">Contorno</span>' : '<span class="small muted">—</span>') + '</td><td>' + (ex ? '<span class="badge b-info">Actualizar</span>' : '<span class="badge b-ok">Nuevo</span>') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="small muted" style="margin-top:8px">' + rows.length + ' lote(s). Los nuevos se crean como DISPONIBLE. ' + (rows.some(function (r) { return r.contorno; }) ? 'Los contornos se dibujan en el plano del proyecto (suba antes la imagen del plano en «Planos de lotes»).' : '') + '</p>';
    $$('[data-pi]', pv).forEach(function (inp) { inp.oninput = function () { rows[+inp.dataset.pi].precio = inp.value.trim(); }; rows[+inp.dataset.pi].precio = inp.value.trim(); });
    $$('[data-mi]', pv).forEach(function (s) { s.onchange = function () { rows[+s.dataset.mi].moneda = s.value; }; rows[+s.dataset.mi].moneda = s.value; });
    go.disabled = !ps.value;
  }
  var tm; t.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(draw, 250); });
  ps.onchange = loadExist; mo.onchange = draw;
  go.onclick = async function () {
    er.textContent = ''; if (!ps.value) { er.textContent = 'Elija el proyecto'; return; }
    var miss = rows.filter(function (r) { return !exist[code(r)] && !(parseFloat(String(r.precio).replace(/,/g, '')) > 0); }).map(code);
    if (miss.length) { er.textContent = 'Escriba el precio de: ' + miss.join(', '); var f = $$('[data-pi]', pv).filter(function (x) { return !x.value.trim(); })[0]; if (f) f.focus(); return; }
    go.disabled = true; go.textContent = 'Guardando…';
    try {
      var r = await api('lotsBulk', { idProyecto: ps.value, filas: rows.map(function (x) { return Object.assign({}, x, { precio: String(x.precio || '').replace(/,/g, '') }); }) });
      m.close(); toast(r.creados + ' lote(s) creados y ' + r.actualizados + ' actualizados' + (r.dibujados ? ' · ' + r.dibujados + ' contornos dibujados en el plano' : ''), 'ok');
      if (r.sinPlano) ask({ title: 'Falta la imagen del plano', msg: 'Los lotes se guardaron, pero el proyecto aún no tiene imagen de plano, así que los ' + r.pendientes + ' contornos no se dibujaron. Suba la imagen en «Planos de lotes» y vuelva a hacer esta carga (los lotes solo se actualizarán).', ok: 'Entendido' });
      if (CUR && CUR.reload) CUR.reload();
    } catch (e) { er.textContent = e.message || String(e); go.disabled = false; go.textContent = 'Guardar lotes'; }
  };
};
async function lotForm(r) {
  var po = await projOpts(), so = await sellersOpts();
  formModal({
    title: r ? 'Editar lote' : 'Nuevo lote', values: r ? Object.assign({}, r, { PRECIO_NEGOCIABLE: r.PRECIO_NEGOCIABLE === 'NO' ? 'NO' : 'SI' }) : { MONEDA: 'PEN', PRECIO_NEGOCIABLE: 'SI' }, fields: [{ k: 'ID_PROYECTO', l: 'Proyecto', type: 'select', opts: po, req: 1, full: 1 }, { k: 'MANZANA', l: 'Manzana' }, { k: 'NUMERO', l: 'Número de lote', req: 1 }, { k: 'CODIGO_LOTE', l: 'Código (opcional)', help: 'Vacío = se genera (MZ-L)' }, { k: 'AREA_M2', l: 'Área (m²)', type: 'number', req: 1 }, { k: 'PRECIO', l: 'Precio al contado', type: 'number', req: 1 }, { k: 'PRECIO_CUOTAS', l: 'Precio en cuotas (opcional)', type: 'number', help: 'Vacío = solo se muestra el precio al contado' }, { k: 'MONEDA', l: 'Moneda', type: 'select', opts: [{ v: 'PEN', l: 'Soles (PEN)' }, { v: 'USD', l: 'Dólares (USD)' }], noEmpty: 1 }, { k: 'ID_VENDEDOR_ASIGNADO', l: 'Vendedor asignado', type: 'select', opts: so }, { type: 'geo' }, { k: 'PRECIO_NEGOCIABLE', l: 'Precio negociable', type: 'checkbox', full: 1 }, { k: 'DESCRIPCION', l: 'Descripción / características', type: 'textarea', max: 2000, full: 1 }],
    onSubmit: async function (v) { if (r) v.ID_LOTE = r.ID_LOTE; await api('lotSave', v); toast('Lote guardado', 'ok'); if (CUR) CUR.reload(); }
  });
}
ACT.assign = function () {
  var po, so;
  Promise.all([projOpts(), sellersOpts()]).then(function (r) {
    po = r[0]; so = r[1];
    formModal({
      title: 'Asignar vendedor a proyectos o lotes', submitText: 'Asignar', size: 'w', fields: [{ k: 'entidad', l: 'Asignar a', type: 'select', noEmpty: 1, opts: [{ v: 'PROYECTO', l: 'Proyectos' }, { v: 'LOTE', l: 'Lotes' }], onchange: loadList }, { k: 'idVendedor', l: 'Vendedor (vacío = quitar asignación)', type: 'select', opts: so }, { k: 'filtro', l: 'Proyecto (para listar lotes)', type: 'select', opts: po, onchange: loadList, full: 1 }, { k: 'lst', type: 'html', html: '<div id="asl" style="max-height:260px;overflow:auto" class="card"></div>' }],
      after: function (f) { loadList('', f); },
      onSubmit: async function (v, m, form) { var ids = $$('input[data-as]:checked', form).map(function (x) { return x.value; }); if (!ids.length) throw new Error('Seleccione al menos un registro'); var res = await api('assignSeller', { entidad: v.entidad, ids: ids, idVendedor: v.idVendedor }); toast(res.actualizados + ' registro(s) actualizados', 'ok'); if (CUR) CUR.reload(); }
    });
    async function loadList(_v, f) {
      f = f && f.elements ? f : $('.md form'); var ent = f.elements.entidad.value, box = $('#asl'); box.innerHTML = '<div class="sk"></div>';
      try {
        if (ent === 'PROYECTO') { var p = await api('projectsList', { size: 200 }, true); box.innerHTML = p.rows.map(function (x) { return '<label class="chk"><input type="checkbox" data-as value="' + esc(x.ID_PROYECTO) + '"> ' + esc(x.NOMBRE) + ' <span class="muted small">(' + esc(x.VENDEDOR_NOMBRE || 'sin vendedor') + ')</span></label>'; }).join(''); }
        else { var l = await api('lotsList', { size: 200, idProyecto: f.elements.filtro.value }, true); box.innerHTML = l.rows.map(function (x) { return '<label class="chk"><input type="checkbox" data-as value="' + esc(x.ID_LOTE) + '"> ' + esc(x.PROYECTO_NOMBRE) + ' · ' + esc(x.CODIGO_LOTE) + ' <span class="muted small">(' + esc(x.VENDEDOR_NOMBRE || 'sin vendedor') + ')</span></label>'; }).join('') || '<span class="muted">Sin lotes</span>'; }
      } catch (e) { box.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
    }
  }).catch(fail);
};
/* ---------------------------------------------------------------- separar / vender */
function clientBlock(A, form, opts) {
  var b = form.querySelector('[data-nc]'); if (b) b.onclick = function () { clientForm(null, async function (c) { setOpts(form, 'ID_CLIENTE', await clientOpts(A ? form.elements.ID_VENDEDOR.value : ''), c.ID_CLIENTE); }); };
}
async function opFields(lot, extra) {
  var A = isAdmin(), so = A ? await sellersOpts() : [], co = A ? [] : await clientOpts(), f = [{ k: 'info', type: 'html', html: '<div class="card small">Lote <b>' + esc(lot.CODIGO_LOTE) + '</b> · ' + esc(lot.PROYECTO_NOMBRE) + ' · <b>' + money(lot.PRECIO, lot.MONEDA) + '</b> · ' + fmtN(lot.AREA_M2) + ' m² · ' + badge(lot.ESTADO) + '</div>' }];
  if (A) f.push({ k: 'ID_VENDEDOR', l: 'Vendedor', type: 'select', opts: so, req: 1, full: 1, onchange: async function (v, form) { setOpts(form, 'ID_CLIENTE', v ? await clientOpts(v) : []); } });
  f.push({ k: 'ID_CLIENTE', l: 'Cliente', type: 'select', opts: co, req: 1, full: 1 }, { k: 'nc', type: 'html', html: '<button type="button" class="btn btn-sm" data-nc>＋ Registrar cliente nuevo</button>' });
  return f.concat(extra);
}
async function sepForm(lot) {
  var key = uuid(), A = isAdmin();
  formModal({ title: 'Registrar separación', submitText: 'Separar lote', fields: await opFields(lot, [{ k: 'IMPORTE_SEPARACION', l: 'Importe de separación (' + lot.MONEDA + ')', type: 'number', req: 1 }, { k: 'dias', l: 'Vigencia (días)', type: 'number', help: 'Vacío = valor por defecto' }, { k: 'CONDICIONES', l: 'Condiciones', type: 'textarea', full: 1 }]),
    after: function (form) { clientBlock(A, form); }, onSubmit: async function (v) { v.ID_LOTE = lot.ID_LOTE; v.idempotencyKey = key; var r = await api('sepCreate', v); toast('Separación ' + r.CODIGO_SEPARACION + ' registrada. Vigencia hasta ' + fmtDate(r.VIGENCIA), 'ok'); if (CUR) CUR.reload(); } });
}
async function saleForm(lot) {
  var key = uuid(), A = isAdmin();
  formModal({ title: 'Registrar venta', submitText: 'Registrar venta', fields: await opFields(lot, [{ k: 'MODALIDAD', l: 'Modalidad', type: 'select', noEmpty: 1, opts: [{ v: 'CONTADO', l: 'Al contado' }, { v: 'CUOTAS', l: 'Por cuotas' }] }, { k: 'NUMERO_CUOTAS', l: 'N.º de cuotas (solo cuotas)', type: 'number' }, { k: 'MONTO_INICIAL', l: 'Pago inicial (solo cuotas)', type: 'number' }, { k: 'aviso', type: 'html', html: '<div class="small muted">El precio se toma del lote. Los pagos se registran con voucher y solo se acreditan al saldo cuando el administrador los aprueba.</div>' }]),
    after: function (form) { clientBlock(A, form); }, onSubmit: async function (v) { v.ID_LOTE = lot.ID_LOTE; v.idempotencyKey = key; var r = await api('saleCreate', v); toast('Venta ' + r.CODIGO_VENTA + ' registrada', 'ok'); if (CUR) CUR.reload(); } });
}
/* ---------------------------------------------------------------- vendedores/usuarios */
PAGES.vendedores = function (box) {
  CUR = ListView(box, {
    action: 'usersList', searchPh: 'Buscar usuario…', filters: '<select class="inp" data-f="rol" style="max-width:150px"><option value="">Todos</option><option value="VENDEDOR">Vendedores</option><option value="ADMIN">Administradores</option></select>', toolbar: '<button class="btn btn-primary" data-act="newuser">＋ Nuevo usuario</button>', params: function (b) { return { rol: fval(b, 'rol') }; },
    cols: [{ t: 'Nombre', f: function (r) { return '<b>' + esc(r.NOMBRE_COMPLETO) + '</b>'; } }, { t: 'Correo', k: 'CORREO' }, { t: 'Teléfono', k: 'TELEFONO' }, { t: 'Rol', f: function (r) { return badge(r.ROL); } }, { t: '% comisión', f: function (r) { return r.ROL === 'VENDEDOR' ? esc(r.PORCENTAJE_COMISION) + '%' : '—'; } }, { t: 'Informes', f: function (r) { return badge(r.RECIBE_INFORMES); } }, { t: 'Último acceso', f: function (r) { return esc(fmtDate(r.ULTIMO_ACCESO) || '—'); } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }],
    actions: function (r) { var a = [['Editar', 'edit'], [r.ESTADO === 'ACTIVO' ? 'Desactivar' : 'Activar', 'tog'], ['🔑 Clave', 'pwd']]; if (r.ROL === 'VENDEDOR') a.push(['📈 Informe', 'rep']); if (r.ID_USUARIO !== S.user.ID_USUARIO) a.push(['🗑 Eliminar', 'del', 'btn-danger']); return a; },
    on: { del: async function (r, c) { if (await delRow('userDelete', { id: r.ID_USUARIO }, 'al usuario ' + r.NOMBRE_COMPLETO, c, 'Si tiene clientes, ventas o pagos no se podrá eliminar: use «Desactivar». Su carpeta de Drive se conserva.')) S.sellers = null; }, edit: function (r) { userForm(r); }, rep: function (r) { S.repSeller = r.ID_USUARIO; route('control'); }, tog: async function (r, c) { try { await api('userToggle', { id: r.ID_USUARIO }); S.sellers = null; c.reload(); } catch (e) { fail(e); } }, pwd: async function (r) { if (!await ask({ title: 'Restablecer contraseña', msg: 'Se generará una contraseña temporal para ' + r.NOMBRE_COMPLETO + '. Deberá cambiarla al ingresar.', ok: 'Restablecer' })) return; try { var x = await api('userResetPassword', { id: r.ID_USUARIO }); tempPwd(r.NOMBRE_COMPLETO, x.tempPassword); } catch (e) { fail(e); } } }
  });
};
ACT.newuser = function () { userForm(null); };
function tempPwd(nombre, pw) { var m = modal({ title: 'Contraseña temporal', body: '<p>Entregue esta contraseña a <b>' + esc(nombre) + '</b> por un canal seguro. No se volverá a mostrar y deberá cambiarla al ingresar.</p><div class="card center" style="font-size:22px;font-family:monospace;letter-spacing:1px"><b id="tpw">' + esc(pw) + '</b></div>', foot: '<button class="btn" id="cp">Copiar</button><button class="btn btn-primary" id="ok">Listo</button>' }); $('#cp', m.el).onclick = function () { try { navigator.clipboard.writeText(pw); toast('Copiada', 'ok'); } catch (e) { toast('Seleccione y copie manualmente'); } }; $('#ok', m.el).onclick = m.close; }
function userForm(r) {
  formModal({ title: r ? 'Editar usuario' : 'Nuevo usuario', values: r || { ROL: 'VENDEDOR', PORCENTAJE_COMISION: 5, RECIBE_INFORMES: 'NO' }, fields: [{ k: 'NOMBRE_COMPLETO', l: 'Nombre completo', req: 1, full: 1 }, { k: 'CORREO', l: 'Correo', type: 'email', req: 1 }, { k: 'TELEFONO', l: 'Teléfono', type: 'tel' }, { k: 'ROL', l: 'Rol', type: 'select', noEmpty: 1, opts: ['VENDEDOR', 'ADMIN'] }, { k: 'PORCENTAJE_COMISION', l: '% de comisión (ventas futuras)', type: 'number', help: 'Las ventas ya registradas conservan su porcentaje histórico' }, { k: 'RECIBE_INFORMES', l: 'Puede recibir su propio informe (si la administración lo habilita)', type: 'checkbox', full: 1 }],
    onSubmit: async function (v) { if (r) v.ID_USUARIO = r.ID_USUARIO; var x = await api('userSave', v); S.sellers = null; if (CUR) CUR.reload(); if (x.tempPassword) tempPwd(v.NOMBRE_COMPLETO, x.tempPassword); else toast('Usuario guardado', 'ok'); } });
}
/* ---------------------------------------------------------------- clientes */
PAGES.clientes = async function (box) {
  var A = isAdmin(), so = A ? await sellersOpts(true) : [];
  CUR = ListView(box, {
    action: 'clientsList', searchPh: 'Buscar por nombre, DNI o teléfono…', filters: A ? fsel('vend', so, 'Todos los vendedores') : '', toolbar: '<button class="btn btn-primary" data-act="newcli">＋ Nuevo cliente</button>', params: function (b) { return { idVendedor: fval(b, 'vend') }; },
    cols: [{ t: 'Cliente', f: function (r) { return '<b>' + esc(r.NOMBRE_COMPLETO) + '</b>'; } }, { t: 'DNI', k: 'DNI' }, { t: 'Teléfono', f: function (r) { return r.TELEFONO ? '<a href="tel:' + esc(r.TELEFONO) + '" data-keep>' + esc(r.TELEFONO) + '</a>' : '—'; } }, { t: 'Correo', k: 'CORREO' }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR_NOMBRE' }] : []).concat([{ t: 'Registro', f: function (r) { return esc(fmtDate(r.FECHA_REGISTRO)); } }]),
    actions: function () { return [['Editar', 'edit'], ['＋ Actividad', 'act'], ['🗑 Eliminar', 'del', 'btn-danger']]; }, on: { edit: function (r) { clientForm(r); }, act: function (r) { activityForm(r); }, del: async function (r, c) {
      if (!isAdmin()) { delRow('clientDelete', { id: r.ID_CLIENTE }, 'al cliente ' + r.NOMBRE_COMPLETO, c, 'Solo es posible si no tiene separaciones, ventas ni pagos.'); return; }
      var pv; try { pv = await api('clientDeletePreview', { id: r.ID_CLIENTE }); } catch (e) { fail(e); return; }
      if (!pv.total) delRow('clientDelete', { id: r.ID_CLIENTE }, 'al cliente ' + r.NOMBRE_COMPLETO, c); else clientPurgeDialog(r, pv, c);
    } }
  });
};
ACT.newcli = function () { clientForm(null); };
/* Eliminación total de un cliente (solo administrador): muestra todo lo que se borrará y exige confirmación escrita */
function clientPurgeDialog(r, pv, c) {
  function li(n, t) { return n ? '<li><b>' + n + '</b> ' + esc(t) + '</li>' : ''; }
  var apr = pv.montoAprobado || { PEN: 0, USD: 0 }, block = pv.liquidacionesAutorizadas && pv.liquidacionesAutorizadas.length;
  var body = '<p>El cliente <b>' + esc(pv.cliente) + '</b> (DNI ' + esc(pv.dni) + ') tiene información vinculada. Se eliminará <b>todo</b>:</p><ul style="margin:0 0 10px;padding-left:20px;line-height:1.7">' +
    li(pv.separaciones, 'separación(es)') + li(pv.ventas, 'venta(s)') + li(pv.pagos, 'pago(s) / voucher(s)' + (pv.pagosAprobados ? ' — ' + pv.pagosAprobados + ' aprobado(s) por S/ ' + fmtN(apr.PEN) + (apr.USD ? ' y US$ ' + fmtN(apr.USD) : '') : '')) +
    li(pv.contratos, 'contrato(s)') + li(pv.comisiones, 'comisión(es) del vendedor no pagadas') + li(pv.actividades, 'actividad(es) del historial') + '<li>El registro del cliente</li></ul>' +
    (pv.lotes.length ? '<p>Lotes que volverán a <b>DISPONIBLE</b>: ' + esc(pv.lotes.join(', ')) + '</p>' : '') +
    (pv.comisionesPagadas ? '<p class="small muted">' + pv.comisionesPagadas + ' comisión(es) ya pagada(s) al vendedor se conservan, porque ese dinero sí se entregó.</p>' : '') +
    '<p class="small muted">Los archivos (vouchers y contratos) se envían a la papelera de Drive (recuperables 30 días). La acción queda registrada en Auditoría con el detalle. <b>No se puede deshacer.</b></p>' +
    (block ? '<p class="small muted">Hay comisiones de este cliente en liquidación(es) autorizada(s) aún no pagada(s) (' + esc(pv.liquidacionesAutorizadas.join(', ')) + '): se quitarán de la liquidación y su total se recalculará (si queda vacía, se anula).</p>' : '') +
      ('<label class="chk" style="margin:8px 0"><input type="checkbox" id="pg_ok"> Confirmo que el caso ya fue regularizado con el cliente (dinero devuelto) fuera del sistema.</label>' +
      '<label class="f">Motivo (queda en Auditoría)<input id="pg_mot" maxlength="300" placeholder="Ej.: desistió de la compra, se devolvió el dinero"></label>' +
      '<label class="f" style="margin-top:8px">Para confirmar escriba <b>ELIMINAR</b><input id="pg_txt" autocomplete="off" spellcheck="false"></label><div class="err" id="pg_err"></div>');
  var m = modal({ title: 'Eliminar cliente y todo lo vinculado', size: 'w', body: body, foot: '<button class="btn" id="pg_no">Cancelar</button><button class="btn btn-danger" id="pg_yes" disabled>' + ico('trash') + ' Eliminar todo</button>' });
  $('#pg_no', m.el).onclick = m.close;
  var y = $('#pg_yes', m.el), ok = $('#pg_ok', m.el), tx = $('#pg_txt', m.el);
  function chk() { y.disabled = !(ok.checked && tx.value.trim().toUpperCase() === 'ELIMINAR'); }
  ok.onchange = chk; tx.oninput = chk;
  y.onclick = async function () {
    y.disabled = true; $('#pg_err', m.el).textContent = '';
    try {
      var x = await api('clientPurge', { id: r.ID_CLIENTE, confirmacion: tx.value.trim(), motivo: $('#pg_mot', m.el).value.trim() });
      m.close(); toast('Cliente eliminado por completo' + (x.lotesLiberados && x.lotesLiberados.length ? '. Lotes liberados: ' + x.lotesLiberados.join(', ') : ''), 'ok'); if (c) c.reload();
    } catch (e) { $('#pg_err', m.el).textContent = e.message; chk(); }
  };
}
async function clientForm(r, cb) {
  var A = isAdmin(), so = A && !r ? await sellersOpts() : [], f = [{ k: 'NOMBRE_COMPLETO', l: 'Nombre completo', req: 1, full: 1 }, { k: 'DNI', l: 'DNI / documento', req: 1 }, { k: 'TELEFONO', l: 'Teléfono', type: 'tel' }, { k: 'CORREO', l: 'Correo', type: 'email' }, { k: 'DIRECCION', l: 'Dirección' }];
  if (A && !r) f.push({ k: 'ID_VENDEDOR', l: 'Vendedor', type: 'select', opts: so, req: 1 });
  f.push({ k: 'OBSERVACIONES', l: 'Observaciones', type: 'textarea', full: 1 });
  formModal({ title: r ? 'Editar cliente' : 'Nuevo cliente', values: r || {}, fields: f, onSubmit: async function (v) { if (r) v.ID_CLIENTE = r.ID_CLIENTE; var c = await api('clientSave', v); toast('Cliente guardado', 'ok'); if (cb) await cb(c); else if (CUR) CUR.reload(); } });
}
var ACT_TIPOS = [['CONTACTO', 'Contacto'], ['SEGUIMIENTO', 'Seguimiento'], ['CONSULTA', 'Consulta'], ['COTIZACION', 'Cotización'], ['NEGOCIACION', 'Negociación'], ['VISITA', 'Visita comercial'], ['REUNION', 'Reunión'], ['OBSERVACION', 'Observación']];
function activityForm(cli) {
  formModal({ title: 'Registrar actividad' + (cli ? ' · ' + cli.NOMBRE_COMPLETO : ''), fields: [{ k: 'tipo', l: 'Tipo', type: 'select', opts: ACT_TIPOS.map(function (x) { return { v: x[0], l: x[1] }; }), req: 1 }, { k: 'resultado', l: 'Resultado' }, { k: 'descripcion', l: 'Descripción', type: 'textarea', req: 1, full: 1 }],
    onSubmit: async function (v) { v.idCliente = cli ? cli.ID_CLIENTE : ''; if (cli && isAdmin()) v.idVendedor = cli.ID_VENDEDOR; await api('activitySave', v); toast('Actividad registrada', 'ok'); if (CUR) CUR.reload(); } });
}
/* ---------------------------------------------------------------- separaciones */
PAGES.separaciones = function (box) {
  var A = isAdmin();
  CUR = ListView(box, {
    action: 'sepList', searchPh: 'Buscar código, cliente o lote…', filters: '<select class="inp" data-f="estado" style="max-width:160px"><option value="">Todos</option><option>PENDIENTE</option><option>CONFIRMADA</option><option>CONVERTIDA</option><option>VENCIDA</option><option>ANULADA</option></select>', params: function (b) { return { estado: fval(b, 'estado') }; },
    cols: [{ t: 'Código', f: function (r) { return '<b>' + esc(r.CODIGO_SEPARACION) + '</b>'; } }, { t: 'Cliente', k: 'CLIENTE' }, { t: 'Lote', f: function (r) { return esc(r.PROYECTO) + ' · ' + esc(r.LOTE); } }, { t: 'Importe', f: function (r) { return money(r.IMPORTE_SEPARACION, r.MONEDA); } }, { t: 'Vigencia', f: function (r) { return esc(fmtDate(r.VIGENCIA)); } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []),
    actions: function (r) { var a = []; var act = r.ESTADO === 'PENDIENTE' || r.ESTADO === 'CONFIRMADA'; if (act) a.push(['🧾 Pagar', 'pay']); if (A && r.ESTADO === 'PENDIENTE') a.push(['Confirmar', 'conf', 'btn-ok']); if (act) a.push(['Anular', 'cancel', 'btn-danger']); if (A && (r.ESTADO === 'ANULADA' || r.ESTADO === 'VENCIDA')) a.push(['🗑 Eliminar', 'del', 'btn-danger']); return a; },
    on: { del: function (r, c) { delRow('sepDelete', { id: r.ID_SEPARACION }, 'la separación ' + r.CODIGO_SEPARACION, c); }, pay: function (r) { S.preset = { tipo: 'SEPARACION', id: r.ID_SEPARACION }; route('voucher'); }, conf: async function (r, c) { try { await api('sepConfirm', { id: r.ID_SEPARACION }); toast('Separación confirmada', 'ok'); c.reload(); } catch (e) { fail(e); } }, cancel: async function (r, c) { var m = await ask({ title: 'Anular separación', msg: 'El lote volverá a DISPONIBLE.', input: 'Motivo', danger: true, ok: 'Anular' }); if (!m) return; try { await api('sepCancel', { id: r.ID_SEPARACION, motivo: m }); c.reload(); } catch (e) { fail(e); } } }
  });
};
/* ---------------------------------------------------------------- ventas */
PAGES.ventas = function (box) {
  var A = isAdmin();
  CUR = ListView(box, {
    action: 'saleList', searchPh: 'Buscar código, cliente o lote…', filters: '<select class="inp" data-f="estado" style="max-width:150px"><option value="">Todas</option><option>ACTIVA</option><option>PAGADA</option><option>ANULADA</option></select>', params: function (b) { return { estado: fval(b, 'estado') }; },
    cols: [{ t: 'Código', f: function (r) { return '<b>' + esc(r.CODIGO_VENTA) + '</b>'; } }, { t: 'Cliente', k: 'CLIENTE' }, { t: 'Lote', f: function (r) { return esc(r.PROYECTO) + ' · ' + esc(r.LOTE); } }, { t: 'Total', f: function (r) { return money(r.PRECIO_TOTAL, r.MONEDA); } }, { t: 'Pagado (aprobado)', f: function (r) { return money(r.TOTAL_PAGADO_APROBADO, r.MONEDA); } }, { t: 'Saldo', f: function (r) { return '<b>' + money(r.SALDO_PENDIENTE, r.MONEDA) + '</b>'; } }, { t: 'Modalidad', k: 'MODALIDAD' }, { t: 'Estado', f: function (r) { return badge(r.ESTADO_VENTA); } }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []),
    actions: function (r) { var a = []; if (r.ESTADO_VENTA === 'ACTIVA') a.push(['🧾 Pagar', 'pay', 'btn-ok']); if (r.ESTADO_VENTA !== 'ANULADA') a.push(['📄 Contrato', 'ctr']); a.push(['Pagos', 'pays']); if (r.ESTADO_VENTA !== 'ANULADA') a.push(['🧾 Ticket PDF', 'ticket']); if (A && r.ESTADO_VENTA !== 'ANULADA') a.push(['Anular', 'cancel', 'btn-danger']); if (A && r.ESTADO_VENTA === 'ANULADA') a.push(['🗑 Eliminar', 'del', 'btn-danger']); return a; },
    on: { del: function (r, c) { delRow('saleDelete', { id: r.ID_VENTA }, 'la venta ' + r.CODIGO_VENTA, c, 'Solo ventas anuladas sin pagos ni contrato registrados.'); }, pay: function (r) { S.preset = { tipo: 'VENTA', id: r.ID_VENTA }; route('voucher'); }, pays: function (r) { salePayments(r); }, ticket: function (r) { saleTicketPdf(r.ID_VENTA); }, ctr: function (r) { contractForm(r); }, cancel: async function (r, c) { var m = await ask({ title: 'Anular venta ' + r.CODIGO_VENTA, msg: 'El lote volverá a DISPONIBLE y la comisión se anula. El historial de pagos se conserva.', input: 'Motivo', danger: true, ok: 'Anular venta' }); if (!m) return; try { var x = await api('saleCancel', { id: r.ID_VENTA, motivo: m }); toast(x.aviso, 'ok'); c.reload(); } catch (e) { fail(e); } } }
  });
};
async function salePayments(v) {
  var m = modal({ title: 'Pagos de ' + v.CODIGO_VENTA, size: 'w', body: '<div class="sk"></div>' });
  try { var r = await api('paymentsList', { idVenta: v.ID_VENTA, size: 100 }, true); m.body.innerHTML = r.rows.length ? '<div class="tw"><table class="tbl"><thead><tr><th>Fecha</th><th>Banco</th><th>Operación</th><th>Monto</th><th>Tipo</th><th>Estado</th></tr></thead><tbody>' + r.rows.map(function (p) { return '<tr><td data-label="Fecha">' + esc(fmtDate(p.FECHA_OPERACION)) + '</td><td data-label="Banco">' + esc(p.BANCO) + '</td><td data-label="Operación">' + esc(p.NUMERO_OPERACION) + '</td><td data-label="Monto">' + money(p.MONTO, p.MONEDA) + '</td><td data-label="Tipo">' + esc(p.TIPO_PAGO) + '</td><td data-label="Estado">' + badge(p.ESTADO_VALIDACION) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted">Aún no hay pagos registrados.</p>'; } catch (e) { m.body.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
}
function contractForm(v) {
  formModal({ title: 'Contrato de ' + v.CODIGO_VENTA, submitText: 'Subir contrato', fields: [{ k: 'file', l: 'Contrato (PDF)', type: 'file', accept: 'application/pdf', req: 1, full: 1 }, { k: 'observaciones', l: 'Observaciones', full: 1 }], onSubmit: async function (x) { var b = await fileToB64(x.file); await api('contractUpload', { idVenta: v.ID_VENTA, base64: b, observaciones: x.observaciones }); toast('Contrato registrado', 'ok'); } });
}
/* ---------------------------------------------------------------- visor de archivos privados */
/* Visor de PDF con PDF.js (dibuja las páginas en canvas): Chrome bloquea los PDF en iframe dentro de Apps Script */
var PDFJS_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/', _pdfjsP = null;
function loadJs(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('No se pudo cargar el visor de PDF (revise su conexión)')); }; document.head.appendChild(s); }); }
function loadPdfJs() {
  if (!_pdfjsP) _pdfjsP = loadJs(PDFJS_URL + 'pdf.min.js').then(function () { return loadJs(PDFJS_URL + 'pdf.worker.min.js').catch(function () {}); }).then(function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_URL + 'pdf.worker.min.js'; });
  _pdfjsP.catch(function () { _pdfjsP = null; });
  return _pdfjsP;
}
async function renderPdf(host, bytes) {
  await loadPdfJs();
  var doc = await window.pdfjsLib.getDocument({ data: bytes.slice() }).promise, max = Math.min(doc.numPages, 50);
  host.innerHTML = '';
  var w = Math.max(300, host.clientWidth - 24), dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (var i = 1; i <= max; i++) {
    if (!host.isConnected) return;
    var pg = await doc.getPage(i), sc = w / pg.getViewport({ scale: 1 }).width, vp = pg.getViewport({ scale: sc * dpr });
    var c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height); host.appendChild(c);
    await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
  }
  if (doc.numPages > max) host.insertAdjacentHTML('beforeend', '<p class="small muted center">Se muestran las primeras ' + max + ' de ' + doc.numPages + ' páginas. Descargue el PDF para verlo completo.</p>');
}
async function viewFile(tipo, id) {
  try {
    var f = await api('fileGet', { tipo: tipo, id: id }), bin = atob(f.base64), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([arr], { type: f.mime })), isImg = /^image\//.test(f.mime); var isAV = /^(video|audio)\//.test(f.mime), avK = /^audio/.test(f.mime) ? 'audio' : 'video';
    var m = modal({ title: f.nombre || 'Archivo', size: 'w', body: isAV ? plBox(avK, url, f.nombre) : isImg ? '<img src="' + url + '" style="max-width:100%;border-radius:10px" alt="">' : '<div class="pdfv" data-noico><div class="sk"></div><div class="sk"></div><div class="small muted center">Cargando documento…</div></div>', foot: '<a class="btn" data-keep download="' + esc(f.nombre) + '" href="' + url + '">⬇ Descargar</a>', onClose: function () { setTimeout(function () { URL.revokeObjectURL(url); }, 500); } }); if (isAV) plInit(m.el);
    if (!isAV && !isImg) { var pv = $('.pdfv', m.el); renderPdf(pv, arr).catch(function () { if (pv.isConnected) pv.innerHTML = '<div class="lv-empty"><b>No se pudo mostrar la vista previa</b><span>Use el botón «Descargar» para abrir el documento.</span></div>'; }); }
  } catch (e) { fail(e); }
}
/* ---------------------------------------------------------------- pagos y vouchers */
PAGES.pagos = function (box) {
  var A = isAdmin();
  CUR = ListView(box, {
    action: 'paymentsList', searchPh: 'Buscar operación, banco, cliente…', filters: '<select class="inp" data-f="estado" style="max-width:230px"><option value="">Todos los estados</option><option>PENDIENTE DE VALIDACIÓN</option><option>DUPLICADO POTENCIAL</option><option>OBSERVADO</option><option>APROBADO</option><option>RECHAZADO</option></select>', params: function (b) { return { estado: fval(b, 'estado') }; }, toolbar: A ? '' : '<button class="btn btn-primary" data-act="nav" data-r="voucher">📷 Nuevo voucher</button>',
    cols: [{ t: 'Registro', f: function (r) { return esc(fmtDate(r.FECHA_REGISTRO)); } }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []).concat([{ t: 'Cliente · Lote', f: function (r) { return esc(r.CLIENTE) + '<div class="small muted">' + esc(r.LOTE) + (r.CODIGO_VENTA ? ' · ' + esc(r.CODIGO_VENTA) : '') + '</div>'; } }, { t: 'Banco · Operación', f: function (r) { return esc(r.BANCO) + '<div class="small muted">' + esc(r.NUMERO_OPERACION) + (r.TIENE_QR ? ' · QR ✓' : '') + '</div>'; } }, { t: 'Monto', f: function (r) { return '<b>' + money(r.MONTO, r.MONEDA) + '</b><div class="small muted">' + esc(r.TIPO_PAGO) + '</div>'; } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO_VALIDACION) + (r.OBSERVACIONES ? '<div class="small muted">' + esc(r.OBSERVACIONES) + '</div>' : ''); } }]),
    actions: function (r) { var a = [['👁 Voucher', 'view']], e = r.ESTADO_VALIDACION; if (A) a.push([e === 'APROBADO' ? 'Revertir' : 'Revisar', 'rev', e === 'APROBADO' ? '' : 'btn-primary']); if (A ? e !== 'APROBADO' : (e === 'PENDIENTE DE VALIDACIÓN' || e === 'DUPLICADO POTENCIAL')) a.push(['🗑 Eliminar', 'del', 'btn-danger']); return a; },
    on: { view: function (r) { viewFile('COMPROBANTE', r.ID_COMPROBANTE); }, rev: function (r) { reviewDialog(r); }, del: function (r, c) { delRow('paymentDelete', { id: r.ID_PAGO }, 'el voucher ' + r.BANCO + ' op. ' + r.NUMERO_OPERACION + ' (' + money(r.MONTO, r.MONEDA) + ')', c, 'El archivo del voucher se enviará a la papelera de Drive.'); } }
  });
};
function reviewDialog(r) {
  var dup = r.ESTADO_VALIDACION === 'DUPLICADO POTENCIAL', ap = r.ESTADO_VALIDACION === 'APROBADO';
  var body = '<table class="tbl"><tbody><tr><td>Vendedor</td><td class="right">' + esc(r.VENDEDOR) + '</td></tr><tr><td>Cliente / Lote</td><td class="right">' + esc(r.CLIENTE) + ' · ' + esc(r.LOTE) + '</td></tr><tr><td>Banco / Operación</td><td class="right">' + esc(r.BANCO) + ' · ' + esc(r.NUMERO_OPERACION) + '</td></tr><tr><td>Fecha operación</td><td class="right">' + esc(fmtDate(r.FECHA_OPERACION)) + '</td></tr><tr><td>Monto</td><td class="right"><b>' + money(r.MONTO, r.MONEDA) + '</b> (' + esc(r.TIPO_PAGO) + ')</td></tr><tr><td>Estado</td><td class="right">' + badge(r.ESTADO_VALIDACION) + '</td></tr></tbody></table>' +
    (dup ? '<div class="card" style="border-color:var(--danger);margin-top:10px"><b>⚠ Posible duplicado</b><br><span class="small">Coincide con: ' + esc(r.DUPLICADO_DE || 'otro comprobante') + '. Verifique en su banco antes de aprobar.</span><label class="chk" style="margin-top:6px"><input type="checkbox" id="cd"> Verifiqué que NO es un pago duplicado</label></div>' : '') +
    '<div class="small muted" style="margin:10px 0">⚠ QR y OCR no prueban que el dinero ingresó al banco. Apruebe solo tras verificar el abono en su estado de cuenta.</div><label class="f">Observación' + (ap ? ' (obligatoria)' : ' (obligatoria para rechazar u observar)') + '<textarea id="ro" maxlength="500"></textarea></label><div class="err" id="re"></div>';
  var foot = ap ? '<button class="btn" data-v>👁 Voucher</button><button class="btn btn-danger" data-d="REVERTIR">Revertir aprobación</button>' : '<button class="btn" data-v>👁 Voucher</button><button class="btn btn-danger" data-d="RECHAZADO">Rechazar</button><button class="btn" data-d="OBSERVADO">Observar</button><button class="btn btn-ok" data-d="APROBADO">Aprobar</button>';
  var m = modal({ title: 'Revisar pago', body: body, foot: foot, size: 'w' });
  $('[data-v]', m.el).onclick = function () { viewFile('COMPROBANTE', r.ID_COMPROBANTE); };
  $$('[data-d]', m.el).forEach(function (b) {
    b.onclick = async function () {
      var d = b.dataset.d; $('#re', m.el).textContent = '';
      if (d === 'APROBADO' && !await ask({ title: 'Aprobar pago', html: 'Se acreditarán <b>' + money(r.MONTO, r.MONEDA) + '</b> al saldo de la operación.', ok: 'Sí, aprobar' })) return;
      try { var x = await api('voucherReview', { idPago: r.ID_PAGO, decision: d, observaciones: $('#ro', m.el).value.trim(), confirmarDuplicado: dup && $('#cd', m.el) && $('#cd', m.el).checked }); toast('Pago ' + x.estado.toLowerCase(), 'ok'); m.close(); if (CUR) CUR.reload(); } catch (e) { $('#re', m.el).textContent = e.message; }
    };
  });
}
/* ---------------------------------------------------------------- comisiones y liquidaciones */
PAGES.comisiones = function (box) {
  var A = isAdmin(), so = A ? [] : [];
  CUR = ListView(box, {
    action: 'commissionsList', searchPh: 'Buscar…', filters: '<select class="inp" data-f="estado" style="max-width:160px"><option value="">Todas</option><option>PENDIENTE</option><option>HABILITADA</option><option>PAGADA</option><option>ANULADA</option></select><select class="inp" data-f="moneda" style="max-width:110px"><option value="">Moneda</option><option>PEN</option><option>USD</option></select>', params: function (b) { return { estado: fval(b, 'estado'), moneda: fval(b, 'moneda') }; },
    toolbar: A ? '<button class="btn btn-primary hide" id="mkliq">Autorizar liquidación (0)</button>' : '', select: A ? function (r) { return r.ESTADO === 'HABILITADA' && !r.ID_LIQUIDACION; } : null, selKey: 'ID_COMISION',
    onSelect: function (sel) { var n = Object.keys(sel).length, b = $('#mkliq'); if (b) { b.classList.toggle('hide', !n); b.textContent = 'Autorizar liquidación (' + n + ')'; } },
    cols: [{ t: 'Venta', f: function (r) { return '<b>' + esc(r.CODIGO_VENTA) + '</b><div class="small muted">' + esc(r.LOTE) + '</div>'; } }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []).concat([{ t: 'Precio venta', f: function (r) { return money(r.PRECIO_TOTAL, r.MONEDA); } }, { t: '%', f: function (r) { return esc(r.PORCENTAJE) + '%'; } }, { t: 'Comisión', f: function (r) { return '<b>' + money(r.MONTO_COMISION, r.MONEDA) + '</b>'; } }, { t: 'Saldo de la venta', f: function (r) { return r.SALDO_VENTA === '' ? '—' : money(r.SALDO_VENTA, r.MONEDA); } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO) + (r.ID_LIQUIDACION ? '<div class="small muted">' + esc(r.ID_LIQUIDACION) + '</div>' : ''); } }])
  });
  if (A) setTimeout(function () { var b = $('#mkliq'); if (b) b.onclick = async function () { var sel = Object.keys(CUR.st.sel); var o = await ask({ title: 'Autorizar liquidación', msg: 'Se autorizará el pago de ' + sel.length + ' comisión(es) habilitadas. Debe ser de un solo vendedor y una sola moneda.', input: 'Observaciones (opcional)', req: false, ok: 'Autorizar' }); if (o === null) return; try { await api('liquidationCreate', { ids: sel, observaciones: o === true ? '' : o }); toast('Liquidación autorizada', 'ok'); CUR.st.sel = {}; CUR.reload(); b.classList.add('hide'); } catch (e) { fail(e); } }; }, 0);
};
PAGES.liquidaciones = function (box) {
  var A = isAdmin();
  CUR = ListView(box, {
    action: 'liquidationsList', searchPh: 'Buscar…',
    cols: [{ t: 'Liquidación', f: function (r) { return '<b>' + esc(r.ID_LIQUIDACION) + '</b>'; } }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []).concat([{ t: 'Total', f: function (r) { return '<b>' + money(r.TOTAL, r.MONEDA) + '</b>'; } }, { t: 'Comisiones', f: function (r) { return String(r.IDS_COMISIONES).split(',').length; } }, { t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA)); } }, { t: 'Pago', f: function (r) { return r.FECHA_PAGO ? esc(fmtDate(r.FECHA_PAGO)) + '<div class="small muted">' + esc(r.REFERENCIA_PAGO) + '</div>' : '—'; } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }]),
    actions: function (r) { return A && r.ESTADO === 'AUTORIZADA' ? [['Registrar pago', 'pay', 'btn-ok'], ['Anular', 'cancel', 'btn-danger']] : (A && r.ESTADO === 'ANULADA' ? [['🗑 Eliminar', 'del', 'btn-danger']] : []); },
    on: { del: function (r, c) { delRow('liquidationDelete', { id: r.ID_LIQUIDACION }, 'la liquidación ' + r.ID_LIQUIDACION, c); }, pay: async function (r, c) { var ref = await ask({ title: 'Registrar pago de liquidación', msg: 'Total: ' + money(r.TOTAL, r.MONEDA), input: 'Referencia del pago (n.º de transferencia, etc.)', ok: 'Marcar como pagada' }); if (!ref) return; try { await api('liquidationPay', { id: r.ID_LIQUIDACION, referencia: ref }); toast('Liquidación pagada', 'ok'); c.reload(); } catch (e) { fail(e); } }, cancel: async function (r, c) { if (!await ask({ title: 'Anular liquidación', msg: 'Las comisiones volverán a quedar habilitadas.', danger: true, ok: 'Anular' })) return; try { await api('liquidationCancel', { id: r.ID_LIQUIDACION }); c.reload(); } catch (e) { fail(e); } } }
  });
};
PAGES.contratos = function (box) {
  var A = isAdmin();
  CUR = ListView(box, { action: 'contractsList', searchPh: 'Buscar…', empty: 'Sin contratos. Súbalos desde Ventas → Contrato.', cols: [{ t: 'Venta', f: function (r) { return '<b>' + esc(r.CODIGO_VENTA) + '</b>'; } }, { t: 'Cliente', k: 'CLIENTE' }].concat(A ? [{ t: 'Vendedor', k: 'VENDEDOR' }] : []).concat([{ t: 'Archivo', k: 'NOMBRE_ARCHIVO' }, { t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA)); } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }]), actions: function () { var a = [['📄 Ver', 'view']]; if (A) a.push(['🗑 Eliminar', 'del', 'btn-danger']); return a; }, on: { view: function (r) { viewFile('CONTRATO', r.ID_CONTRATO); }, del: function (r, c) { delRow('contractDelete', { id: r.ID_CONTRATO }, 'el contrato de ' + r.CODIGO_VENTA, c, 'El PDF se enviará a la papelera de Drive.'); } } });
};
/* ---------------------------------------------------------------- multimedia y archivos */
var MEDIA_ACCEPT = 'image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime,video/x-m4v,video/ogg,audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/wav,audio/ogg,audio/flac,audio/opus,application/pdf';
function mediaRow(m) {
  var open = m.publico === 'SI' ? (m.view || m.url) : null;
  return '<tr><td data-label="Tipo">' + badge(m.tipo).replace('b-muted', 'b-info') + '</td><td data-label="Nombre">' + esc(m.nombre) + '<div class="small muted">' + esc(m.entidad) + ' · ' + esc(m.idEntidad) + '</div></td><td data-label="Visibilidad">' + (m.publico === 'SI' ? '🌐 Público' : '🔒 Privado') + '</td><td data-label="Fecha">' + esc(fmtDate(m.fecha)) + '</td></tr>';
}
async function mediaManager(te, id, title) {
  var m = modal({ title: 'Multimedia · ' + title, size: 'w', body: '<div class="sk"></div>', foot: '<button class="btn btn-primary" id="mm_up">＋ Agregar imagen o multimedia</button>' });
  async function load() {
    try {
      var r = await api('mediaList', { tipoEntidad: te, idEntidad: id, size: 100 }, true);
      m.body.innerHTML = r.rows.length ? '<div class="tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Nombre</th><th>Visibilidad</th><th>Acciones</th></tr></thead><tbody>' + r.rows.map(function (x, i) { return '<tr><td data-label="Tipo">' + esc(x.tipo) + '</td><td data-label="Nombre">' + esc(x.nombre) + '</td><td data-label="Visibilidad">' + (x.publico === 'SI' ? '🌐 Público' : '🔒 Privado') + '</td><td class="noL"><div class="acts"><button class="btn btn-sm" data-v="' + i + '">Ver</button><button class="btn btn-sm btn-danger" data-x="' + i + '">🗑 Eliminar</button></div></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted">Aún no hay fotos, videos, audios ni documentos.</p>';
      $$('[data-v]', m.body).forEach(function (b) { b.onclick = function () { openMedia(r.rows[Number(b.dataset.v)]); }; });
      $$('[data-x]', m.body).forEach(function (b) { b.onclick = function () { var x = r.rows[Number(b.dataset.x)]; delRow('mediaDelete', { id: x.id }, '«' + x.nombre + '»', { reload: load }, 'Si es un archivo subido, se enviará a la papelera de Drive.'); }; });
    } catch (e) { m.body.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
  }
  $('#mm_up', m.el).onclick = function () { mediaUploadForm(te, id, load); };
  load();
}
function openMedia(x) {
  if (x.publico === 'SI' && (x.url || x.stream || x.thumb) && /^(VIDEO|AUDIO|HLS|FOTO)$/.test(x.tipo)) { var m = modal({ title: x.nombre || 'Reproductor', size: 'w', body: x.tipo === 'FOTO' ? '<img src="' + esc(x.thumb || x.url) + '" style="max-width:100%;border-radius:10px" alt="">' : mediaHtml([x]) }); plInit(m.el); return; }
  if (x.publico === 'SI' && (x.view || x.url)) window.open(x.view || x.url, '_blank', 'noopener'); else viewFile('MULTIMEDIA', x.id);
}
function mediaUploadForm(te, id, cb) {
  formModal({
    title: 'Agregar multimedia', submitText: 'Agregar', after: function (form) { var t = form.elements.tipo, fl = form.elements.file.closest('label'), ul = form.elements.url.closest('label'), lt = $('.lt', ul), hp = $('.small', ul); function sync() { var u = t.value === 'FOTO' || t.value === 'HLS'; fl.hidden = u; lt.textContent = t.value === 'FOTO' ? 'Enlace (URL) de la imagen *' : t.value === 'HLS' ? 'Enlace (URL) .m3u8 *' : 'o enlace https (video, audio)'; form.elements.url.placeholder = t.value === 'FOTO' ? 'https://… .jpg / .png / .webp o enlace de Drive' : 'https://…'; if (hp) hp.textContent = t.value === 'FOTO' ? 'Pega el enlace de la imagen (se admite Google Drive compartido como «cualquiera con el enlace»).' : 'El streaming .m3u8 debe estar en un servidor externo con https y CORS permitido.'; } t.addEventListener('change', sync); sync(); }, fields: [{ k: 'tipo', l: 'Tipo', type: 'select', noEmpty: 1, opts: [{ v: 'FOTO', l: 'Imagen (por enlace URL)' }, { v: 'VIDEO', l: 'Video (MP4/MOV/WEBM, YouTube/Vimeo o enlace)' }, { v: 'AUDIO', l: 'Audio (MP3/M4A/AAC/WAV/OGG/FLAC o enlace)' }, { v: 'HLS', l: 'Streaming en vivo / HLS (.m3u8)' }, { v: 'PDF', l: 'Documento PDF' }, { v: 'PLANO', l: 'Plano (PDF o imagen)' }] }, { k: 'nombre', l: 'Nombre', full: 1 }, { k: 'file', l: 'Archivo (video, audio, PDF)', type: 'file', accept: MEDIA_ACCEPT, full: 1 }, { k: 'url', l: 'o enlace https (m3u8, video, audio, imagen)', type: 'url', full: 1, max: 800, help: 'El streaming .m3u8 debe estar en un servidor externo con https y CORS permitido.' }, { k: 'esPublico', l: 'Visible en la página pública', type: 'checkbox', def: 'SI' }],
    onSubmit: async function (v) {
      var p = { tipoEntidad: te, idEntidad: id, tipo: v.tipo, nombre: v.nombre, esPublico: v.esPublico };
      if (v.tipo === 'FOTO' || v.tipo === 'HLS') { if (!v.url) throw new Error(v.tipo === 'FOTO' ? 'Pega el enlace https de la imagen' : 'Pega el enlace .m3u8'); v.file = null; }
      if (v.file) { if (v.file.size > 14 * 1048576) throw new Error('El archivo supera 14 MB. Para videos grandes use un enlace externo.'); p.base64 = await fileToB64(v.file); p.mime = v.file.type; if (!p.nombre) p.nombre = v.file.name; }
      else if (v.url) p.url = v.tipo === 'FOTO' ? normImgUrl(v.url) : v.url; else throw new Error('Seleccione un archivo o ingrese un enlace');
      await api('mediaUpload', p); toast('Archivo subido', 'ok'); if (cb) cb();
    }
  });
}
PAGES.multimedia = function (box) {
  CUR = ListView(box, {
    action: 'mediaList', searchPh: 'Buscar archivo…', toolbar: '<button class="btn btn-primary" data-act="mediapick">＋ Agregar multimedia</button>', filters: '<select class="inp" data-f="tipo" style="max-width:160px"><option value="">Todos los tipos</option><option>FOTO</option><option>VIDEO</option><option>AUDIO</option><option>HLS</option><option>PDF</option><option>PLANO</option></select>', params: function (b) { return { tipo: fval(b, 'tipo') }; },
    cols: [{ t: 'Tipo', f: function (r) { return badge(r.tipo); } }, { t: 'Nombre', k: 'nombre' }, { t: 'Pertenece a', f: function (r) { return esc(r.entidad) + '<div class="small muted">' + esc(r.idEntidad) + '</div>'; } }, { t: 'Visibilidad', f: function (r) { return r.publico === 'SI' ? '🌐 Público' : '🔒 Privado'; } }, { t: 'Fecha', f: function (r) { return esc(fmtDate(r.fecha)); } }],
    actions: function () { return [['Ver', 'v'], ['🗑 Eliminar', 'x', 'btn-danger']]; },
    on: { v: function (r) { openMedia(r); }, x: function (r, c) { delRow('mediaDelete', { id: r.id }, '«' + r.nombre + '»', c, 'Si es un archivo subido, se enviará a la papelera de Drive.'); } }
  });
};
ACT.mediapick = function () {
  formModal({ title: '¿A qué pertenece el archivo?', submitText: 'Continuar', fields: [{ k: 'te', l: 'Tipo', type: 'select', noEmpty: 1, opts: [{ v: 'PROYECTO', l: 'Proyecto' }, { v: 'LOTE', l: 'Lote' }], onchange: fill }, { k: 'id', l: 'Registro', type: 'select', req: 1, full: 1, opts: [] }],
    after: function (f) { fill('PROYECTO', f); },
    onSubmit: async function (v) { var cur = CUR; mediaUploadForm(v.te, v.id, function () { if (cur) cur.reload(); }); } });
  async function fill(v, f) { f = f && f.elements ? f : $('.md form'); var te = f.elements.te.value; try { if (te === 'PROYECTO') setOpts(f, 'id', await projOpts()); else { var r = await api('lotsList', { size: 200 }, true); setOpts(f, 'id', r.rows.map(function (l) { return { v: l.ID_LOTE, l: l.PROYECTO_NOMBRE + ' · ' + l.CODIGO_LOTE }; })); } } catch (e) { fail(e); } }
};
PAGES.archivos = function (box) {
  CUR = ListView(box, {
    action: 'mediaList', searchPh: 'Buscar archivo…', params: function () { return { tipoEntidad: 'VENDEDOR', idEntidad: S.user.ID_USUARIO }; }, toolbar: '<button class="btn btn-primary" data-act="sellerup">＋ Subir archivo</button>', empty: 'Aún no ha subido archivos.',
    cols: [{ t: 'Nombre', k: 'nombre' }, { t: 'Tipo', k: 'tipo' }, { t: 'Carpeta', f: function (r) { return esc(r.subcarpeta || '—'); } }, { t: 'Fecha', f: function (r) { return esc(fmtDate(r.fecha)); } }], actions: function () { return [['Ver', 'v'], ['🗑 Eliminar', 'x', 'btn-danger']]; }, on: { v: function (r) { viewFile('MULTIMEDIA', r.id); }, x: function (r, c) { delRow('mediaDelete', { id: r.id }, '«' + r.nombre + '»', c, 'El archivo se enviará a la papelera de Drive.'); } }
  });
};
ACT.sellerup = function () {
  formModal({ title: 'Subir archivo a mi carpeta', submitText: 'Subir', fields: [{ k: 'subcarpeta', l: 'Carpeta', type: 'select', noEmpty: 1, opts: [{ v: 'DOCUMENTOS', l: 'Documentos' }, { v: 'IMAGENES', l: 'Imágenes' }, { v: 'OTROS', l: 'Otros' }] }, { k: 'nombre', l: 'Nombre' }, { k: 'file', l: 'Archivo (JPG, PNG, WEBP o PDF)', type: 'file', accept: 'image/jpeg,image/png,image/webp,application/pdf', req: 1, full: 1 }],
    onSubmit: async function (v) { if (v.file.size > 14 * 1048576) throw new Error('El archivo supera 14 MB'); var b = await fileToB64(v.file); await api('sellerUpload', { subcarpeta: v.subcarpeta, nombre: v.nombre || v.file.name, mime: v.file.type, base64: b }); toast('Archivo guardado en su carpeta privada', 'ok'); if (CUR) CUR.reload(); } });
};
/* ---------------------------------------------------------------- WhatsApp (admin) */
PAGES.whatsapp = function (box) {
  box.innerHTML = '<div class="tabs"><button class="tab on" data-t="c">Contactos</button><button class="tab" data-t="a">Asignaciones</button><button class="tab" data-t="i">Clics registrados</button></div><div id="wt"></div>';
  function show(t) {
    $$('.tab', box).forEach(function (b) { b.classList.toggle('on', b.dataset.t === t); }); var w = $('#wt');
    if (t === 'c') CUR = ListView(w, {
      action: 'waList', searchPh: 'Buscar contacto…', toolbar: '<button class="btn btn-primary" data-act="newwa">＋ Nuevo contacto</button>',
      cols: [{ t: 'Vendedor', f: function (r) { return '<b>' + esc(r.NOMBRE_VENDEDOR) + '</b>' + (r.ID_VENDEDOR === 'GENERAL' ? ' <span class="badge b-info">GENERAL</span>' : ''); } }, { t: 'WhatsApp', f: function (r) { return '+' + esc(r.CODIGO_PAIS) + ' ' + esc(r.NUMERO_WHATSAPP); } }, { t: 'Público', f: function (r) { return badge(r.ES_PUBLICO); } }, { t: 'Mensaje', f: function (r) { return '<span class="small">' + esc(r.MENSAJE_PREDETERMINADO || '(mensaje estándar)') + '</span>'; } }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }],
      actions: function (r) { return [['Editar', 'e'], [r.ESTADO === 'ACTIVO' ? 'Desactivar' : 'Activar', 't'], ['🗑 Eliminar', 'x', 'btn-danger']]; }, on: { x: function (r, c) { delRow('waDelete', { id: r.ID_CONTACTO }, 'el contacto ' + r.NOMBRE_VENDEDOR + ' (+' + r.CODIGO_PAIS + ' ' + r.NUMERO_WHATSAPP + ')', c); }, e: function (r) { waForm(r); }, t: async function (r, c) { try { await api('waToggle', { id: r.ID_CONTACTO }); c.reload(); } catch (e) { fail(e); } } }
    });
    if (t === 'a') w.innerHTML = '<div class="card"><h3>Asignación de vendedores</h3><p>Cada <b>lote</b> y <b>proyecto</b> puede tener un vendedor responsable. El botón de WhatsApp del catálogo público usa este orden:</p><ol><li>Vendedor activo asignado al lote (con contacto público activo).</li><li>Vendedor asignado al proyecto.</li><li>WhatsApp general de la inmobiliaria.</li><li>Si no hay contacto, el botón se oculta.</li></ol><button class="btn btn-primary" data-act="assign">👤 Asignar vendedor a proyectos / lotes</button></div>';
    if (t === 'i') CUR = ListView(w, { action: 'waInteractions', searchPh: 'Filtrar…', empty: 'Aún no hay clics registrados.', cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA_HORA)); } }, { t: 'Acción', k: 'TIPO_BOTON' }, { t: 'Proyecto', k: 'PROYECTO' }, { t: 'Lote', k: 'LOTE' }, { t: 'Vendedor', k: 'VENDEDOR' }, { t: 'Datos', f: function (r) { try { var d = r.DATOS ? JSON.parse(r.DATOS) : null; return d ? esc(d.nombre + ' · ' + d.telefono) : ''; } catch (e) { return ''; } } }] });
  }
  $$('.tab', box).forEach(function (b) { b.onclick = function () { show(b.dataset.t); }; }); show('c');
  box.insertAdjacentHTML('beforeend', '<p class="muted small">Los clics se registran como interacciones; no significan que el mensaje haya sido enviado ni leído.</p>');
};
ACT.newwa = function () { waForm(null); };
async function waForm(r) {
  var so = await sellersOpts(); so.unshift({ v: 'GENERAL', l: '🏢 WhatsApp general de la inmobiliaria' });
  formModal({ title: r ? 'Editar contacto WhatsApp' : 'Nuevo contacto WhatsApp', values: r || { CODIGO_PAIS: '51', ES_PUBLICO: 'SI' }, fields: [{ k: 'ID_VENDEDOR', l: 'Vendedor', type: 'select', opts: so, req: 1, full: 1 }, { k: 'NOMBRE_VENDEDOR', l: 'Nombre visible (solo contacto general)', full: 1 }, { k: 'CODIGO_PAIS', l: 'Código de país', req: 1, ph: '51' }, { k: 'NUMERO_WHATSAPP', l: 'Número (sin código)', type: 'tel', req: 1, ph: '987654321' }, { k: 'MENSAJE_PREDETERMINADO', l: 'Mensaje predeterminado', type: 'textarea', full: 1, max: 500, help: 'Variables: [NOMBRE_PROYECTO] [CODIGO_LOTE] [AREA] [PRECIO]. Vacío = mensaje estándar.' }, { k: 'ES_PUBLICO', l: 'Mostrar a los compradores (público)', type: 'checkbox', full: 1 }],
    onSubmit: async function (v) { if (r) v.ID_CONTACTO = r.ID_CONTACTO; await api('waSave', v); toast('Contacto guardado', 'ok'); if (CUR) CUR.reload(); } });
}
/* ---------------------------------------------------------------- control de vendedores e informes */
function repKpi(l, v, s) { return '<div class="kpi"><div class="l">' + esc(l) + '</div><div class="v" style="font-size:19px">' + v + '</div>' + (s ? '<div class="s">' + s + '</div>' : '') + '</div>'; }
PAGES.control = async function (box) {
  var so = await sellersOpts(true), po = await projOpts(), d0 = today().slice(0, 8) + '01', pre = S.repSeller || ''; S.repSeller = null;
  box.innerHTML = '<div class="card"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><label class="f">Vendedor<select id="rv"><option value="">Todos (consolidado)</option>' + optsHtml(so, pre) + '</select></label><label class="f">Desde<input type="date" id="rf" value="' + d0 + '"></label><label class="f">Hasta<input type="date" id="rt" value="' + today() + '"></label><label class="f">Proyecto<select id="rp"><option value="">Todos</option>' + optsHtml(po, '') + '</select></label><label class="f">Tipo de actividad<select id="ra"><option value="">Todos</option>' + ACT_TIPOS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).concat(['CLIENTE_REGISTRADO', 'SEPARACION_REGISTRADA', 'VENTA_REGISTRADA', 'VOUCHER_REGISTRADO', 'QR_ESCANEADO', 'PAGO_REPORTADO', 'PAGO_APROBADO', 'PAGO_RECHAZADO', 'CANCELACION', 'DOCUMENTO_CARGADO', 'CONTRATO_REGISTRADO', 'RECOMENDACION', 'COMPROMISO'].map(function (x) { return '<option>' + x + '</option>'; })).join('') + '</select></label></div><div class="row" style="margin-top:12px"><button class="btn btn-primary" id="rgo">🔍 Consultar</button><button class="btn" id="rpdf">📄 PDF</button><button class="btn" id="rxls">📊 Excel</button><button class="btn" id="rsend">✉️ Enviar por correo</button><button class="btn" id="rnote">📝 Registrar observación</button></div></div><div id="rep" style="margin-top:14px"></div>';
  function params() { return { idVendedor: $('#rv').value, from: $('#rf').value, to: $('#rt').value, idProyecto: $('#rp').value, tipo: $('#ra').value }; }
  async function run() {
    var out = $('#rep'); out.innerHTML = '<div class="sk"></div><div class="sk"></div>';
    try {
      var r = await api('report', params()), c = r.consolidado, vs = r.vendedores;
      var h = '<div class="muted small" style="margin-bottom:8px">Periodo ' + esc(r.rango.from) + ' al ' + esc(r.rango.to) + ' · ' + r.actividadesTotal + ' actividades · ' + vs.length + ' vendedor(es)</div><div class="kpis">' + repKpi('Actividades', c.actividades) + repKpi('Clientes registrados', c.clientesRegistrados) + repKpi('Clientes atendidos', c.clientesAtendidos) + repKpi('Seguimientos', c.seguimientos) + repKpi('Cotizaciones', c.cotizaciones) + repKpi('Visitas / reuniones', c.visitas) + repKpi('Separaciones', c.separaciones) + repKpi('Ventas', c.ventas) + repKpi('Importe vendido', 'S/ ' + fmtN(c.importeVendido.PEN), 'US$ ' + fmtN(c.importeVendido.USD)) + repKpi('Pagos aprobados', 'S/ ' + fmtN(c.pagosAprobadosMonto.PEN), 'US$ ' + fmtN(c.pagosAprobadosMonto.USD)) + repKpi('Pagos pendientes', c.pagosPendientes, 'S/ ' + fmtN(c.pagosPendientesMonto.PEN) + ' · US$ ' + fmtN(c.pagosPendientesMonto.USD)) + repKpi('Saldos de clientes', 'S/ ' + fmtN(c.saldosClientes.PEN), 'US$ ' + fmtN(c.saldosClientes.USD)) + repKpi('Comisiones habilitadas', 'S/ ' + fmtN(c.comisionesHabilitadas.PEN), 'US$ ' + fmtN(c.comisionesHabilitadas.USD)) + '</div>';
      if (vs.length > 1) h += '<div class="charts"><div class="card"><h3>Ventas y separaciones</h3><div class="chartbox"><canvas id="rc1"></canvas></div></div><div class="card"><h3>Actividades por vendedor</h3><div class="chartbox"><canvas id="rc2"></canvas></div></div></div>';
      h += '<div class="card" style="margin-top:14px"><h3>Detalle por vendedor</h3><div class="tw"><table class="tbl"><thead><tr><th>Indicador</th>' + vs.map(function (v) { return '<th>' + esc(v.nombre) + '</th>'; }).join('') + '<th>Consolidado</th></tr></thead><tbody>' + r.etiquetas.map(function (e) { function cell(m) { var x = m[e.k]; return e.tipo === 'n' ? x : 'S/ ' + fmtN(x.PEN) + '<br><span class="small muted">US$ ' + fmtN(x.USD) + '</span>'; } return '<tr><td data-label="Indicador"><b>' + esc(e.t) + '</b></td>' + vs.map(function (v) { return '<td data-label="' + esc(v.nombre) + '">' + cell(v.metricas) + '</td>'; }).join('') + '<td data-label="Consolidado">' + cell(c) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
      if (r.notas.length) h += '<div class="card" style="margin-top:14px"><h3>Observaciones administrativas</h3>' + r.notas.map(function (n) { return '<p><b>' + esc(n.tipo) + '</b> · ' + esc(fmtDate(n.fecha)) + ' · ' + esc(n.vendedor) + '<br>' + esc(n.texto) + '</p>'; }).join('') + '</div>';
      h += '<div class="card" style="margin-top:14px"><h3>Actividades cronológicas</h3>' + (r.actividades.length ? '<div class="tw"><table class="tbl"><thead><tr><th>Fecha</th><th>Vendedor</th><th>Tipo</th><th>Descripción</th><th>Origen</th></tr></thead><tbody>' + r.actividades.slice(-200).reverse().map(function (a) { return '<tr><td data-label="Fecha">' + esc(fmtDate(a.fecha)) + '</td><td data-label="Vendedor">' + esc(a.vendedor) + '</td><td data-label="Tipo">' + esc(a.tipo) + '</td><td data-label="Descripción">' + esc(a.descripcion) + '</td><td data-label="Origen">' + esc(a.origen) + '</td></tr>'; }).join('') + '</tbody></table></div>' + (r.actividadesTotal > 200 ? '<p class="small muted">Se muestran las 200 más recientes. El PDF/Excel incluye más.</p>' : '') : '<p class="muted">Sin actividades en el periodo.</p>') + '</div>';
      out.innerHTML = h;
      if (vs.length > 1) {
        mkChart('rc1', { type: 'bar', data: { labels: vs.map(function (v) { return v.nombre; }), datasets: [{ label: 'Ventas', data: vs.map(function (v) { return v.metricas.ventas; }), backgroundColor: '#6c5ce7' }, { label: 'Separaciones', data: vs.map(function (v) { return v.metricas.separaciones; }), backgroundColor: '#e9a23b' }] } });
        mkChart('rc2', { type: 'bar', data: { labels: vs.map(function (v) { return v.nombre; }), datasets: [{ label: 'Actividades', data: vs.map(function (v) { return v.metricas.actividades; }), backgroundColor: '#2a9d8f' }] }, options: { indexAxis: 'y' } });
      }
    } catch (e) { out.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
  }
  $('#rgo').onclick = run;
  $('#rpdf').onclick = async function () { try { var f = await api('reportPdf', params()); downloadB64(f.nombre, f.base64, 'application/pdf'); } catch (e) { fail(e); } };
  $('#rxls').onclick = async function () { try { var f = await api('reportXlsx', params()); downloadB64(f.nombre, f.base64, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'); } catch (e) { fail(e); } };
  $('#rsend').onclick = async function () { if (!await ask({ title: 'Enviar informe por correo', msg: 'Se enviará el informe consolidado a los administradores y, si está habilitado, a cada vendedor SOLO su propio informe (sin copias cruzadas).', ok: 'Enviar' })) return; try { var x = await api('reportSendNow', { from: $('#rf').value, to: $('#rt').value }); toast('Informes enviados: ' + x.enviados, 'ok'); } catch (e) { fail(e); } };
  $('#rnote').onclick = function () { formModal({ title: 'Observación administrativa', fields: [{ k: 'idVendedor', l: 'Vendedor', type: 'select', opts: so.filter(function (s) { return true; }), req: 1, full: 1 }, { k: 'tipo', l: 'Tipo', type: 'select', noEmpty: 1, opts: [{ v: 'RECOMENDACION', l: 'Recomendación' }, { v: 'COMPROMISO', l: 'Compromiso de mejora' }, { v: 'OBSERVACION_ADMIN', l: 'Observación' }] }, { k: 'texto', l: 'Detalle', type: 'textarea', req: 1, full: 1 }], onSubmit: async function (v) { await api('reportNote', v); toast('Observación registrada', 'ok'); run(); } }); };
  run();
};
PAGES.actividades = function (box) {
  CUR = ListView(box, {
    action: 'activitiesList', searchPh: 'Buscar actividad…', toolbar: '<button class="btn btn-primary" data-act="newact">＋ Registrar actividad</button><button class="btn" data-act="myrep">📄 Mi informe PDF</button>', filters: '<select class="inp" data-f="tipo" style="max-width:190px"><option value="">Todos los tipos</option>' + ACT_TIPOS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select><input type="date" class="inp" data-f="from" style="max-width:150px" title="Desde"><input type="date" class="inp" data-f="to" style="max-width:150px" title="Hasta">', params: function (b) { return { tipo: fval(b, 'tipo'), from: fval(b, 'from'), to: fval(b, 'to') }; },
    cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA_HORA)); } }, { t: 'Tipo', k: 'TIPO_ACTIVIDAD' }, { t: 'Descripción', k: 'DESCRIPCION' }, { t: 'Resultado', k: 'RESULTADO' }, { t: 'Origen', f: function (r) { return badge(r.ORIGEN_REGISTRO === 'MANUAL' ? 'MANUAL' : 'AUTOMATICO').replace('b-muted', 'b-info'); } }],
    actions: function (r) { return r.ORIGEN_REGISTRO === 'MANUAL' && ['RECOMENDACION', 'COMPROMISO', 'OBSERVACION_ADMIN'].indexOf(r.TIPO_ACTIVIDAD) < 0 ? [['🗑 Eliminar', 'del', 'btn-danger']] : []; },
    on: { del: function (r, c) { delRow('activityDelete', { id: r.ID_ACTIVIDAD }, 'esta actividad (' + r.TIPO_ACTIVIDAD + ')', c); } }
  });
};
ACT.myrep = async function () { try { var f = await api('reportPdf', { from: today().slice(0, 8) + '01', to: today() }); downloadB64(f.nombre, f.base64, 'application/pdf'); } catch (e) { fail(e); } };
ACT.newact = async function () {
  var co = await clientOpts(''), po = await projOpts();
  formModal({ title: 'Registrar actividad', fields: [{ k: 'tipo', l: 'Tipo', type: 'select', opts: ACT_TIPOS.map(function (x) { return { v: x[0], l: x[1] }; }), req: 1 }, { k: 'idCliente', l: 'Cliente (opcional)', type: 'select', opts: co }, { k: 'idProyecto', l: 'Proyecto (opcional)', type: 'select', opts: po }, { k: 'resultado', l: 'Resultado' }, { k: 'descripcion', l: 'Descripción', type: 'textarea', req: 1, full: 1 }], onSubmit: async function (v) { await api('activitySave', v); toast('Actividad registrada', 'ok'); if (CUR) CUR.reload(); } });
};
/* ---------------------------------------------------------------- lectura de voucher/boleta (QR + OCR) reutilizable */
async function voucherRead(file, say) {
  var mime = file.type || '';
  if (!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(mime)) throw new Error('Formato no permitido. Use JPG, PNG, WEBP o PDF.');
  var use = file, out = { mime: mime, qr: '', ocr: '', campos: {}, nota: '', name: file.name || 'voucher' };
  if (file.size > 8.5 * 1048576) { if (mime === 'application/pdf') throw new Error('El PDF supera 8,5 MB'); use = await imgToBlob(file, 2600, 0.92); out.mime = 'image/jpeg'; }
  out.b64 = await fileToB64(use);
  if (mime !== 'application/pdf') { say('Buscando código QR en la imagen…'); try { out.qr = await decodeQrFromFile(file); } catch (e) {} }
  say('Leyendo datos del comprobante (OCR)…');
  var r = null;
  try {
    var ob = out.b64, om = out.mime;
    if (mime !== 'application/pdf') { ob = await fileToB64(await imgToBlob(file, 1400, 0.72)); om = 'image/jpeg'; } else if (use.size > 1000000) throw new Error('skip');
    r = await api('ocrVoucher', { base64: ob, mime: om }, true);
  } catch (e) { r = null; }
  if (!r || !r.disponible || r.error) {
    if (mime === 'application/pdf') { out.nota = 'pdf'; return out; }
    try {
      say('Leyendo comprobante con el OCR del navegador… (la primera vez descarga el idioma)');
      var txt = await ocrLocal(file, function (m) { if (m.status === 'recognizing text') say('Leyendo comprobante… ' + Math.round((m.progress || 0) * 100) + '%'); });
      r = { texto: txt, campos: parseVoucherLocal(txt, await bankList()) };
    } catch (e) { out.nota = 'fail'; return out; }
  }
  out.ocr = String(r.texto || '').slice(0, 4000); out.campos = r.campos || {};
  return out;
}
/* ---------------------------------------------------------------- registro rápido (vendedor): cliente + lo que hizo + voucher/foto, en un solo formulario */
var RR_TIPOS = [['VISITA', 'Visita', 'pin'], ['CONTACTO', 'Llamada / contacto', 'phone'], ['SEGUIMIENTO', 'Seguimiento', 'activity'], ['COTIZACION', 'Cotización', 'receipt'], ['NEGOCIACION', 'Negociación', 'scale'], ['REUNION', 'Reunión', 'users'], ['SEPARAR', 'Separar lote', 'bookmark'], ['VENDER', 'Vender lote', 'tag']];
var RR_RES = ['Interesado', 'Pidió más información', 'Volver a contactar', 'Agendó una visita', 'Lo va a pensar', 'No interesado'];
var RR_TP = { INICIAL: 'Inicial', PARCIAL: 'Pago parcial', CUOTA: 'Cuota', FINAL: 'Pago total / final', SEPARACION: 'Separación' };
PAGES.registro = async function (box) {
  var cl = [], po = [], banks = [];
  try { var rr = await Promise.all([api('clientsLite', { idVendedor: '' }, true), projOpts(), bankList().catch(function () { return []; })]); cl = rr[0]; po = rr[1]; banks = rr[2]; }
  catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; return; }
  // opOut / vRes / actDone / fotoDone: lo ya guardado; si un paso falla, el reintento no lo repite
  var st = { modo: 'nuevo', tipo: '', mod: 'CONTADO', res: '', pago: 'NO', key: uuid(), vkey: uuid(), lots: [], v: null, foto: null, opOut: null, vRes: null, actDone: false, fotoDone: false };
  function cliOpts(q) { q = String(q || '').toLowerCase(); return cl.filter(function (c) { return !q || (c.nombre + ' ' + c.dni).toLowerCase().indexOf(q) >= 0; }).map(function (c) { return { v: c.id, l: c.nombre + ' · ' + c.dni }; }); }
  box.innerHTML = '<form class="rr" id="rrf" novalidate>' +
    '<div class="card"><p class="small muted" style="margin:0">Registre en un solo paso al cliente, lo que hizo con él y, si recibió un pago, la foto del voucher. La actividad queda guardada automáticamente en su historial.</p></div>' +
    '<div class="card"><div class="rr-st"><span>1</span><b>Cliente</b></div><div class="rr-ch two" data-g="modo" style="margin:10px 0"><button type="button" data-v="nuevo" class="on">' + ico('plus') + ' Cliente nuevo</button><button type="button" data-v="existe"' + (cl.length ? '' : ' disabled title="Aún no tiene clientes"') + '>' + ico('users') + ' Ya lo registré</button></div>' +
    '<div id="rr_new" class="grid"><label class="f full"><span class="lt">Nombre completo<span class="rq">*</span></span><input name="nombre" maxlength="120" autocomplete="off"></label><label class="f"><span class="lt">DNI / documento<span class="rq">*</span></span><input name="dni" maxlength="12" inputmode="numeric" autocomplete="off"></label><label class="f"><span class="lt">Celular</span><input name="tel" type="tel" maxlength="20" inputmode="tel"></label><label class="f full"><span class="lt">Correo</span><input name="mail" type="email" maxlength="120"></label><div class="full rr-hint hide" id="rr_dup"></div></div>' +
    '<div id="rr_old" class="grid hide"><label class="f"><span class="lt">Buscar</span><input id="rr_q" placeholder="Nombre o DNI" autocomplete="off"></label><label class="f"><span class="lt">Cliente<span class="rq">*</span></span><select name="cli"><option value="">— Seleccione —</option>' + optsHtml(cliOpts(''), '') + '</select></label></div></div>' +
    '<div class="card"><div class="rr-st"><span>2</span><b>¿Qué hizo con el cliente?</b></div><div class="rr-ch" data-g="tipo" style="margin-top:10px">' + RR_TIPOS.map(function (t) { return '<button type="button" data-v="' + t[0] + '">' + ico(t[2]) + ' ' + esc(t[1]) + '</button>'; }).join('') + '</div></div>' +
    '<div class="card hide" id="rr_det"></div><div class="card hide" id="rr_payc"></div>' +
    '<div class="err" id="rr_err" role="alert"></div><button class="btn btn-primary btn-lg" type="submit" id="rr_go">' + ico('save') + ' Guardar registro</button></form>';
  var F = $('#rrf', box), det = $('#rr_det', box), pc = $('#rr_payc', box), er = $('#rr_err', box);
  function pick(g, v) { $$('[data-g=' + g + '] button', box).forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); }); st[g] = v; }
  function sugF(el, val) { if (!el || !val || el.value) return false; el.value = val; el.classList.add('sug'); el.addEventListener('input', function () { el.classList.remove('sug'); }, { once: true }); return true; }
  function curLot() { var s = F.elements.lote; return s ? st.lots.filter(function (x) { return x.ID_LOTE === s.value; })[0] : null; }
  function lockTop() { $$('[data-g=modo] button, [data-g=tipo] button', box).forEach(function (b) { b.disabled = true; }); ['proy', 'lote', 'cli'].forEach(function (k) { if (F.elements[k]) F.elements[k].disabled = true; }); }
  $$('[data-g=modo] button', box).forEach(function (b) { b.onclick = function () { pick('modo', b.dataset.v); $('#rr_new', box).classList.toggle('hide', st.modo !== 'nuevo'); $('#rr_old', box).classList.toggle('hide', st.modo !== 'existe'); }; });
  $$('[data-g=tipo] button', box).forEach(function (b) { b.onclick = function () { pick('tipo', b.dataset.v); drawDet(); }; });
  $('#rr_q', box).addEventListener('input', function () { var s = F.elements.cli, cur = s.value, o = cliOpts(this.value); s.innerHTML = '<option value="">— Seleccione —</option>' + optsHtml(o, cur); if (o.length === 1) s.value = o[0].v; });
  function dupCli() { var d = F.elements.dni.value.trim().toUpperCase(); return d ? cl.filter(function (c) { return String(c.dni).toUpperCase() === d; })[0] : null; }
  F.elements.dni.addEventListener('input', function () { var c = dupCli(), h = $('#rr_dup', box); h.classList.toggle('hide', !c); if (c) h.innerHTML = 'Este DNI ya pertenece a su cliente <b>' + esc(c.nombre) + '</b>: se usará ese cliente.'; });
  function pickBtns(root) { $$('[data-pick]', root).forEach(function (b) { b.onclick = function () { $('#rr_' + b.dataset.pick, root).click(); }; }); }
  function drawDet() {
    var t = st.tipo, op = t === 'SEPARAR' || t === 'VENDER'; st.lots = []; st.mod = 'CONTADO'; st.res = ''; st.pago = 'NO'; st.v = null; st.foto = null; det.classList.remove('hide');
    var h = '<div class="rr-st"><span>3</span><b>' + (t === 'SEPARAR' ? 'Datos de la separación' : t === 'VENDER' ? 'Datos de la venta' : 'Detalle (opcional)') + '</b></div><div class="grid" style="margin-top:10px">' +
      '<label class="f full"><span class="lt">Proyecto' + (op ? '<span class="rq">*</span>' : ' de interés') + '</span><select name="proy"><option value="">— Seleccione —</option>' + optsHtml(po, '') + '</select></label>';
    if (op) h += '<label class="f full"><span class="lt">Lote<span class="rq">*</span></span><select name="lote" disabled><option value="">Primero elija el proyecto</option></select></label><div class="full rr-hint hide" id="rr_li"></div>';
    if (t === 'SEPARAR') h += '<label class="f"><span class="lt">Importe de separación<span class="rq">*</span></span><input name="imp" type="number" step="0.01" min="0.01" inputmode="decimal"></label><label class="f"><span class="lt">Días de vigencia</span><input name="dias" type="number" min="1" max="90" inputmode="numeric" placeholder="Por defecto"></label>';
    else if (t === 'VENDER') h += '<div class="full"><span class="lt" style="font-size:12px;font-weight:600">Modalidad</span><div class="rr-ch two" data-g="mod" style="margin-top:6px"><button type="button" data-v="CONTADO" class="on">Al contado</button><button type="button" data-v="CUOTAS">En cuotas</button></div></div><label class="f rr-cu hide"><span class="lt">N.º de cuotas<span class="rq">*</span></span><input name="cuotas" type="number" min="2" max="240" inputmode="numeric"></label><label class="f rr-cu hide"><span class="lt">Pago inicial</span><input name="ini" type="number" step="0.01" min="0" inputmode="decimal"></label>';
    else h += '<div class="full"><span class="lt" style="font-size:12px;font-weight:600">Resultado</span><div class="rr-ch" data-g="res" style="margin-top:6px">' + RR_RES.map(function (x) { return '<button type="button" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div></div><label class="f full"><span class="lt">Comentario</span><textarea name="com" maxlength="500" placeholder="Ej.: le interesa un lote en esquina, volver a llamar el lunes"></textarea></label>' +
      '<div class="full"><span class="lt" style="font-size:12px;font-weight:600">Foto (opcional)</span><div class="row" style="margin-top:6px"><button type="button" class="btn" data-pick="fcam">📸 Tomar foto</button><button type="button" class="btn" data-pick="fgal">🖼️ Galería</button><button type="button" class="btn btn-ghost hide" id="rr_fx">Quitar foto</button></div><input type="file" id="rr_fcam" accept="image/*" capture="environment" class="hide"><input type="file" id="rr_fgal" accept="image/*" class="hide"><div id="rr_fprev" style="margin-top:8px"></div><span class="small muted">Ej.: foto del terreno visitado o de un documento. Se guarda en su carpeta privada (Imágenes).</span></div>';
    det.innerHTML = h + '</div>';
    $$('[data-g=mod] button', det).forEach(function (b) { b.onclick = function () { pick('mod', b.dataset.v); $$('.rr-cu', det).forEach(function (x) { x.classList.toggle('hide', st.mod !== 'CUOTAS'); }); var vt = F.elements.vtipo; if (vt) vt.value = st.mod === 'CUOTAS' ? 'INICIAL' : 'FINAL'; }; });
    $$('[data-g=res] button', det).forEach(function (b) { b.onclick = function () { pick('res', st.res === b.dataset.v ? '' : b.dataset.v); }; });
    if (op) {
      F.elements.proy.addEventListener('change', loadLots);
      F.elements.lote.addEventListener('change', function () {
        var l = curLot(), i = $('#rr_li', det); i.classList.toggle('hide', !l);
        if (l) i.innerHTML = 'Lote <b>' + esc(l.CODIGO_LOTE) + '</b> · ' + fmtN(l.AREA_M2) + ' m² · Precio <b>' + money(l.PRECIO, l.MONEDA) + '</b>' + (l.ESTADO === 'SEPARADO' ? '<br>Este lote está separado: solo puede venderlo si la separación es suya y de este mismo cliente.' : '');
        var mo = $('#rr_vmon', pc); if (mo) mo.textContent = l ? l.MONEDA : '';
      });
    } else {
      pickBtns(det);
      ['fcam', 'fgal'].forEach(function (k) { $('#rr_' + k, det).onchange = async function (e) { var f = e.target.files[0]; e.target.value = ''; if (!f) return; try { var bl = await imgToBlob(f, 1800, 0.85); st.foto = { b64: await fileToB64(bl), name: f.name }; st.fotoDone = false; $('#rr_fprev', det).innerHTML = '<img class="vprev" alt="Foto" src="data:image/jpeg;base64,' + st.foto.b64 + '">'; $('#rr_fx', det).classList.remove('hide'); } catch (x) { fail(x); } }; });
      $('#rr_fx', det).onclick = function () { st.foto = null; $('#rr_fprev', det).innerHTML = ''; this.classList.add('hide'); };
    }
    drawPay(t, op);
    try { det.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
  }
  function drawPay(t, op) {
    if (!op) { pc.classList.add('hide'); pc.innerHTML = ''; return; }
    var tps = t === 'SEPARAR' ? ['SEPARACION'] : ['INICIAL', 'PARCIAL', 'CUOTA', 'FINAL'];
    pc.classList.remove('hide');
    pc.innerHTML = '<div class="rr-st"><span>4</span><b>¿Recibió un pago?</b></div><div class="rr-ch two" data-g="pago" style="margin:10px 0"><button type="button" data-v="NO" class="on">Todavía no</button><button type="button" data-v="SI">' + ico('receipt') + ' Sí, adjuntar voucher</button></div>' +
      '<div id="rr_pv" class="hide"><p class="small muted" style="margin:0 0 8px">Fotografíe el voucher o la boleta (BCP, BBVA, Interbank, Scotiabank, Banco de la Nación, cajas municipales, Yape, Plin…). El sistema lee el QR y los datos con OCR: <b>revíselos antes de guardar</b>. El pago se acredita solo cuando la administración lo valida.</p>' +
      '<div class="row"><button type="button" class="btn btn-primary" data-pick="vcam">📸 Fotografiar voucher</button><button type="button" class="btn" data-pick="vgal">🖼️ Galería</button><button type="button" class="btn" data-pick="vpdf">📄 PDF</button></div>' +
      '<input type="file" id="rr_vcam" accept="image/*" capture="environment" class="hide"><input type="file" id="rr_vgal" accept="image/*" class="hide"><input type="file" id="rr_vpdf" accept="application/pdf" class="hide">' +
      '<div id="rr_vprev" style="margin-top:10px"></div><div id="rr_vst" class="small muted" style="margin-top:6px"></div>' +
      '<div class="grid" style="margin-top:10px"><label class="f"><span class="lt">Tipo de pago<span class="rq">*</span></span><select name="vtipo">' + tps.map(function (x) { return '<option value="' + x + '"' + (x === 'FINAL' || x === 'SEPARACION' ? ' selected' : '') + '>' + RR_TP[x] + '</option>'; }).join('') + '</select></label>' +
      '<label class="f"><span class="lt">Banco / caja / app<span class="rq">*</span></span><input name="vbanco" list="rr_bl" maxlength="60" autocomplete="off"><datalist id="rr_bl">' + banks.map(function (b) { return '<option value="' + esc(b) + '">'; }).join('') + '</datalist></label>' +
      '<label class="f"><span class="lt">N.º de operación<span class="rq">*</span></span><input name="vnop" maxlength="40"></label><label class="f"><span class="lt">Fecha de la operación<span class="rq">*</span></span><input name="vfecha" type="date" max="' + today() + '"></label>' +
      '<label class="f"><span class="lt">Hora</span><input name="vhora" type="time"></label><label class="f"><span class="lt">Importe <span id="rr_vmon"></span><span class="rq">*</span></span><input name="vmonto" type="number" step="0.01" min="0.01" inputmode="decimal"></label>' +
      '<label class="f full"><span class="lt">Referencia (opcional)</span><input name="vref" maxlength="100"></label></div></div>';
    $$('[data-g=pago] button', pc).forEach(function (b) { b.onclick = function () { pick('pago', b.dataset.v); $('#rr_pv', pc).classList.toggle('hide', st.pago !== 'SI'); }; });
    pickBtns(pc);
    ['vcam', 'vgal', 'vpdf'].forEach(function (k) { $('#rr_' + k, pc).onchange = function (e) { var f = e.target.files[0]; e.target.value = ''; if (f) setVoucher(f); }; });
  }
  async function setVoucher(f) {
    var stx = $('#rr_vst', pc), pv = $('#rr_vprev', pc), el = F.elements;
    function say(t) { stx.textContent = t; }
    try {
      if (/^image\//.test(f.type) && !/^image\/(jpeg|png|webp)$/.test(f.type)) { var cb = await imgToBlob(f, 2600, 0.92); f = new File([cb], String(f.name || 'voucher').replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }); }
      st.v = null; st.vkey = uuid();
      $$('#rr_payc .sug', box).forEach(function (x) { x.value = ''; x.classList.remove('sug'); }); // limpia lo que sugirió una lectura anterior
      pv.innerHTML = f.type === 'application/pdf' ? '<div class="card">📄 ' + esc(f.name) + ' · ' + fmtN(f.size / 1024, 0) + ' KB</div>' : '<img class="vprev" alt="Voucher">';
      if (f.type !== 'application/pdf') { var rd = new FileReader(); rd.onload = function () { var im = $('img', pv); if (im) im.src = rd.result; }; rd.readAsDataURL(f); }
      var r = await voucherRead(f, say), c = r.campos || {}, n = 0, l = curLot(); st.v = r;
      [['vbanco', 'banco'], ['vnop', 'numeroOperacion'], ['vfecha', 'fecha'], ['vhora', 'hora'], ['vmonto', 'monto']].forEach(function (p) { if (sugF(el[p[0]], c[p[1]])) n++; });
      if (c.moneda && l && c.moneda !== l.MONEDA) toast('El OCR detectó ' + c.moneda + ' pero el lote está en ' + l.MONEDA + '. Verifique.', 'err');
      say((r.nota === 'pdf' ? 'La lectura automática solo funciona con imágenes (JPG, PNG, WEBP). Complete los datos manualmente.' : r.nota === 'fail' ? 'No se pudo leer el comprobante automáticamente. Complete los datos manualmente.' : n ? (c.perfil ? 'Comprobante de ' + c.perfil + ' detectado. ' : '') + 'Datos sugeridos (resaltados): verifíquelos antes de guardar.' : 'No se detectaron datos con claridad. Complete manualmente.') + (r.qr ? ' · QR leído' : ''));
    } catch (x) { st.v = null; pv.innerHTML = ''; say(''); fail(x); }
  }
  async function loadLots() {
    var s = F.elements.lote, pid = F.elements.proy.value, i = $('#rr_li', det); i.classList.add('hide'); st.lots = [];
    if (!pid) { s.disabled = true; s.innerHTML = '<option value="">Primero elija el proyecto</option>'; return; }
    s.disabled = true; s.innerHTML = '<option value="">Cargando lotes…</option>';
    try {
      var r = await api('lotsList', { idProyecto: pid, size: 200 }, true), ok = st.tipo === 'VENDER' ? ['DISPONIBLE', 'SEPARADO'] : ['DISPONIBLE'];
      if (s !== F.elements.lote || pid !== F.elements.proy.value) return;
      st.lots = r.rows.filter(function (l) { return ok.indexOf(l.ESTADO) >= 0; });
      s.innerHTML = st.lots.length ? '<option value="">— Seleccione el lote —</option>' + st.lots.map(function (l) { return '<option value="' + esc(l.ID_LOTE) + '">' + esc(l.CODIGO_LOTE) + ' · ' + fmtN(l.AREA_M2) + ' m² · ' + money(l.PRECIO, l.MONEDA) + (l.ESTADO === 'SEPARADO' ? ' · SEPARADO' : '') + '</option>'; }).join('') : '<option value="">No hay lotes ' + (st.tipo === 'VENDER' ? 'disponibles ni separados' : 'disponibles') + ' en este proyecto</option>';
      s.disabled = !st.lots.length;
    } catch (e) { s.innerHTML = '<option value="">No se pudieron cargar los lotes</option>'; fail(e); }
  }
  async function ensureCli() {
    var el = F.elements;
    if (st.modo === 'existe') { var c = cl.filter(function (x) { return x.id === el.cli.value; })[0]; return { id: c.id, nombre: c.nombre }; }
    var d = dupCli(); if (d) return { id: d.id, nombre: d.nombre };
    var r = await api('clientSave', { NOMBRE_COMPLETO: el.nombre.value.trim(), DNI: el.dni.value.trim().toUpperCase(), TELEFONO: el.tel.value.trim(), CORREO: el.mail.value.trim() });
    cl.push({ id: r.ID_CLIENTE, nombre: r.NOMBRE_COMPLETO, dni: r.DNI, idVendedor: r.ID_VENDEDOR }); // si un paso posterior falla, el reintento reutiliza este cliente
    return { id: r.ID_CLIENTE, nombre: r.NOMBRE_COMPLETO };
  }
  function done(t, cli, lot, out) {
    var lbl = t === 'SEPARAR' ? 'Separación ' + out.CODIGO_SEPARACION + ' registrada' : t === 'VENDER' ? 'Venta ' + out.CODIGO_VENTA + ' registrada' : 'Actividad registrada';
    var pay = out && (t === 'SEPARAR' ? { tipo: 'SEPARACION', id: out.ID_SEPARACION } : t === 'VENDER' ? { tipo: 'VENTA', id: out.ID_VENTA } : null), v = st.vRes, dup = v && v.duplicados && v.duplicados.length;
    toast(lbl, 'ok');
    box.innerHTML = '<div class="rr"><div class="card rr-ok"><span class="ic">' + ico('check') + '</span><h3>' + esc(lbl) + '</h3><p class="muted">Cliente: <b>' + esc(cli.nombre) + '</b>' + (lot ? '<br>Lote ' + esc(lot.CODIGO_LOTE) + ' · ' + esc(lot.PROYECTO_NOMBRE) + ' · ' + money(lot.PRECIO, lot.MONEDA) : '') + (t === 'SEPARAR' && out.VIGENCIA ? '<br>Vigente hasta ' + esc(fmtDate(out.VIGENCIA)) : '') + (t === 'SEPARAR' && out.ESTADO === 'PENDIENTE' ? '<br>Pendiente de confirmación del administrador.' : '') + (st.fotoDone ? '<br>Foto guardada en su carpeta (Imágenes).' : '') + '</p>' +
      (v ? '<p>Voucher registrado: ' + badge(v.estado) + '</p>' + (dup ? '<p class="err">Se detectaron coincidencias (' + esc(v.duplicados.map(function (d) { return d.motivo; }).join(', ')) + '). El administrador lo revisará.</p>' : '') + '<p class="small muted">El importe se acredita al saldo cuando el administrador valida el pago.</p>' : '') +
      '<div class="row" style="justify-content:center;margin-top:14px">' + (pay ? '<button class="btn btn-ok btn-lg" id="rr_pay">' + ico('receipt') + (v ? ' Registrar otro pago' : ' Registrar el pago ahora') + '</button>' : '') + '<button class="btn btn-primary btn-lg" id="rr_again">' + ico('plus') + ' Nuevo registro</button><button class="btn btn-lg" data-act="nav" data-r="' + (v ? 'pagos' : t === 'VENDER' ? 'ventas' : t === 'SEPARAR' ? 'separaciones' : 'actividades') + '">Ver historial</button></div></div></div>';
    if (pay) $('#rr_pay', box).onclick = function () { S.preset = pay; route('voucher'); };
    $('#rr_again', box).onclick = function () { route('registro'); };
  }
  F.onsubmit = async function (e) {
    e.preventDefault(); er.textContent = '';
    var t = st.tipo, el = F.elements, op = t === 'SEPARAR' || t === 'VENDER', lot = null, wantV = op && st.pago === 'SI';
    try {
      if (st.modo === 'existe') { if (!el.cli.value) throw new Error('Seleccione el cliente'); }
      else { if (!el.nombre.value.trim()) throw new Error('Ingrese el nombre del cliente'); if (!/^[0-9A-Za-z]{6,12}$/.test(el.dni.value.trim())) throw new Error('Ingrese un DNI o documento válido (6 a 12 caracteres, sin espacios)'); }
      if (!t) throw new Error('Elija qué hizo con el cliente (paso 2)');
      if (op) { lot = curLot(); if (!lot) throw new Error('Seleccione el proyecto y el lote'); }
      if (t === 'SEPARAR' && !st.opOut && !(num(el.imp.value) > 0)) throw new Error('Ingrese el importe de la separación');
      if (t === 'VENDER' && !st.opOut && st.mod === 'CUOTAS') { var nc = Math.round(num(el.cuotas.value)); if (nc < 2 || nc > 240) throw new Error('El número de cuotas debe estar entre 2 y 240'); }
      if (wantV) {
        if (!st.v) throw new Error('Adjunte la foto o el PDF del voucher (paso 4), o marque «Todavía no».');
        if (!el.vbanco.value.trim()) throw new Error('Indique el banco, caja o app del voucher');
        if (!el.vnop.value.trim()) throw new Error('Indique el número de operación del voucher');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(el.vfecha.value) || el.vfecha.value > today()) throw new Error('Indique una fecha de operación válida (no futura)');
        if (!(num(el.vmonto.value) > 0)) throw new Error('Indique el importe del voucher');
      }
    } catch (x) { er.textContent = x.message; return; }
    var btn = $('#rr_go', box); btn.disabled = true;
    try {
      var cli = await ensureCli(), out = st.opOut;
      if (op && !out) {
        if (t === 'SEPARAR') out = await api('sepCreate', { ID_CLIENTE: cli.id, ID_LOTE: lot.ID_LOTE, IMPORTE_SEPARACION: el.imp.value, dias: el.dias.value, idempotencyKey: st.key });
        else out = await api('saleCreate', { ID_CLIENTE: cli.id, ID_LOTE: lot.ID_LOTE, MODALIDAD: st.mod, NUMERO_CUOTAS: st.mod === 'CUOTAS' ? el.cuotas.value : '', MONTO_INICIAL: st.mod === 'CUOTAS' ? el.ini.value : '', idempotencyKey: st.key });
        st.opOut = out; lockTop();
      }
      if (wantV && !st.vRes) {
        st.vRes = await api('voucherSubmit', { idempotencyKey: st.vkey, tipoOperacion: t === 'SEPARAR' ? 'SEPARACION' : 'VENTA', idOperacion: t === 'SEPARAR' ? out.ID_SEPARACION : out.ID_VENTA, tipoPago: el.vtipo.value, banco: el.vbanco.value.trim(), numeroOperacion: el.vnop.value.trim(), fecha: el.vfecha.value, hora: el.vhora.value, monto: el.vmonto.value, moneda: lot.MONEDA, referencia: el.vref.value.trim(), qrContenido: st.v.qr, ocrTexto: st.v.ocr, base64: st.v.b64, nombreArchivo: st.v.name });
      }
      if (!op) {
        var lbl = RR_TIPOS.filter(function (x) { return x[0] === t; })[0][1];
        if (!st.actDone) {
          var pr = po.filter(function (o) { return o.v === el.proy.value; })[0], com = el.com.value.trim();
          var desc = lbl + ' con ' + cli.nombre + (pr ? ' · Proyecto: ' + pr.l : '') + (st.res ? ' · ' + st.res : '') + (com ? '. ' + com : '');
          await api('activitySave', { tipo: t, idCliente: cli.id, idProyecto: el.proy.value, resultado: st.res, descripcion: desc.slice(0, 600) });
          st.actDone = true; lockTop();
        }
        if (st.foto && !st.fotoDone) { await api('sellerUpload', { subcarpeta: 'IMAGENES', nombre: (lbl + ' - ' + cli.nombre + ' - ' + today()).slice(0, 100), mime: 'image/jpeg', base64: st.foto.b64 }); st.fotoDone = true; }
      }
      done(t, cli, lot, out);
    } catch (x) {
      var m = x.message || String(x);
      if (st.opOut) m = (t === 'SEPARAR' ? 'La separación ya quedó registrada' : 'La venta ya quedó registrada') + ', pero el voucher no: ' + m + ' Corrija los datos del voucher y vuelva a pulsar Guardar (o marque «Todavía no»).';
      else if (st.actDone) m = 'La actividad ya quedó registrada, pero la foto no se pudo subir: ' + m + ' Vuelva a pulsar Guardar o quite la foto.';
      er.textContent = m;
    } finally { btn.disabled = false; }
  };
};
PAGES.notificaciones = function (box) {
  box.innerHTML = '<div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><div><b>¿No llegan los correos?</b><div class="small muted">Envía un correo de prueba a tu propio correo y te mostramos qué está fallando.</div></div><button class="btn btn-primary" id="mtest">' + ico('mail') + ' Probar envío de correo</button></div><div id="mres"></div></div><div id="nlist"></div>';
  $('#mtest', box).onclick = async function () {
    var b = this, res = $('#mres', box); b.disabled = true; res.innerHTML = '<div class="sk" style="margin-top:12px"></div>';
    try {
      var d = await api('mailTest', {}), tips = [];
      if (!d.enviado) {
        if (/autoriz|permission|permiso|Authorization/i.test(d.error)) tips.push('Falta autorizar el envío de correos: en el editor de Apps Script ejecute la función <b>probarCorreo</b> y acepte los permisos.');
        if (/cuota|quota|limit/i.test(d.error)) tips.push('Se acabó la cuota diaria de correos de Google (100 al día en cuentas Gmail). Se renueva en 24 horas.');
        if (!tips.length) tips.push('Revise el mensaje de error. Si dice algo de permisos, ejecute <b>probarCorreo</b> en el editor.');
      }
      d.admins.forEach(function (a) { if (!a.activo || !a.valido) tips.push('El administrador <b>' + esc(a.nombre) + '</b> ' + (!a.valido ? 'no tiene un correo válido (' + esc(a.correo || 'vacío') + ')' : 'está inactivo') + ': no recibirá avisos.'); });
      res.innerHTML = '<div style="margin-top:12px;padding:14px;border-radius:14px;background:' + (d.enviado ? 'rgba(22,163,74,.1)' : 'rgba(220,38,38,.08)') + '">' +
        (d.enviado ? '<b style="color:#15803d">✔ Correo de prueba enviado a ' + esc(d.destino) + '.</b> Revise su bandeja de entrada y la carpeta de spam.' : '<b style="color:#b91c1c">✖ No se pudo enviar:</b> ' + esc(d.error)) +
        '<div class="small" style="margin-top:8px;line-height:1.7">Los correos salen desde la cuenta: <b>' + esc(d.ejecutaComo) + '</b>' + (d.cuota !== null ? ' · Correos disponibles hoy: <b>' + esc(d.cuota) + '</b>' : '') + ' · Envíos con error registrados: <b>' + esc(d.errores) + '</b>' + (d.ultimoError ? '<br>Último error: <i>' + esc(d.ultimoError) + '</i>' : '') + '</div>' +
        (tips.length ? '<ul class="small" style="margin:8px 0 0;padding-left:18px">' + tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    } catch (e) { res.innerHTML = '<div class="err" style="margin-top:12px">' + esc(e.message) + (/no válida/i.test(e.message) ? ' — El servidor aún tiene la versión anterior: reemplace Code.gs y Backend.gs y publique una nueva versión.' : '') + '</div>'; }
    finally { b.disabled = false; }
  };
  CUR = ListView($('#nlist', box), { action: 'notificationsList', searchPh: 'Buscar asunto o correo…', cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA_ENVIO)); } }, { t: 'Tipo', k: 'TIPO_OPERACION' }, { t: 'Destinatario', f: function (r) { return esc(r.CORREO_DESTINATARIO) + '<div class="small muted">' + esc(r.TIPO_DESTINATARIO) + '</div>'; } }, { t: 'Asunto', k: 'ASUNTO' }, { t: 'Estado', f: function (r) { return badge(r.ESTADO_ENVIO) + (r.ERROR_ENVIO ? '<div class="small err">' + esc(r.ERROR_ENVIO) + '</div>' : ''); } }, { t: 'Intentos', k: 'INTENTOS' }] });
};
/* ===== Contador de visitas: un identificador anónimo por navegador; la misma persona cuenta una sola vez */
function vflag(cc) { return /^[A-Z]{2}$/.test(cc || '') && cc !== 'ZZ' ? String.fromCodePoint(127397 + cc.charCodeAt(0), 127397 + cc.charCodeAt(1)) : '🌐'; }
function vcountry(cc) { try { return new Intl.DisplayNames(['es'], { type: 'region' }).of(cc); } catch (e) { return cc; } }
async function trackVisit() {
  try {
    if (S.user || S.token) return; // el personal del sistema no se cuenta
    var vid = store('vid'); if (!vid) { vid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)); store('vid', vid); }
    var day = today(); if (store('vidDay') === day) return; // ya se registró hoy desde este navegador
    var cc = '';
    try { var ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 3500); var r = await fetch('https://get.geojs.io/v1/ip/country.json', { signal: ctl.signal }); clearTimeout(tm); var j = await r.json(); cc = String(j.country || '').toUpperCase(); } catch (e) {}
    if (!/^[A-Z]{2}$/.test(cc)) { var m = String(navigator.language || '').match(/-([A-Za-z]{2})$/); cc = m ? m[1].toUpperCase() : ''; }
    await api('publicVisit', { vid: vid, cc: cc, pais: cc ? vcountry(cc) : '', movil: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '') }, true);
    store('vidDay', day);
  } catch (e) {}
}
KPI_ICO.unshift(['visit', 'globe'], ['país', 'globe'], ['celular', 'phone']);
PAGES.visitas = async function (box) {
  box.innerHTML = '<div class="kpis">' + '<div class="kpi"><div class="sk"></div></div>'.repeat(4) + '</div>';
  try {
    var d = await api('visitsStats', {});
    function k(l, v, s) { return '<div class="kpi"><div class="l">' + esc(l) + '</div><div class="v">' + v + '</div>' + (s ? '<div class="s">' + s + '</div>' : '') + '</div>'; }
    var max = Math.max.apply(null, d.paises.map(function (p) { return p.n; }).concat([1])), dmax = Math.max.apply(null, d.dias.map(function (x) { return x.n; }).concat([1]));
    var h = '<div class="card" style="margin-bottom:14px"><p class="small muted" style="margin:0">Se cuenta a cada <b>persona una sola vez</b> (por navegador), aunque entre varias veces. No se guarda la IP ni datos personales: solo el país y si usó celular o computadora. Las visitas del personal con sesión iniciada no se cuentan.</p></div>' +
      '<div class="kpis">' + k('Visitantes únicos', fmtN(d.unicos, 0), 'Total de personas') + k('Nuevos hoy', fmtN(d.nuevosHoy, 0), 'Activos hoy: ' + fmtN(d.activosHoy, 0)) + k('Nuevos (7 días)', fmtN(d.nuevos7, 0), '30 días: ' + fmtN(d.nuevos30, 0)) + k('Visitas totales', fmtN(d.visitasTotales, 0), 'Incluye regresos · celular ' + (d.unicos ? Math.round(d.movil * 100 / d.unicos) : 0) + '%') + '</div>' +
      '<div class="vis-g"><div class="card"><h3>Visitantes por país</h3>' + (d.paises.length ? '<div class="vis-l">' + d.paises.map(function (p) { return '<div class="vis-r"><span class="vis-f">' + vflag(p.cc) + '</span><span class="vis-n">' + esc(p.cc === 'ZZ' ? 'Desconocido' : (vcountry(p.cc) || p.pais)) + '</span><span class="vis-b"><i style="width:' + Math.max(3, Math.round(p.n * 100 / max)) + '%"></i></span><b>' + fmtN(p.n, 0) + '</b><span class="small muted">' + (d.unicos ? Math.round(p.n * 100 / d.unicos) : 0) + '%</span></div>'; }).join('') + '</div>' : '<p class="muted">Aún no hay visitas registradas.</p>') + '</div>' +
      '<div class="card"><h3>Nuevos visitantes (últimos 14 días)</h3><div class="vis-ch">' + d.dias.map(function (x) { return '<div class="vis-c" title="' + esc(x.d) + ': ' + x.n + '"><span>' + (x.n || '') + '</span><i style="height:' + Math.max(2, Math.round(x.n * 100 / dmax)) + '%"></i><small>' + esc(x.d.substr(8, 2)) + '</small></div>'; }).join('') + '</div></div></div>';
    box.innerHTML = h; CUR = { reload: function () { PAGES.visitas(box); } };
  } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
};
PAGES.auditoria = function (box) {
  CUR = ListView(box, { action: 'auditList', searchPh: 'Buscar acción, entidad, usuario…', size: 30, cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA_HORA)); } }, { t: 'Usuario', f: function (r) { return esc(r.ID_USUARIO || '—') + '<div class="small muted">' + esc(r.ROL) + '</div>'; } }, { t: 'Acción', f: function (r) { return '<b>' + esc(r.ACCION) + '</b>'; } }, { t: 'Entidad', f: function (r) { return esc(r.ENTIDAD) + '<div class="small muted">' + esc(r.ID_ENTIDAD) + '</div>'; } }, { t: 'Detalle', f: function (r) { return '<span class="small">' + esc(r.DETALLE) + '</span>'; } }, { t: 'Resultado', f: function (r) { return badge(r.RESULTADO); } }] });
};
/* ---------------------------------------------------------------- configuración */
var CFG_SEL = { SEPARACION_CONFIRMACION: ['AUTOMATICA', 'ADMIN'], CONSULTAS_LOTES_SEPARADOS: ['SI', 'NO'], CONSULTAS_LOTES_VENDIDOS: ['SI', 'NO'], CONSULTAS_LOTES_BLOQUEADOS: ['SI', 'NO'], INFORMES_VENDEDORES_HABILITADOS: ['SI', 'NO'], INFORME_DIARIO: ['SI', 'NO'], INFORME_SEMANAL: ['SI', 'NO'], INFORME_MENSUAL: ['SI', 'NO'] };
function keyRow(id, titulo, desc, ok, fin, estado, test) {
  return '<div class="keyr" data-k="' + id + '"><div class="row" style="justify-content:space-between;gap:8px"><div><b>' + esc(titulo) + '</b><div class="small muted">' + esc(desc) + '</div></div><span class="badge b-' + (ok ? 'ok' : 'muted') + '">' + (ok ? 'Configurada ····' + esc(fin) : 'Sin clave') + '</span></div>' + (estado ? '<div class="small muted" style="margin-top:4px">Estado: <b>' + esc(estado) + '</b></div>' : '') + '<form class="row keyf" style="margin-top:8px"><input class="inp grow" type="password" name="v" placeholder="' + (ok ? 'Pegue una clave nueva para reemplazarla' : 'Pegue la API Key') + '" autocomplete="off" spellcheck="false"><button class="btn btn-primary" type="submit">Guardar</button>' + (test ? '<button class="btn" type="button" data-t="1">🔌 Probar</button>' : '') + (ok ? '<button class="btn btn-danger" type="button" data-d="1">Quitar</button>' : '') + '</form></div>';
}
function bindKeys(box, sc) {
  var host = $('#keyc', box); if (!host) return;
  function draw(s) {
    host.innerHTML = '<h3>Claves de API</h3><p class="small muted">Se guardan cifradas por Google en Script Properties y <b>nunca se envían al navegador</b>: aquí solo se muestran los últimos 4 caracteres.</p>' +
      keyRow('GROQ_API_KEY', 'Groq (Centro de IA)', 'Clave que empieza con gsk_ — créala en console.groq.com/keys', s.groq, s.groqFin, s.groqEstado, true) +
      '<hr style="border:0;border-top:1px dashed var(--border);margin:14px 0">' + keyRow('OCR_API_KEY', 'OCR.space (lectura de vouchers)', 'Opcional: sin clave se usa el OCR integrado del navegador', s.ocr, s.ocrFin, '', false);
    $$('.keyr', host).forEach(function (r) {
      var k = r.dataset.k;
      $('.keyf', r).onsubmit = async function (e) { e.preventDefault(); var v = e.target.v.value.trim(); if (!v) return; try { await api('secretSave', { clave: k, valor: v }); toast('Clave guardada', 'ok'); await reload(); } catch (er) { fail(er); } };
      var t = $('[data-t]', r); if (t) t.onclick = async function () { t.disabled = true; try { var x = await api('aiTest'); toast('Groq conectado (' + x.modelos + ' modelos disponibles)', 'ok'); } catch (er) { fail(er); } t.disabled = false; await reload(); };
      var d = $('[data-d]', r); if (d) d.onclick = async function () { if (!await ask({ title: 'Quitar clave', msg: 'Se eliminará la clave guardada. Las funciones que dependen de ella dejarán de funcionar.', danger: true, ok: 'Quitar' })) return; try { await api('secretSave', { clave: k, borrar: true }); toast('Clave eliminada', 'ok'); await reload(); } catch (er) { fail(er); } };
    });
  }
  async function reload() { try { var c = await api('configGet'); draw(c.secretos); } catch (e) { fail(e); } }
  draw(sc);
}
PAGES.config = async function (box) {
  try {
    var c = await api('configGet'), bk = await api('banksList');
    var ev = {}; c.items.forEach(function (it) { ev[it.CLAVE] = it.VALOR; });
    var empCard = '<div class="card" style="margin-top:14px"><h3>Datos de la empresa (pie de la página pública)</h3><p class="small muted">Solo se muestra lo que completes. Genera confianza: razón social, RUC, contacto, redes y libro de reclamaciones.</p><form id="empf" class="grid">' + EMP_KEYS.map(function (k) { return '<label class="f' + (/URL_|DIRECCION|RAZON/.test(k) ? ' full' : '') + '"><span class="lt">' + esc(EMP_LBL[k]) + '</span><input name="' + k + '" value="' + esc(ev[k] || '') + '" maxlength="300"' + (/URL_/.test(k) ? ' type="url" placeholder="https://…"' : '') + '></label>'; }).join('') + '<div class="full row"><button class="btn btn-primary" type="submit">Guardar datos de la empresa</button></div></form></div>';
    box.innerHTML = avisoCard(ev) + brandCard(c) + pubColorCard(ev) + bannerCard(ev) + ubicCard(ev) + empCard + '<div class="card" style="margin-top:14px"><h3>Parámetros generales</h3><form id="cfgf" class="grid">' + c.items.filter(function (it) { return BRAND_KEYS.indexOf(it.CLAVE) < 0 && EMP_KEYS.indexOf(it.CLAVE) < 0 && PUB_KEYS.indexOf(it.CLAVE) < 0 && CAL_KEYS.indexOf(it.CLAVE) < 0 && BANNER_KEYS.indexOf(it.CLAVE) < 0 && UBIC_KEYS.indexOf(it.CLAVE) < 0 && AVISO_KEYS.indexOf(it.CLAVE) < 0; }).map(function (it) { var sel = CFG_SEL[it.CLAVE]; return '<label class="f ' + (sel ? '' : 'full') + '">' + esc(it.CLAVE.replace(/_/g, ' ')) + (sel ? '<select name="' + esc(it.CLAVE) + '">' + optsHtml(sel, it.VALOR) + '</select>' : '<input name="' + esc(it.CLAVE) + '" value="' + esc(it.VALOR) + '" maxlength="600">') + '<span class="small muted" style="font-weight:400">' + esc(it.DESCRIPCION) + '</span></label>'; }).join('') + '<div class="full row"><button class="btn btn-primary" type="submit">Guardar configuración</button></div></form></div>' +
      '<div class="card" style="margin-top:14px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Bancos</h3><button class="btn btn-sm btn-primary" id="bnew">＋ Banco</button></div><div id="bks" style="margin-top:8px"></div></div>' +
      '<div class="card" id="keyc" style="margin-top:14px"></div>';
    bindAviso(box); bindBrand(box, c); bindPubColors(box); bindBanner(box); bindUbic(box); bindKeys(box, c.secretos);
    $('#cfgf').onsubmit = async function (e) { e.preventDefault(); var v = {}; $$('input,select', e.target).forEach(function (x) { if (x.name) v[x.name] = x.value.trim(); }); try { await api('configSave', { values: v }); toast('Configuración guardada', 'ok'); } catch (er) { fail(er); } };
    $('#empf').onsubmit = async function (e) { e.preventDefault(); var v = {}; $$('input', e.target).forEach(function (x) { if (x.name) v[x.name] = x.value.trim(); }); try { await api('configSave', { values: v }); await refreshBrand(); toast('Datos de la empresa guardados', 'ok'); } catch (er) { fail(er); } };
    function drawBanks() { $('#bks').innerHTML = '<div class="row">' + bk.map(function (b, i) { return '<span class="badge b-' + (b.ESTADO === 'ACTIVO' ? 'ok' : 'muted') + '" style="cursor:pointer;padding:6px 12px" data-bi="' + i + '">' + esc(b.NOMBRE) + ' ✎</span>'; }).join('') + '</div>'; $$('[data-bi]').forEach(function (el) { el.onclick = function () { bankForm(bk[Number(el.dataset.bi)]); }; }); }
    function bankForm(b) { formModal({ title: b ? 'Editar banco' : 'Nuevo banco', values: b || {}, fields: [{ k: 'NOMBRE', l: 'Nombre', req: 1 }, { k: 'CODIGO', l: 'Código' }, { k: 'ESTADO', l: 'Estado', type: 'select', noEmpty: 1, opts: ['ACTIVO', 'INACTIVO'], def: 'ACTIVO' }],
        after: function (form, m) { if (!b) return; var x = document.createElement('button'); x.type = 'button'; x.className = 'btn btn-danger'; x.style.marginRight = 'auto'; x.innerHTML = ico('trash') + ' Eliminar'; var fd = m.foot.firstChild; fd.insertBefore(x, fd.firstChild); x.onclick = async function () { if (await delRow('bankDelete', { id: b.ID_BANCO }, 'el banco ' + b.NOMBRE, null, 'Los pagos ya registrados conservan el nombre del banco.')) { S.banks = null; m.close(); PAGES.config(box); } }; },
        onSubmit: async function (v) { if (b) v.ID_BANCO = b.ID_BANCO; await api('bankSave', v); S.banks = null; toast('Banco guardado', 'ok'); PAGES.config(box); } }); }
    drawBanks(); $('#bnew').onclick = function () { bankForm(null); };
  } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
};
/* ===== OCR integrado en el navegador (Tesseract.js, sin clave) ===== */
var TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js', _tw = null;
function loadScriptOnce(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('No se pudo cargar el motor OCR (revise su conexión)')); }; document.head.appendChild(s); }); }
async function ocrPrep(file) {
  var bmp = await createImageBitmap(file), w = 1700, sc = Math.min(2.2, w / bmp.width), cw = Math.round(bmp.width * sc), ch = Math.round(bmp.height * sc);
  if (ch > 5200) { sc = 5200 / bmp.height; cw = Math.round(bmp.width * sc); ch = 5200; }
  var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cw, ch); cx.drawImage(bmp, 0, 0, cw, ch);
  var im = cx.getImageData(0, 0, cw, ch), d = im.data;
  for (var i = 0; i < d.length; i += 4) { var g = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; g = Math.max(0, Math.min(255, (g - 128) * 1.35 + 128 + 12)); d[i] = d[i + 1] = d[i + 2] = g; }
  cx.putImageData(im, 0, 0);
  return await new Promise(function (r) { cv.toBlob(r, 'image/png'); });
}
async function ocrLocal(file, onp) {
  if (!window.Tesseract) await loadScriptOnce(TESS_URL);
  if (!_tw) _tw = await Tesseract.createWorker('spa', 1, { logger: function (m) { if (onp) onp(m); } });
  var r = await _tw.recognize(await ocrPrep(file));
  return (r && r.data && r.data.text) || '';
}
var VOUCHER_PROFILES = [
  { n: 'BCP', det: /\bbcp\b|banco de cr[eé]dito|yape\s*bcp/i, lab: 0 },
  { n: 'BBVA', det: /bbva|banco continental/i, lab: 1 },
  { n: 'Interbank', det: /interbank|\bibk\b/i, lab: 1 },
  { n: 'Scotiabank', det: /scotia/i, lab: 1 },
  { n: 'Banco de la Nación', det: /banco de la naci[oó]n|\bbn\b\s*(?:app|multired)|multired/i, lab: 1 },
  { n: 'BanBif', det: /banbif|banco interamericano/i, lab: 1 },
  { n: 'Mibanco', det: /mibanco/i, lab: 1 },
  { n: 'Banco Pichincha', det: /pichincha/i, lab: 1 },
  { n: 'Banco Falabella', det: /banco falabella|\bfalabella\b/i, lab: 1 },
  { n: 'Banco Ripley', det: /banco ripley|\bripley\b/i, lab: 1 },
  { n: 'Compartamos Banco', det: /compartamos/i, lab: 1 },
  { n: 'Crediscotia', det: /crediscotia/i, lab: 1 },
  { n: 'Santander', det: /santander/i, lab: 1 },
  { n: 'Citibank', det: /citibank|\bciti\b/i, lab: 1 },
  { n: 'GNB', det: /\bgnb\b/i, lab: 1 },
  { n: 'Agrobanco', det: /agrobanco/i, lab: 1 },
  { n: 'Caja', det: /caja\s+(?:municipal(?:\s+de\s+ahorro\s+y\s+cr[eé]dito)?(?:\s+de)?\s+)?(huancayo|arequipa|piura|cusco|trujillo|sullana|ica|tacna|del\s+santa|maynas|metropolitana|los\s+andes|paita|pisco|raiz|ra[ií]z)|\bcmac\b|\bcrac\b/i, lab: 1 },
  { n: 'Yape', det: /\byape(?:aste|ar|o)?\b/i, lab: 0 },
  { n: 'Plin', det: /\bplin\b/i, lab: 0 }
];
var VOUCHER_OP = [/n[uú]mero\s*de\s*operaci[oó]n/i, /c[oó]digo\s*de\s*operaci[oó]n/i, /n[°º.]?\s*(?:de\s*)?operaci[oó]n/i, /nro\.?\s*(?:de\s*)?(?:op\.?|operaci[oó]n|transacci[oó]n|movimiento|dep[oó]sito|constancia|referencia)/i, /n[uú]mero\s*de\s*(?:transacci[oó]n|referencia|constancia|movimiento|dep[oó]sito)/i, /c[oó]digo\s*de\s*(?:transacci[oó]n|referencia|constancia)/i, /operaci[oó]n/i, /transacci[oó]n/i, /referencia/i];
function parseVoucherLocal(text, banks) {
  var out = {}, t = String(text || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ');
  function amt(s) { s = String(s).replace(/\s/g, ''); var m = s.match(/^(.*?)([.,])(\d{2})$/); if (m) return parseFloat(m[1].replace(/[.,]/g, '') + '.' + m[3]); return parseFloat(s.replace(/[.,]/g, '')) || 0; }
  function p2(n) { return ('0' + n).slice(-2); }
  var prof = null; VOUCHER_PROFILES.forEach(function (p) { if (!prof && p.det.test(t)) prof = p; });
  var N = '([0-9]{1,3}(?:[.,\\s][0-9]{3})*(?:[.,][0-9]{2})|[0-9]+(?:[.,][0-9]{2})?)', C = '(S\\/\\.?|PEN|USD|US\\$|\\$)';
  function setAm(sym, num) { out.monto = amt(num); if (sym) out.moneda = /usd|us\$|\$/i.test(sym) ? 'USD' : 'PEN'; }
  var am = null;
  if (prof && prof.lab) { am = t.match(new RegExp('(?:importe|monto)(?:\\s+(?:total|transferido|enviado|pagado|depositado|de la operaci[oó]n|a transferir))?\\s*[:\\-]?\\s*' + C + '?\\s*' + N, 'i')); if (am && !am[2] && am[3] && !/\./.test(am[3]) && !/,/.test(am[3])) am = null; }
  if (am) setAm(am[1], am[2]);
  else { am = t.match(new RegExp(C + '\\s*' + N, 'i')); if (am) setAm(am[1], am[2]); else { var a2 = t.match(/\b([0-9]{1,3}(?:,[0-9]{3})*\.[0-9]{2})\b/); if (a2) out.monto = amt(a2[1]); } }
  for (var i = 0; i < VOUCHER_OP.length && !out.numeroOperacion; i++) {
    var m = t.match(new RegExp(VOUCHER_OP[i].source + '[^0-9A-Za-z]{0,10}((?=[A-Za-z\\-]*\\d)[A-Za-z0-9\\-]{5,})', 'i'));
    if (m) out.numeroOperacion = m[1];
  }
  var M = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12 };
  var d = t.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/), tx = t.match(/(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-z]*\.?\s*(?:de\s+|del\s+|,\s*)?(\d{4})/i), iso = t.match(/(\d{4})[\/\-](\d{2})[\/\-](\d{2})/);
  if (d) out.fecha = d[3] + '-' + p2(d[2]) + '-' + p2(d[1]); else if (tx) out.fecha = tx[3] + '-' + p2(M[tx[2].toLowerCase()]) + '-' + p2(tx[1]); else if (iso) out.fecha = iso[1] + '-' + iso[2] + '-' + iso[3];
  var h = t.match(/\b(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])\.?\s?m\b/i);
  if (h) out.hora = p2(parseInt(h[1], 10) % 12 + (/p/i.test(h[3]) ? 12 : 0)) + ':' + h[2];
  else { var h2 = t.match(/\b(\d{1,2}):(\d{2})(?::\d{2})?\b/); if (h2) out.hora = p2(h2[1]) + ':' + h2[2]; }
  if (prof) {
    out.perfil = prof.n; var nm = prof.n;
    if (prof.n === 'Caja') { var cj = t.match(prof.det); nm = cj && cj[1] ? 'Caja ' + cj[1].replace(/\b\w/g, function (c) { return c.toUpperCase(); }) : 'Caja Municipal'; out.perfil = nm; }
    var key = prof.n === 'Caja' ? nm.toLowerCase() : prof.n.toLowerCase(), found = '';
    (banks || []).forEach(function (b) { var l = String(b).toLowerCase(); if (!found && b !== 'Otro' && (l === key || l.indexOf(key) >= 0 || key.indexOf(l) >= 0 || (prof.n === 'BCP' && /bcp|cr[eé]dito/.test(l)))) found = b; });
    out.banco = found || nm;
  } else { var low = t.toLowerCase(); (banks || []).forEach(function (b) { if (!out.banco && b && b !== 'Otro' && low.indexOf(String(b).toLowerCase()) >= 0) out.banco = b; }); }
  return out;
}
/* ---------------------------------------------------------------- escaneo de vouchers (QR / foto / OCR) */
function loadImg(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('No se pudo abrir la imagen')); }; i.src = src; }); }
async function imgToBlob(file, maxDim, q) {
  var url = URL.createObjectURL(file);
  try { var im = await loadImg(url), sc = Math.min(1, maxDim / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return await new Promise(function (r) { c.toBlob(r, 'image/jpeg', q); }); } finally { URL.revokeObjectURL(url); }
}
async function decodeQrFromFile(file) {
  var url = URL.createObjectURL(file);
  try {
    var im = await loadImg(url), dims = [1400, 900, 2000];
    for (var k = 0; k < dims.length; k++) {
      var sc = Math.min(1, dims[k] / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
      var ctx = c.getContext('2d'); ctx.drawImage(im, 0, 0, c.width, c.height);
      if ('BarcodeDetector' in window) { try { var bd = new BarcodeDetector({ formats: ['qr_code'] }), r = await bd.detect(c); if (r && r.length) return r[0].rawValue; } catch (e) {} }
      if (window.jsQR) { var d = ctx.getImageData(0, 0, c.width, c.height), q = jsQR(d.data, d.width, d.height, { inversionAttempts: 'attemptBoth' }); if (q && q.data) return q.data; }
    }
    return '';
  } finally { URL.revokeObjectURL(url); }
}
PAGES.voucher = async function (box) {
  var V = { file: null, b64: '', mime: '', qr: '', ocr: '', idem: uuid(), ops: [] }, stream = null, scanning = false;
  S.cleanup = function () { stopCam(); };
  try { V.ops = await api('operationsLite', {}); } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; return; }
  var banks = []; try { banks = await bankList(); } catch (e) {}
  box.innerHTML = '<div class="card"><h3>1. Capture el comprobante</h3><div class="row"><button class="btn btn-primary btn-lg" id="vqr">📷 Escanear QR</button><button class="btn btn-lg" id="vph">📸 Fotografiar voucher</button><button class="btn btn-lg" id="vga">🖼️ Galería</button><button class="btn btn-lg" id="vpd">📄 Adjuntar PDF</button></div>' +
    '<input type="file" id="fph" accept="image/*" capture="environment" class="hide"><input type="file" id="fga" accept="image/jpeg,image/png,image/webp" class="hide"><input type="file" id="fpd" accept="application/pdf" class="hide">' +
    '<div id="vcam" class="hide" style="margin-top:12px"><video id="vvid" class="qrv" playsinline muted></video><div class="row" style="margin-top:8px"><span class="muted small grow">Apunte al código QR del voucher…</span><button class="btn btn-danger" id="vstop">Cerrar cámara</button></div></div><div id="vprev" style="margin-top:12px"></div><div id="vstat" class="small muted" style="margin-top:6px"></div></div>' +
    '<div class="card" style="margin-top:12px"><h3>2. Verifique y complete los datos</h3><p class="small muted">El QR y el OCR solo sugieren datos y <b>no confirman que el dinero ingresó al banco</b>. Revise cada campo; el archivo de respaldo es obligatorio. Si la lectura falla, complete manualmente.</p><form id="vf" class="grid"><label class="f full">Venta o separación *<select name="op" required><option value="">— Seleccione la operación —</option>' + V.ops.map(function (o) { return '<option value="' + o.tipo + '|' + esc(o.id) + '">' + (o.tipo === 'VENTA' ? 'Venta ' : 'Separación ') + esc(o.codigo) + ' · ' + esc(o.cliente) + ' · ' + esc(o.lote) + ' · ' + (o.tipo === 'VENTA' ? 'saldo ' : 'importe ') + money(o.saldo, o.moneda) + '</option>'; }).join('') + '</select></label><div class="full small muted" id="vsum"></div>' +
    '<label class="f">Tipo de pago *<select name="tipoPago" required><option value="">—</option></select></label><label class="f">Banco *<input name="banco" list="bl" required maxlength="60" autocomplete="off"><datalist id="bl">' + banks.map(function (b) { return '<option value="' + esc(b) + '">'; }).join('') + '</datalist></label><label class="f">N.º de operación *<input name="numeroOperacion" required maxlength="40" inputmode="text"></label><label class="f">Fecha de la operación *<input name="fecha" type="date" required max="' + today() + '"></label><label class="f">Hora<input name="hora" type="time"></label><label class="f">Importe *<input name="monto" type="number" step="0.01" min="0.01" inputmode="decimal" required></label><label class="f">Moneda<input name="moneda" readonly></label><label class="f">Referencia (opcional)<input name="referencia" maxlength="100"></label><div class="full small" id="vqrinfo"></div><div class="err full" id="verr"></div><div class="full row"><button class="btn btn-ok btn-lg grow" type="submit">✅ Registrar voucher</button></div></form></div>';
  var F = $('#vf'), moneda = '';
  function opSel() { var v = F.op.value; if (!v) return null; var p = v.split('|'); return V.ops.filter(function (o) { return o.tipo === p[0] && o.id === p[1]; })[0]; }
  function onOp() {
    var o = opSel(), tp = F.tipoPago; tp.innerHTML = '<option value="">—</option>' + (o ? (o.tipo === 'VENTA' ? ['INICIAL', 'PARCIAL', 'CUOTA', 'FINAL'] : ['SEPARACION']) : []).map(function (x) { return '<option>' + x + '</option>'; }).join('');
    if (o && o.tipo === 'SEPARACION') tp.value = 'SEPARACION'; F.moneda.value = o ? o.moneda : ''; moneda = o ? o.moneda : '';
    $('#vsum').innerHTML = o ? 'Proyecto: <b>' + esc(o.proyecto) + '</b> · Lote: <b>' + esc(o.lote) + '</b> · Cliente: <b>' + esc(o.cliente) + '</b>' : '';
  }
  F.op.addEventListener('change', onOp);
  if (S.preset) { F.op.value = S.preset.tipo + '|' + S.preset.id; S.preset = null; onOp(); }
  function sug(name, val) { var el = F.elements[name]; if (!el || !val || el.value) return false; el.value = val; el.classList.add('sug'); el.addEventListener('input', function () { el.classList.remove('sug'); }, { once: true }); return true; }
  function qrInfo() { $('#vqrinfo').innerHTML = V.qr ? '<span class="badge b-ok">QR leído</span> <span class="muted">' + esc(V.qr.length > 140 ? V.qr.slice(0, 140) + '…' : V.qr) + '</span>' : ''; }
  async function setFile(file) {
    var mime = file.type || ''; if (!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(mime)) { toast('Formato no permitido. Use JPG, PNG, WEBP o PDF.', 'err'); return; }
    var use = file, st = $('#vstat'); V.ocr = '';
    if (file.size > 8.5 * 1048576) { if (mime === 'application/pdf') { toast('El PDF supera 8,5 MB', 'err'); return; } use = await imgToBlob(file, 2600, 0.92); mime = 'image/jpeg'; st.textContent = 'La imagen era muy pesada: se guardará una versión optimizada.'; }
    V.file = file; V.b64 = await fileToB64(use); V.mime = mime; V.fname = file.name;
    var pv = $('#vprev'); pv.innerHTML = mime === 'application/pdf' ? '<div class="card">📄 ' + esc(file.name) + ' · ' + fmtN(file.size / 1024, 0) + ' KB</div>' : '<img class="vprev" alt="Vista previa">';
    if (mime !== 'application/pdf') $('img', pv).src = 'data:' + mime + ';base64,' + V.b64;
    if (mime !== 'application/pdf' && !V.qr) { st.textContent = 'Buscando código QR en la imagen…'; try { var q = await decodeQrFromFile(file); if (q) { V.qr = q; qrInfo(); toast('QR leído correctamente', 'ok'); } } catch (e) {} }
    if (V.qr) qrInfo();
    st.textContent = 'Leyendo datos del comprobante (OCR)…';
    var r = null;
    try { var ob = V.b64, om = mime; if (mime !== 'application/pdf') { var sm = await imgToBlob(file, 1400, 0.72); ob = await fileToB64(sm); om = 'image/jpeg'; } else if (use.size > 1000000) throw new Error('skip'); r = await api('ocrVoucher', { base64: ob, mime: om }, true); } catch (e) { r = null; }
    if (!r || !r.disponible || r.error) {
      if (mime === 'application/pdf') { st.textContent = 'La lectura automática solo funciona con imágenes (JPG, PNG, WEBP). Complete los datos manualmente.'; return; }
      try {
        st.textContent = 'Leyendo comprobante con el OCR del navegador… (la primera vez descarga el idioma)';
        var txt = await ocrLocal(file, function (m) { if (m.status === 'recognizing text') st.textContent = 'Leyendo comprobante… ' + Math.round((m.progress || 0) * 100) + '%'; });
        r = { disponible: true, texto: txt, campos: parseVoucherLocal(txt, await bankList()) };
      } catch (e) { st.textContent = 'No se pudo leer el comprobante automáticamente (' + (e.message || 'error') + '). Complete los datos manualmente.'; return; }
    }
    V.ocr = (r.texto || '').slice(0, 4000); var c = r.campos || {}, n = 0; ['banco', 'numeroOperacion', 'fecha', 'hora', 'monto'].forEach(function (k) { if (sug(k, c[k])) n++; });
    if (c.moneda && moneda && c.moneda !== moneda) toast('El OCR detectó ' + c.moneda + ' pero la operación es en ' + moneda + '. Verifique.', 'err');
    st.textContent = n ? (c.perfil ? 'Comprobante de ' + c.perfil + ' detectado. ' : '') + 'Datos sugeridos por OCR (resaltados): verifíquelos antes de registrar.' : 'No se detectaron datos con claridad. Complete manualmente.';
  }
  ['fph', 'fga', 'fpd'].forEach(function (id) { $('#' + id).onchange = function (e) { var f = e.target.files[0]; e.target.value = ''; if (f) setFile(f).catch(fail); }; });
  $('#vph').onclick = function () { $('#fph').click(); }; $('#vga').onclick = function () { $('#fga').click(); }; $('#vpd').onclick = function () { $('#fpd').click(); };
  function stopCam() { scanning = false; if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } var c = $('#vcam'); if (c) c.classList.add('hide'); }
  $('#vstop').onclick = stopCam;
  $('#vqr').onclick = async function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('La cámara en vivo no está disponible aquí. Use «Fotografiar voucher»: el QR se lee de la foto.', 'err'); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }); }
    catch (e) { toast('No se pudo abrir la cámara en vivo (permiso denegado o restringido por el navegador). Use «Fotografiar voucher»: el QR se lee de la foto.', 'err'); return; }
    var vid = $('#vvid'); vid.srcObject = stream; $('#vcam').classList.remove('hide'); await vid.play(); scanning = true;
    var bd = ('BarcodeDetector' in window) ? new BarcodeDetector({ formats: ['qr_code'] }) : null, cv = document.createElement('canvas'), last = 0;
    async function tick(t) {
      if (!scanning) return; if (t - last > 220 && vid.videoWidth) {
        last = t; var val = '';
        try { if (bd) { var r = await bd.detect(vid); if (r.length) val = r[0].rawValue; } else if (window.jsQR) { cv.width = vid.videoWidth; cv.height = vid.videoHeight; var cx = cv.getContext('2d'); cx.drawImage(vid, 0, 0); var d = cx.getImageData(0, 0, cv.width, cv.height), q = jsQR(d.data, d.width, d.height); if (q) val = q.data; } } catch (e) {}
        if (val) { V.qr = val; qrInfo(); stopCam(); if (navigator.vibrate) navigator.vibrate(120); toast('QR leído. Ahora fotografíe el voucher como respaldo (obligatorio).', 'ok'); return; }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  F.onsubmit = async function (e) {
    e.preventDefault(); var er = $('#verr'); er.textContent = '';
    if (!V.b64) { er.textContent = 'El archivo de respaldo del voucher (foto o PDF) es obligatorio.'; return; }
    var o = opSel(); if (!o) { er.textContent = 'Seleccione la venta o separación.'; return; }
    var btn = $('button[type=submit]', F); btn.disabled = true;
    try {
      var r = await api('voucherSubmit', { idempotencyKey: V.idem, tipoOperacion: o.tipo, idOperacion: o.id, tipoPago: F.tipoPago.value, banco: F.banco.value, numeroOperacion: F.numeroOperacion.value, fecha: F.fecha.value, hora: F.hora.value, monto: F.monto.value, moneda: o.moneda, referencia: F.referencia.value, qrContenido: V.qr, ocrTexto: V.ocr, base64: V.b64, nombreArchivo: V.fname });
      var dup = r.duplicados && r.duplicados.length;
      modal({ title: dup ? '⚠ Voucher registrado con alerta' : '✅ Voucher registrado', body: '<p>Estado: ' + badge(r.estado) + '</p>' + (dup ? '<p class="err">Se detectaron coincidencias (' + esc(r.duplicados.map(function (d) { return d.motivo; }).join(', ')) + '). El administrador lo revisará antes de aprobar.</p>' : '') + '<p class="muted small">El importe se acreditará al saldo solo cuando el administrador valide el pago.</p>', foot: '<button class="btn btn-primary" data-act="nav" data-r="pagos">Ver mis pagos</button>' });
      V = { file: null, b64: '', mime: '', qr: '', ocr: '', idem: uuid(), ops: V.ops }; F.reset(); onOp(); $('#vprev').innerHTML = ''; $('#vstat').textContent = ''; qrInfo();
    } catch (ex) { er.textContent = ex.message; } finally { btn.disabled = false; }
  };
};
/* ---------------------------------------------------------------- Centro de IA (Groq) */
var AI = { id: '' };
PAGES.ia = function (box) {
  box.innerHTML = '<div class="tabs"><button class="tab on" data-t="chat">💬 Asistente</button><button class="tab" data-t="cfg">⚙️ Configuración</button><button class="tab" data-t="uso">📈 Consumo</button><button class="tab" data-t="rep">🗂️ Reportes guardados</button></div><div id="iat"></div>';
  function show(t) { $$('.tab', box).forEach(function (b) { b.classList.toggle('on', b.dataset.t === t); }); ({ chat: aiChat, cfg: aiCfg, uso: aiUso, rep: aiRep })[t]($('#iat')); }
  $$('.tab', box).forEach(function (b) { b.onclick = function () { show(b.dataset.t); }; }); show('chat');
};
async function aiChat(box) {
  var chips = ['¿Qué hizo cada vendedor hoy?', '¿Quién vendió más este mes?', '¿Cuántos clientes atendió cada vendedor?', '¿Qué pagos están pendientes?', '¿Cuánto se recaudó?', 'Genera el informe administrativo semanal.', 'Analiza el rendimiento de los vendedores.', 'Detecta posibles comprobantes duplicados.'];
  box.innerHTML = '<div class="ai"><div class="card"><button class="btn btn-primary" id="anew" style="width:100%">＋ Nueva conversación</button><div id="aconv" style="margin-top:10px"></div></div><div class="card chat"><div class="msgs" id="amsgs"><div class="muted small center">Consulto datos reales del sistema. No puedo aprobar vouchers, pagos ni liquidaciones; los cambios que proponga requieren su confirmación.</div></div><div class="chips">' + chips.map(function (c) { return '<span class="chip" data-chip="' + esc(c) + '">' + esc(c) + '</span>'; }).join('') + '</div><form id="aform" class="row" style="flex-wrap:nowrap"><input class="inp grow" id="ain" maxlength="2000" placeholder="Pregunte sobre ventas, pagos, vendedores…" autocomplete="off"><button class="btn btn-primary" type="submit">Enviar</button></form></div></div>';
  var msgs = $('#amsgs');
  function bub(cls, html) { var d = document.createElement('div'); d.className = 'bub ' + cls; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  async function convs() { try { var r = await api('aiConversations', {}, true); $('#aconv').innerHTML = r.length ? r.map(function (c) { return '<div class="chip" style="display:block;margin-bottom:6px;border-radius:10px' + (c.ID_CONVERSACION === AI.id ? ';border-color:var(--primary)' : '') + '" data-cv="' + esc(c.ID_CONVERSACION) + '">' + esc(c.TITULO) + '</div>'; }).join('') : '<span class="muted small">Sin conversaciones</span>'; $$('[data-cv]').forEach(function (el) { el.onclick = function () { loadConv(el.dataset.cv); }; }); } catch (e) {} }
  async function loadConv(id) { AI.id = id; msgs.innerHTML = ''; try { var r = await api('aiMessages', { idConversacion: id }); r.forEach(function (m) { bub(m.rol === 'user' ? 'u' : 'a', mdLite(m.contenido)); }); convs(); } catch (e) { fail(e); } }
  async function send(text) {
    if (!text) return; bub('u', esc(text)); var th = bub('a', '<span class="muted">Analizando datos…</span>'); $('#ain').value = '';
    try {
      var r = await api('aiChat', { idConversacion: AI.id, message: text }); AI.id = r.idConversacion; th.innerHTML = mdLite(r.respuesta) + '<div class="row" style="margin-top:6px"><button class="btn btn-sm" data-sv="' + esc(r.idMensaje) + '">💾 Guardar como reporte</button></div>';
      $('[data-sv]', th).onclick = async function () { try { await api('aiReportSave', { idMensaje: r.idMensaje, tipo: 'CHAT' }); toast('Reporte guardado', 'ok'); } catch (e) { fail(e); } };
      if (r.accion) {
        var a = r.accion, c = document.createElement('div'); c.className = 'acc'; c.innerHTML = '<b>Acción propuesta (pendiente de su confirmación)</b><div style="margin:6px 0">' + esc(a.resumen) + '</div><div class="row"><button class="btn btn-sm btn-ok" data-y>Confirmar y ejecutar</button><button class="btn btn-sm" data-n>Descartar</button></div><div class="small muted">Caduca en 10 minutos.</div>'; th.appendChild(c);
        $('[data-y]', c).onclick = async function () { try { var x = await api('aiConfirm', { idAccion: a.idAccion, token: a.token }); c.innerHTML = '✅ Ejecutada: ' + esc(x.resumen); } catch (e) { fail(e); } };
        $('[data-n]', c).onclick = async function () { try { await api('aiReject', { idAccion: a.idAccion }); c.innerHTML = 'Acción descartada.'; } catch (e) { fail(e); } };
      }
      msgs.scrollTop = msgs.scrollHeight; convs();
    } catch (e) { th.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; }
  }
  $('#aform').onsubmit = function (e) { e.preventDefault(); send($('#ain').value.trim()); };
  $$('[data-chip]').forEach(function (c) { c.onclick = function () { send(c.dataset.chip); }; });
  $('#anew').onclick = function () { AI.id = ''; msgs.innerHTML = '<div class="muted small center">Nueva conversación</div>'; convs(); };
  if (AI.id) loadConv(AI.id); else convs();
}
async function aiCfg(box) {
  try {
    var c = await api('aiConfigGet');
    box.innerHTML = '<div class="kpis"><div class="kpi"><div class="l">Conexión</div><div class="v" style="font-size:16px">' + esc(c.estadoConexion) + '</div></div><div class="kpi"><div class="l">Tokens hoy</div><div class="v">' + fmtN(c.tokensHoy, 0) + '</div></div><div class="kpi"><div class="l">Tokens del mes</div><div class="v">' + fmtN(c.tokensMes, 0) + '</div></div><div class="kpi"><div class="l">Solicitudes del mes</div><div class="v">' + c.solicitudesMes + '</div></div></div><div class="card"><form id="acf" class="grid"><label class="f full">API Key de Groq ' + (c.tieneKey ? '(ya configurada — deje vacío para conservarla)' : '(no configurada)') + '<input type="password" name="apiKey" autocomplete="off" placeholder="gsk_…"></label><label class="f">Modelo<input name="modelo" list="aml" value="' + esc(c.modelo) + '"><datalist id="aml"></datalist></label><label class="f">Temperatura (0–2)<input name="temperatura" type="number" step="0.1" min="0" max="2" value="' + esc(c.temperatura) + '"></label><label class="f">Límite de tokens por respuesta<input name="maxTokens" type="number" min="64" max="8192" value="' + esc(c.maxTokens) + '"></label><div class="full row"><button class="btn btn-primary" type="submit">Guardar</button><button class="btn" type="button" id="atest">🔌 Probar conexión</button><button class="btn" type="button" id="amod">📋 Cargar modelos</button></div><p class="full small muted">La API Key se guarda en Script Properties y nunca se envía al navegador. La IA no recibe DNI, teléfonos ni correos de clientes y no puede escribir en las hojas ni aprobar vouchers, pagos o liquidaciones.</p></form></div>';
    $('#acf').onsubmit = async function (e) { e.preventDefault(); var f = e.target, p = { modelo: f.modelo.value, temperatura: f.temperatura.value, maxTokens: f.maxTokens.value }; if (f.apiKey.value.trim()) p.apiKey = f.apiKey.value.trim(); try { await api('aiConfigSave', p); toast('Configuración guardada', 'ok'); aiCfg(box); } catch (er) { fail(er); } };
    $('#atest').onclick = async function () { try { var r = await api('aiTest'); toast('Conexión correcta (' + r.modelos + ' modelos disponibles)', 'ok'); aiCfg(box); } catch (e) { fail(e); aiCfg(box); } };
    $('#amod').onclick = async function () { try { var l = await api('aiModels'); $('#aml').innerHTML = l.map(function (m) { return '<option value="' + esc(m) + '">'; }).join(''); toast(l.length + ' modelos cargados: escriba o elija en el campo Modelo', 'ok'); } catch (e) { fail(e); } };
  } catch (e) { box.innerHTML = '<div class="card err">' + esc(e.message) + '</div>'; }
}
function aiUso(box) { CUR = ListView(box, { action: 'aiUsage', searchPh: 'Filtrar…', empty: 'Sin consumo registrado', cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA_HORA)); } }, { t: 'Usuario', k: 'USUARIO' }, { t: 'Modelo', k: 'MODELO' }, { t: 'Tokens entrada', k: 'TOKENS_PROMPT' }, { t: 'Tokens salida', k: 'TOKENS_RESPUESTA' }, { t: 'Total', k: 'TOKENS_TOTAL' }, { t: 'Estado', f: function (r) { return badge(r.ESTADO); } }] }); }
function aiRep(box) { CUR = ListView(box, { action: 'aiReportsList', searchPh: 'Filtrar…', empty: 'Aún no guardó reportes', cols: [{ t: 'Fecha', f: function (r) { return esc(fmtDate(r.FECHA)); } }, { t: 'Tipo', k: 'TIPO' }, { t: 'Contenido', f: function (r) { return '<span class="small">' + esc(String(r.CONTENIDO).slice(0, 180)) + '…</span>'; } }], actions: function () { return [['Ver', 'v']]; }, on: { v: function (r) { modal({ title: 'Reporte IA · ' + fmtDate(r.FECHA), size: 'w', body: '<div style="white-space:pre-wrap">' + mdLite(r.CONTENIDO) + '</div>' }); } } }); }

/* ====================================================================== arranque */
(async function init() {
  applyTheme(store('themeSel') || 'light'); // por defecto claro; el modo oscuro solo si el usuario lo eligió con el botón 🌓
  try { var b = await api('bootstrap', {}, true); setBrand(b); applyBrand(); document.title = b.empresa; } catch (e) {}
  if (await restoreSession()) enterApp(); else renderPublic();
})();
try { window.addEventListener('scroll', function () { document.body.classList.toggle('sc', window.scrollY > 4); }, { passive: true }); } catch (e) {}
</script>
</body>
</html>
