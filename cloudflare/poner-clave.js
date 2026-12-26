/*
  Pone la contraseña inicial del panel en Cloudflare: npm run clave
  Sirve también si el dueño la olvida: la nueva manda sobre la que cambió desde el panel.
  Solo se ven asteriscos y no se guarda en ningún archivo.
*/
import { spawnSync } from 'node:child_process'

const WEB = process.env.WEB || 'https://express-kebab.selbouazi.workers.dev'
const MINIMO = 10

function preguntar(texto) {
  process.stdout.write(texto)
  return new Promise((listo) => {
    let valor = ''
    const { stdin } = process
    stdin.setRawMode?.(true)
    stdin.setEncoding('utf8').resume()
    const fin = () => {
      stdin.off('data', leer).pause()
      stdin.setRawMode?.(false)
      process.stdout.write('\n')
      listo(valor.trim())
    }
    const leer = (trozo) => {
      for (const c of trozo.replace(/\x1b\[[0-9;]*[A-Za-z~]/g, '')) {
        if (c === '\x03') process.exit(1)
        if (c === '\r' || c === '\n') return fin()
        if (c === '\x7f' || c === '\b') {
          if (valor) process.stdout.write('\b \b')
          valor = valor.slice(0, -1)
        } else if (c >= ' ') {
          valor += c
          process.stdout.write('*')
        }
      }
    }
    stdin.on('data', leer)
  })
}

let clave
for (;;) {
  clave = await preguntar(`Contraseña nueva del panel (${MINIMO} caracteres o más): `)
  if (clave.length >= MINIMO && clave.length <= 200) break
  console.log(`Has escrito ${clave.length} caracteres. Hacen falta ${MINIMO} o más.\n`)
  if (!process.stdin.isTTY) process.exit(1)
}
console.log(`Bien, ${clave.length} caracteres. Enviando a Cloudflare...`)
const r = spawnSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js', 'secret', 'put', 'PANEL_CLAVE'], {
  input: clave, encoding: 'utf8', env: { ...process.env, WRANGLER_HIDE_BANNER: 'true', WRANGLER_SEND_METRICS: 'false' },
})
if (r.status !== 0) {
  console.log(`NO se ha podido guardar.\n${r.stderr || r.stdout}`)
  process.exit(1)
}
for (let i = 0; i < 15; i++) {
  const d = await fetch(`${WEB}/api/sesion?v=${Date.now()}`).then((x) => x.json()).catch(() => ({}))
  if (d.configurado) {
    console.log(`LISTO. Ya puedes entrar en ${WEB}/panel`)
    process.exit(0)
  }
  await new Promise((s) => setTimeout(s, 2000))
}
console.log('Guardada, pero el panel aún no la ve. Espera un minuto y prueba a entrar.')
