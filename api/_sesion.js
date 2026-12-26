import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

/* La contraseña vive solo en la variable PANEL_CLAVE de Vercel. Cambiarla cierra todas las sesiones. */
const MINIMO = 10
const DIAS = 30
const clave = () => {
  const c = process.env.PANEL_CLAVE || ''
  return c.length >= MINIMO ? c : null
}
const huella = (t) => createHash('sha256').update(t).digest()
const firma = (caduca) => createHmac('sha256', `sesion:${clave()}`).update(String(caduca)).digest('hex')
const iguales = (a, b) => timingSafeEqual(huella(a), huella(b))

export const configurado = () => clave() !== null
export const claveBuena = (c) => typeof c === 'string' && c.length <= 200 && configurado() && iguales(c, clave())

const cookie = (valor, segundos) =>
  `ek-panel=${valor}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${segundos}`

export function abrir() {
  const caduca = Date.now() + DIAS * 864e5
  return cookie(`${caduca}.${firma(caduca)}`, DIAS * 86400)
}
export const cerrar = () => cookie('', 0)

export function dentro(request) {
  const m = /(?:^|;\s*)ek-panel=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('cookie') || '')
  return !!m && configurado() && Number(m[1]) > Date.now() && iguales(m[2], firma(m[1]))
}

export const json = (cuerpo, status = 200, cabeceras = {}) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cabeceras },
  })

/** Cuerpo JSON pequeño, o null. Pedir JSON impide además envíos desde formularios de otras webs. */
export async function leerJson(request) {
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return null
  const t = await request.text()
  if (t.length > 20000) return null
  try {
    return JSON.parse(t)
  } catch {
    return null
  }
}
