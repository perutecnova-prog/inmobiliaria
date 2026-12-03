# Sistema Inmobiliario: Google Sheets + Apps Script + Vercel

El sistema funciona **a la par** en dos lugares, con **una sola base de datos** (tu Google Sheet):

| Dónde | Dirección | Para qué |
|---|---|---|
| **Apps Script** | `https://script.google.com/macros/s/…/exec` | El "cerebro": lee y guarda en Google Sheets, envía correos, guarda archivos en Drive. También sigue mostrando la página, como siempre. |
| **Vercel** | `https://tu-inmobiliaria.vercel.app` (o tu dominio) | La misma página y el mismo panel, con una dirección propia, rápida y profesional. Se conecta a Apps Script por internet. |

Los dos usan los **mismos datos**: un lote vendido en uno aparece vendido en el otro.

```
Visitante ──► Vercel (página) ──► Apps Script (/exec) ──► Google Sheets / Drive / Gmail
Visitante ──► Apps Script (página) ─────────┘
```

## Contenido del proyecto

```
apps-script/     Código de Google Apps Script (Code.gs, Backend.gs, Config.gs, Index.html)
web/build.js     Genera la versión web para Vercel a partir de apps-script/Index.html
vercel.json      Configuración de Vercel (no tocar)
package.json     Comandos del proyecto
```

Solo hay **un** `Index.html`, el de `apps-script/`. Vercel lo toma de ahí, así que no tienes dos copias que mantener.

---

## Paso 1 · Apps Script (una sola vez)

1. En tu proyecto de Apps Script, **reemplaza** `Code.gs`, `Backend.gs`, `Config.gs` e `Index.html` por los de la carpeta `apps-script/`. Guarda.
2. Ve a **Implementar → Gestionar implementaciones → ✏️ Editar** tu implementación actual:
   - **Versión:** Nueva versión
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** **Cualquier usuario** (importante: sin esto, Vercel no puede conectarse)
   - Pulsa **Implementar**.
3. Copia la **URL de la aplicación web**, la que termina en **`/exec`**. Esa es tu `API_URL`.

> ⚠️ Edita siempre la **misma** implementación. Si creas una nueva, la URL `/exec` cambia y tendrías que actualizarla en Vercel.

## Paso 2 · GitHub

1. Crea una cuenta en <https://github.com> si no tienes y pulsa **New repository**. Ponle un nombre (ej. `inmobiliaria`) y elige **Private**.
2. Sube los archivos de este proyecto:
   - **Sin programas:** en el repositorio, **Add file → Upload files**, arrastra todo el contenido de esta carpeta y pulsa **Commit changes**.
   - **Con Git:**
     ```bash
     git init
     git add .
     git commit -m "Sistema inmobiliario"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/inmobiliaria.git
     git push -u origin main
     ```

## Paso 3 · Vercel

1. Entra a <https://vercel.com> con tu cuenta de GitHub.
2. **Add New… → Project**, elige tu repositorio `inmobiliaria` y pulsa **Import**.
3. **Framework Preset:** `Other`. Lo demás se lee de `vercel.json`; no cambies nada.
4. Abre **Environment Variables** y agrega:
   | Nombre | Valor |
   |---|---|
   | `API_URL` | la URL `/exec` del Paso 1 |
   | `SITE_NAME` | el nombre de tu inmobiliaria (ej. `Los Jardines de los Naturales`) |
5. Pulsa **Deploy**. En 1 minuto tendrás tu página en `https://tu-proyecto.vercel.app`.

> Si `API_URL` falta o está mal (por ejemplo, termina en `/dev`), Vercel **no publica** y muestra el motivo en el registro. Así nunca queda publicada una página rota.

## Paso 4 · En el sistema

En el panel: **Configuración → Parámetros generales → `URL SITIO WEB`** y pega tu dirección de Vercel (ej. `https://tu-proyecto.vercel.app`). Así el **código QR del banner** lleva a tu página de Vercel.

## Dominio propio (opcional)

En Vercel: **Settings → Domains → Add**, escribe tu dominio (ej. `losjardinesdelosnaturales.com`) y sigue las instrucciones para configurar el DNS donde compraste el dominio. El certificado https es automático y gratuito.

---

## Cómo trabajar "a la par" (día a día)

| Cambiaste… | Qué hacer |
|---|---|
| **Datos** (lotes, precios, ventas, fotos, banner, colores) | Nada. Se ve al instante en las dos versiones, porque salen de Google Sheets. |
| **`Index.html`** (diseño o pantallas) | 1) Súbelo a GitHub en `apps-script/Index.html`: Vercel se actualiza solo. 2) Pégalo también en Apps Script y crea **Nueva versión** si quieres la misma vista allí. |
| **`Code.gs`, `Backend.gs` o `Config.gs`** (lógica) | Pégalos en Apps Script y crea **Nueva versión** de la misma implementación (Paso 1.2). Súbelos también a GitHub para tener el respaldo. Vercel no necesita nada. |

### Con clasp (opcional, para hacerlo con un comando)

```bash
npm install -g @google/clasp
clasp login
cp .clasp.json.example .clasp.json   # y pega el ID de tu proyecto (Apps Script → Configuración del proyecto → ID del script)
clasp pull                            # la primera vez: trae appsscript.json
npm run push:gas                      # sube apps-script/ a Google
```

Luego crea la **Nueva versión** de la implementación desde Apps Script, como en el Paso 1.2.

---

## Preguntas frecuentes

**¿Tengo que pagar Vercel?** No. El plan gratuito (Hobby) alcanza para una página como esta. Para uso comercial intenso, Vercel ofrece el plan Pro.

**¿Mis datos se van a Vercel?** No. Vercel solo entrega la página (HTML). Los datos siguen en tu Google Sheet y pasan directo entre el navegador y Apps Script.

**¿Puedo seguir usando el enlace de Apps Script?** Sí, funciona igual que siempre. Las dos versiones son la misma aplicación.

**Sale «No se pudo conectar con el servidor».** Revisa que la implementación de Apps Script tenga acceso **Cualquier usuario** y que `API_URL` en Vercel sea la URL `/exec` correcta. Si cambiaste `API_URL`, vuelve a desplegar en Vercel: **Deployments → ⋯ → Redeploy**.

**Sale «El servidor no respondió correctamente».** Normalmente la implementación pide iniciar sesión de Google (acceso no es «Cualquier usuario») o hubo un error al guardar el código. Abre la URL `/exec` en una ventana de incógnito: debe abrir la página sin pedir cuenta.
