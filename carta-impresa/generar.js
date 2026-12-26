/*
  Carta para imprimir: un A4 doblado por la mitad (4 caras A5), con 3 mm de sangre.
  Los platos y precios salen de src/data/menuData.js y la dirección del QR de seo.js.
  Uso: npm run carta      → carta-impresa/carta-express-kebab.pdf
*/
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import QRCode from 'qrcode'
import { SITIO } from '../seo.js'
import { carta, platos } from '../src/data/menuData.js'

const raiz = resolve(import.meta.dirname, '..')
const url = (f) => pathToFileURL(join(raiz, f)).href
const p = Object.fromEntries(platos.map((x) => [x.id, x]))
const enlace = SITIO.replace(/^https?:\/\//, '')
const qr = (await QRCode.toString(SITIO, { type: 'svg', errorCorrectionLevel: 'M', margin: 4 })).replace('<svg', '<svg class="qr" role="img" aria-label="QR"')

const precio = (n) => {
  const [e, c] = n.toFixed(2).split('.')
  return `<b class="precio">${e}<i>’</i><small>${c}€</small></b>`
}
const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`
const foto = (x) => `<img src="${url(`public/recorte/${x.foto}.webp`)}" alt="">`
const ficha = (id, { nombre, desc, extra = '' } = {}) => {
  const x = p[id]
  return `<article class="ficha"><h3>${nombre ?? x.nombre}</h3><p>${desc ?? x.desc}</p>${foto(x)}<div class="pie">${precio(x.precio)}<em>${extra}</em></div></article>`
}
const fila = (id, nombre) => `<li><span>${nombre ?? p[id].nombre}</span><u></u><b>${euros(p[id].precio)}</b></li>`
const lista = (titulo, filas, nota = '') => `<section class="lista"><h3>${titulo}</h3><ul>${filas.join('')}</ul>${nota && `<p>${nota}</p>`}</section>`
const pizzas = carta.find((c) => c.id === 'pizzas').platos
const kebab = p['kebab-completo']

const portada = `<div class="cara noche portada">
  <header><div><img class="rotulo" src="${url('public/rotulo.svg')}" alt="Express Kebab"><strong>Kebab, tacos y pizzería</strong><span>Ctra. de Valls, Bloc 1, Santa Oliva</span><b class="tel">977 663 765</b><span>Encargos para recoger en el local</span></div><img class="chef" src="${url('public/chef.svg')}" alt=""></header>
  <section class="oferta"><div><h2>Martes de kebab</h2><p>Kebab completo</p>${precio(kebab.oferta.precio)}</div>${foto(kebab)}</section>
  <div class="cuatro">
    ${ficha('plato-arroz', { nombre: 'Kebab con arroz', desc: 'Todos los días' })}
    ${ficha('menu-taco', { desc: 'Patatas y bebida', extra: `Solo ${euros(p.taco.precio)}` })}
    ${ficha('durum-gratinado', { desc: `Solo carne ${euros(p['durum-gratinado'].precio + 0.5)}`, extra: `Menú ${euros(p['menu-durum-gratinado'].precio)}` })}
    ${ficha('plato-gratinado', { desc: 'Al horno', extra: `Infantil ${euros(p['gratinado-infantil'].precio)}` })}
  </div>
  <section class="pide">${qr}<div><h2>Pide desde el móvil</h2><p>Escanea, elige y mándanos el pedido por WhatsApp.</p><b>${enlace}</b></div></section>
</div>`

const picar = `<div class="cara crema">
  <h2 class="titulo">Para picar y niños</h2>
  <div class="tres">
    ${ficha('nuggets')}${ficha('plato-infantil', { nombre: 'Plato infantil', desc: 'Kebab y patatas' })}${ficha('nuggets-patatas', { nombre: 'Nuggets y patatas', desc: '4 unidades' })}
    ${ficha('doner-box')}${ficha('burger-ternera', { desc: 'Con queso', extra: `Menú ${euros(p['menu-burger-ternera'].precio)}` })}${ficha('patatas-fritas')}
    ${ficha('alitas', { desc: 'Con salsa' })}${ficha('tiras-pollo', { desc: '5 unidades', extra: `10 uds. ${euros(p['tiras-pollo'].precio + 5)}` })}${ficha('patatas-bravas', { desc: 'Con su salsa' })}
    ${ficha('samosa')}${ficha('seekh-kebab', { desc: '4 unidades' })}${ficha('patatas-deluxe', { desc: 'Con su salsa' })}
  </div>
  <footer class="cinta">${qr}<div><b>${enlace}</b><span>Mira la carta y pide desde el móvil</span></div><strong>977 663 765</strong></footer>
</div>`

const kebabs = `<div class="cara noche">
  <h2 class="titulo">Kebab</h2>
  <div class="dos">
    ${ficha('menu-kebab', { desc: 'Patatas y bebida' })}${ficha('menu-durum', { desc: 'Patatas y bebida' })}
    ${ficha('menu-burger-pollo', { desc: 'Patatas y bebida' })}${ficha('menu-plato-kebab', { desc: 'Pan y bebida' })}
  </div>
  <p class="nota">La carne, como quieras: pollo, ternera o mixta.</p>
  <div class="listas"><div>
    ${lista('En pan turco', [fila('kebab-completo'), fila('kebab-solo-carne')], 'Completo: lechuga, tomate, cebolla y salsa de yogur.')}
    ${lista('En durum', [fila('durum-completo'), fila('durum-solo-carne')])}
    ${lista('Al plato', [fila('plato-kebab'), fila('plato-solo-carne')])}
    ${lista('Hamburguesa', [fila('burger-pollo')], 'Lechuga, tomate, salsa y queso.')}
  </div><div>
    ${lista('Falafel', [fila('falafel-pan', 'En pan turco'), fila('falafel-durum', 'En durum'), fila('falafel-plato', 'En plato')], 'Croqueta vegetal.')}
    ${lista('Ensaladas', [fila('ensalada-turca', 'Turca'), fila('ensalada-atun', 'De atún')])}
    ${lista('Patatas', [fila('patatas-fritas', 'Fritas con salsa'), fila('patatas-bravas', 'Bravas')])}
    <section class="lista"><h3>Suplementos +0,50 €</h3><p>Queso, doble carne, solo carne en el menú o kebab sin lechuga.</p></section>
  </div></div>
</div>`

const pizza = `<div class="cara crema">
  <h2 class="titulo">Pizza</h2>
  <div class="dos">
    ${ficha('pizza-mixta', { nombre: 'Pizza kebab', desc: 'La pizza sola' })}${ficha('menu-pizza-patatas', { nombre: 'Menú con patatas', desc: 'Pizza, patatas y bebida' })}
    ${ficha('menu-pizza-ensalada', { nombre: 'Menú con ensalada', desc: 'Pizza, ensalada y bebida' })}${ficha('menu-pizza-nuggets', { nombre: 'Con nuggets', desc: 'Pizza, patatas y nuggets' })}
  </div>
  <p class="nota">Menú con las pizzas 1 a 5. Con las 8 a 12, +1 €.</p>
  <ol class="pizzas">${pizzas.map((x, i) => `<li><i>${i + 1}</i><span>${x.nombre}</span><u></u><b>${euros(x.precio)}</b></li>`).join('')}</ol>
  <p class="chica">Express Pizza: salsa de tomate, atún, queso y pollo, ternera o mixta.</p>
  <div class="listas"><div>
    <section class="lista"><h3>Ingrediente extra +0,50 €</h3><p>Pollo, ternera, atún, maíz, cebolla, tomate natural o extra de queso.</p><p>Bote de salsa aparte: ${euros(p['bote-salsa'].precio)}</p></section>
  </div><div>
    ${lista('Bebidas', [fila('refresco'), fila('agua-pequena'), fila('agua-grande')])}
  </div></div>
</div>`

const letra = (f) => `@import url("${url(`node_modules/${f}`)}");`
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Carta de Express Kebab</title><style>
${letra('@fontsource/bevan/400-italic.css')}${letra('@fontsource/anton/400.css')}${letra('@fontsource/figtree/500.css')}${letra('@fontsource/figtree/800.css')}
@page { size: 303mm 216mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact }
body { width: 303mm; font: 500 9.2pt/1.3 Figtree; color: #132019 }
.hoja { width: 303mm; height: 216mm; display: flex; overflow: hidden; break-after: page } .hoja:last-child { break-after: auto }
.cara { width: 151.5mm; height: 216mm; padding: 11mm 9mm 11mm 11mm; display: flex; flex-direction: column; position: relative; overflow: hidden }
.cara + .cara { padding: 11mm 11mm 11mm 9mm }
.noche { background: #0D2A18; color: #FFF9EC } .crema { background: #FFF9EC }
h2, h3 { font: italic 400 12pt/1.05 Bevan } em { font-style: normal }
.titulo { font-size: 30pt; margin-bottom: 3.5mm } .noche .titulo { color: #FFD61E }
.precio { font: 400 21pt/1 Anton; color: #C92A1C; white-space: nowrap } .noche .precio { color: #FFD61E } .precio i { font-style: normal } .precio small { font-size: .62em }
.dos, .tres, .cuatro { display: grid; gap: 3mm } .dos { grid-template-columns: 1fr 1fr } .tres { grid-template-columns: repeat(3, 1fr); flex: 1; min-height: 0; grid-template-rows: repeat(4, minmax(0, 1fr)) } .cuatro { grid-template-columns: 1fr 1fr }
.ficha { border-radius: 4mm; background: #F5EBD2; padding: 3mm 3.2mm 2.4mm; display: flex; flex-direction: column; min-height: 0; min-width: 0 } .noche .ficha { background: #17462A }
.ficha p { font-size: 8.2pt; margin-top: .6mm } .ficha img { width: 100%; height: 22mm; object-fit: contain; margin: 1mm 0 -1mm; min-height: 0; filter: drop-shadow(0 .8mm .8mm #0004) }
.dos .ficha img { height: 23mm } .crema .dos .ficha img { height: 27mm } .tres h3 { font-size: 10pt } .tres .ficha img { flex: 1; height: 0 }
.pie { display: flex; align-items: baseline; justify-content: space-between; gap: 1mm; margin-top: auto } .pie em { font-weight: 800; font-size: 8pt; text-align: right; white-space: nowrap }
.tres .precio { font-size: 18pt } .tres .pie em { font-size: 7.4pt }
.nota { font-weight: 800; margin: 3.5mm 0 } .noche .nota { color: #FFD61E } .crema .nota { color: #C92A1C }
.listas { display: grid; grid-template-columns: 1fr 1fr; gap: 0 8mm; flex: 1 } .listas > div { display: flex; flex-direction: column; justify-content: space-between }
.lista h3 { margin-bottom: 1mm } .noche .lista h3 { color: #FFD61E } .crema .lista h3 { color: #C92A1C } .lista p, .chica { font-size: 8pt }
ul, ol { list-style: none } li { display: flex; align-items: baseline; gap: 1.2mm; line-height: 1.5 } li u { flex: 1; border-bottom: .3mm dotted; opacity: .5; text-decoration: none } li b { font-weight: 800; white-space: nowrap }
.pizzas { columns: 2; column-gap: 8mm; margin-bottom: 1.5mm } .pizzas li { break-inside: avoid; line-height: 1.75 } .pizzas i { font: italic 400 10pt Bevan; color: #C92A1C; width: 6mm } .chica { margin-bottom: 5mm }
.portada { gap: 3mm } .portada header { display: flex; justify-content: space-between; align-items: center }
header > div { display: flex; flex-direction: column } .rotulo { width: 63mm; margin-bottom: 1.5mm } header strong { font: italic 400 12pt Bevan } .tel { font: 400 25pt/1.2 Anton; color: #FFD61E } .chef { height: 46mm }
.oferta { background: #FFD61E; color: #132019; border-radius: 5mm; padding: 3mm 5mm; height: 34mm; flex: none; position: relative; overflow: hidden } .oferta h2 { font-size: 21pt } .oferta .precio { color: #C92A1C; font-size: 38pt } .oferta p { font-weight: 800; margin: 1mm 0 } .oferta img { position: absolute; width: 55mm; right: 1mm; bottom: -9mm }
.portada .cuatro { flex: 1; grid-auto-rows: 1fr; gap: 2.5mm } .portada .ficha { display: grid; grid-template-columns: 1fr 25mm; grid-template-rows: auto auto 1fr; padding: 2.4mm 3mm } .portada .ficha h3, .portada .ficha .pie { grid-column: 1 } .portada .ficha h3 { font-size: 10.5pt } .portada .ficha img { grid-column: 2; grid-row: 1 / 4; height: 100%; margin: 0 } .portada .pie { flex-direction: column; justify-content: flex-end; gap: 0 } .portada .precio { font-size: 18pt } .portada .oferta .precio { font-size: 38pt }
.qr { display: block; background: #fff; border-radius: 2mm; flex: none }
.pide { display: flex; align-items: center; gap: 5mm; background: #C92A1C; color: #fff; border-radius: 5mm; padding: 3mm } .pide .qr { width: 32mm; height: 32mm } .pide h2 { font-size: 17pt; margin-bottom: 1mm } .pide p { font-size: 10pt; margin-bottom: 1.5mm } .pide b { font-weight: 800; font-size: 11pt }
.cinta { display: flex; align-items: center; gap: 3mm; background: #0D2A18; color: #FFF9EC; border-radius: 4mm; padding: 2mm; margin-top: 3.5mm } .cinta .qr { width: 22mm; height: 22mm } .cinta div { flex: 1; font-size: 8.4pt } .cinta div b { display: block; font-weight: 800; font-size: 9.4pt } .cinta strong { font: 400 17pt Anton; color: #FFD61E; margin-right: 2mm }
</style><body><div class="hoja">${picar}${portada}</div><div class="hoja">${kebabs}${pizza}</div></body></html>`

const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((f) => f && existsSync(f))
if (!chrome) throw new Error('Hace falta Chrome o Edge (o la variable CHROME con su ruta).')
const temporal = mkdtempSync(join(tmpdir(), 'carta-'))
try {
  const pagina = join(temporal, 'carta.html')
  writeFileSync(pagina, html)
  if (process.env.HTML) writeFileSync(process.env.HTML, html)
  const pdf = join(import.meta.dirname, 'carta-express-kebab.pdf')
  execFileSync(chrome, ['--headless', '--disable-gpu', '--allow-file-access-from-files', `--user-data-dir=${join(temporal, 'perfil')}`, '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${pdf}`, pathToFileURL(pagina).href], { stdio: 'ignore', timeout: 50000 })
  console.log(`Hecha: ${pdf}\nEl QR lleva a ${SITIO}`)
} finally {
  try { rmSync(temporal, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) } catch { /* Chrome aún suelta sus archivos */ }
}
