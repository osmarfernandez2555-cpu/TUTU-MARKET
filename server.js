// Servidor mínimo para publicar Tutu Market en Railway con dominio propio.
// Solo sirve la página (index.html). Los autos los trae la página desde compara-conejo (Ruthina).
// No necesita variables ni dependencias.
const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = process.env.PORT || 3000
const RAIZ = __dirname
const TIPOS = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp' }
// Solo estos archivos son públicos (no se sirven server.js, README ni la carpeta servidor/)
const PUBLICOS = /^\/(index\.html|[\w-]+\.(png|jpe?g|svg|ico|webp))?$/

http.createServer((req, res) => {
  const ruta = decodeURIComponent(req.url.split('?')[0])
  if (ruta === '/salud') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end('{"ok":true}') }
  // Cualquier ruta que no sea un archivo público muestra el market (así funcionan los links a cada auto)
  const archivo = PUBLICOS.test(ruta) && ruta !== '/' ? ruta : '/index.html'
  fs.readFile(path.join(RAIZ, path.normalize(archivo)), (err, datos) => {
    if (err) { res.writeHead(404); return res.end('No encontrado') }
    const ext = path.extname(archivo)
    res.writeHead(200, {
      'Content-Type': TIPOS[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400'
    })
    res.end(datos)
  })
}).listen(PORT, () => console.log(`Tutu Market en el puerto ${PORT}`))
