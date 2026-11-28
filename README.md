# Tutu Market

Web pública con todos los autos del stock de Ruthina (Tutu Automotores), sin precios.
La consulta de precio y financiación va por WhatsApp.

- **Web:** `index.html` (este repo, publicado con GitHub Pages)
- **Datos:** salen en vivo del servidor de Ruthina en Railway (servicio `compara-conejo`),
  ruta `GET /api/market/autos`. La web nunca recibe precio, teléfono, origen, notas ni ubicación.

## Qué hay en este repo

- `index.html`: la web completa (un solo archivo). Si se abre fuera de Railway, toma los datos de
  `https://compara-conejo-production.up.railway.app`.
- `servidor/market.js`: el módulo del servidor. **No corre desde acá**: va en la raíz del repo
  COMPARA-CONEJO, porque necesita la base de datos de Ruthina. Está copiado acá para tener todo junto.
- `PRODUCT.md`: qué es el producto y qué no se puede cambiar (para próximos rediseños).

## Fotos

1. Fotos reales de la unidad: se cargan entrando con `?admin` (pide la clave `MARKET_KEY`).
2. Si no tiene: fotos reales del **modelo** sacadas de Wikimedia Commons (licencias libres, con autor
   y licencia en la ficha). Se marcan como "Foto del modelo, no es la unidad".
3. Si Commons no tiene nada: dibujo genérico marcado como ilustrativo.

## Publicarlo en Railway con dominio propio

1. Railway → New → GitHub Repo → TUTU-MARKET (sin variables: `server.js` solo sirve la página).
2. Settings → Networking → Generate Domain, y editar el nombre (por ejemplo `tutu-market.up.railway.app`).
3. Para un dominio propio (por ejemplo `market.tutuautomotores.com`): Settings → Networking → Custom Domain,
   y cargar el CNAME que indica Railway en el DNS del dominio.
No cambiar el dominio de compara-conejo: lo usan Ruthina, los bots y esta página para pedir los autos.

## Puesta en marcha

1. En COMPARA-CONEJO: `market.js` en la raíz y, en `server.js`, después de la línea de promo100:
   `require('./market')(app, pool)`.
2. En Railway (servicio compara-conejo): variable `MARKET_KEY` con la clave para cargar fotos.
3. En este repo: Settings → Pages → Source: rama `main`, carpeta `/ (root)`.
4. Entrar a `https://osmarfernandez2555-cpu.github.io/TUTU-MARKET/`.

Variables opcionales en Railway: `MARKET_SOLO_TUTU=1` (ocultar autos de grupos de reventa),
`MARKET_WHATSAPP` (número de contacto), `MARKET_FOTOS_REF=0` (apagar las fotos de Commons).
