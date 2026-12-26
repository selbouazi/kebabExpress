import { abrir, cambiarClave, cerrar, claveBuena, claveValida, configurado, dentro, json, leerJson, MINIMO, seguro } from './_sesion.js'

const frenar = () => new Promise((r) => setTimeout(r, 1000)) // a quien prueba contraseñas

export const GET = seguro(async (request) => json({ dentro: await dentro(request), configurado: configurado() }))

/** Entrar. */
export const POST = seguro(async (request) => {
  if (!configurado()) return json({ error: 'Falta poner la contraseña del panel en Vercel.' }, 503)
  const cuerpo = await leerJson(request)
  if (!(await claveBuena(cuerpo?.clave))) {
    await frenar()
    return json({ error: 'Esa contraseña no es.' }, 401)
  }
  return json({ dentro: true }, 200, { 'set-cookie': await abrir() })
})

/** Cambiar la contraseña: hay que estar dentro y saber la actual. */
export const PUT = seguro(async (request) => {
  if (!(await dentro(request))) return json({ error: 'Vuelve a entrar en el panel.' }, 401)
  const cuerpo = await leerJson(request)
  if (!(await claveBuena(cuerpo?.actual))) {
    await frenar()
    return json({ error: 'La contraseña actual no es esa.' }, 403)
  }
  if (!claveValida(cuerpo.nueva)) return json({ error: `La nueva tiene que tener ${MINIMO} caracteres o más.` }, 400)
  if (cuerpo.nueva === cuerpo.actual) return json({ error: 'La nueva es igual que la de ahora.' }, 400)
  return json({ dentro: true }, 200, { 'set-cookie': await cambiarClave(cuerpo.nueva) })
})

export const DELETE = () => json({ dentro: false }, 200, { 'set-cookie': cerrar() })
