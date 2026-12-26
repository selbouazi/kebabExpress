import { abrir, cerrar, claveBuena, configurado, dentro, json, leerJson } from './_sesion.js'

export const GET = (request) => json({ dentro: dentro(request), configurado: configurado() })

export async function POST(request) {
  if (!configurado()) return json({ error: 'Falta poner la contraseña del panel en Vercel.' }, 503)
  const cuerpo = await leerJson(request)
  if (!claveBuena(cuerpo?.clave)) {
    await new Promise((r) => setTimeout(r, 1000)) // frena a quien prueba contraseñas
    return json({ error: 'Esa contraseña no es.' }, 401)
  }
  return json({ dentro: true }, 200, { 'set-cookie': abrir() })
}

export const DELETE = () => json({ dentro: false }, 200, { 'set-cookie': cerrar() })
