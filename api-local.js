import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

/** Hace que /api funcione con `npm run dev`. La contraseña de pruebas queda en .dev/clave.txt (fuera de git). */
export default function apiLocal() {
  return {
    name: 'api-local',
    apply: 'serve',
    configureServer(servidor) {
      mkdirSync('.dev', { recursive: true })
      if (!existsSync('.dev/clave.txt')) writeFileSync('.dev/clave.txt', `prueba-${randomBytes(6).toString('hex')}`)
      process.env.PANEL_CLAVE = readFileSync('.dev/clave.txt', 'utf8').trim()
      process.env.PANEL_LOCAL = '.dev/ajustes.json'
      servidor.middlewares.use(async (req, res, next) => {
        const ruta = /^\/api\/(ajustes|sesion)(?:\?|$)/.exec(req.url)?.[1]
        if (!ruta) return next()
        try {
          const modulo = await import(pathToFileURL(`api/${ruta}.js`).href)
          if (!modulo[req.method]) return res.writeHead(405).end()
          const trozos = []
          for await (const t of req) trozos.push(t)
          const r = await modulo[req.method](
            new Request(`http://localhost${req.url}`, {
              method: req.method,
              headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string'),
              ...(trozos.length && { body: Buffer.concat(trozos) }),
            })
          )
          res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text())
        } catch (e) {
          next(e)
        }
      })
    },
  }
}
