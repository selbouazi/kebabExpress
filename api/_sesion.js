import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { guardar, leer } from './_almacen.js'

/*
  La contraseña inicial es la variable PANEL_CLAVE de Vercel. Si el dueño la cambia desde el panel, la nueva
  se guarda cifrada (no se puede leer) en el almacén privado y la inicial deja de valer.
  Si se olvida: se pone otra PANEL_CLAVE en Vercel, se vuelve a publicar y manda esa otra vez.
*/
export const MINIMO = 10
const MAXIMO = 200
const DIAS = 30

const cifrar = promisify(scrypt)
/*
  Con PANEL_SECRETO (un texto al azar que no está en la base) se firma con él: sin el secreto, lo guardado no sirve
  para adivinar la contraseña. Es lo que se usa en Cloudflare, que gratis solo da 10 ms de cálculo y scrypt gasta más.
*/
const resumen = async (clave, sal) => {
  const secreto = process.env.PANEL_SECRETO || ''
  if (secreto.length >= 32) return createHmac('sha256', secreto).update(`${sal}|${clave}`).digest('hex')
  return (await cifrar(clave, sal, 32)).toString('hex')
}
const huella = (t) => createHash('sha256').update(t).digest()
const iguales = (a, b) => timingSafeEqual(huella(a), huella(b))

const inicial = () => {
  const c = process.env.PANEL_CLAVE || ''
  return c.length >= MINIMO ? c : null
}
export const configurado = () => inicial() !== null

// la inicial cifrada con la sal guardada; se recuerda para no calcularla en cada visita
let memoria = {}
async function inicialCifrada(sal) {
  const de = `${sal}|${huella(inicial()).toString('hex')}`
  if (memoria.de !== de) memoria = { de, valor: await resumen(inicial(), sal) }
  return memoria.valor
}

/** La contraseña cambiada desde el panel, o null si manda la inicial. */
async function cambiada() {
  const g = await leer('clave')
  if (!g.sal || !g.clave) return null
  return iguales(g.inicial || '', await inicialCifrada(g.sal)) ? g : null
}

const firma = (g, caduca) =>
  createHmac('sha256', `sesion:${inicial()}:${g?.clave ?? ''}`).update(String(caduca)).digest('hex')

export async function claveBuena(c) {
  if (typeof c !== 'string' || !c || c.length > MAXIMO || !configurado()) return false
  const g = await cambiada()
  return g ? iguales(await resumen(c, g.sal), g.clave) : iguales(c, inicial())
}

export const claveValida = (c) => typeof c === 'string' && c.trim().length >= MINIMO && c.length <= MAXIMO

/** Guarda la nueva. Como cambia la firma, se cierran todas las sesiones abiertas. */
export async function cambiarClave(nueva) {
  const sal = randomBytes(16).toString('hex')
  const g = { sal, clave: await resumen(nueva, sal), inicial: await inicialCifrada(sal) }
  await guardar('clave', g)
  return sesion(g)
}

const cookie = (valor, segundos) =>
  `ek-panel=${valor}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${segundos}`

function sesion(g) {
  const caduca = Date.now() + DIAS * 864e5
  return cookie(`${caduca}.${firma(g, caduca)}`, DIAS * 86400)
}
export const abrir = async () => sesion(await cambiada())
export const cerrar = () => cookie('', 0)

export async function dentro(request) {
  const m = /(?:^|;\s*)ek-panel=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get('cookie') || '')
  if (!m || !configurado() || Number(m[1]) <= Date.now()) return false
  return iguales(m[2], firma(await cambiada(), m[1]))
}

export const json = (cuerpo, status = 200, cabeceras = {}) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cabeceras },
  })

/** Si el almacén falla no se deja pasar a nadie: se avisa y ya. */
export const seguro = (f) => async (request) => {
  try {
    return await f(request)
  } catch (e) {
    console.error('Fallo del panel', e)
    return json({ error: 'Ahora mismo no funciona. Prueba otra vez en un momento.' }, 503)
  }
}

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
