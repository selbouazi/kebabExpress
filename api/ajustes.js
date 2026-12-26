import { limpiarAjustes } from '../src/lib/ajustes.js'
import { guardar, leer } from './_almacen.js'
import { dentro, json, leerJson } from './_sesion.js'

/** Lo lee toda la web. Si el almacén falla, la web sigue con lo último que tenía. */
export async function GET(request) {
  try {
    const a = limpiarAjustes(await leer())
    // el panel siempre pide lo último; las visitas comparten una copia de 5 minutos, para no pasar del límite gratis del almacén
    const cache = dentro(request) ? 'no-store' : 'public, s-maxage=300'
    return json(a, 200, { 'cache-control': cache })
  } catch (e) {
    console.error('No se han podido leer los ajustes', e)
    return json({ error: 'No se han podido leer los ajustes.' }, 503)
  }
}

export async function PUT(request) {
  if (!dentro(request)) return json({ error: 'Vuelve a entrar en el panel.' }, 401)
  const cuerpo = await leerJson(request)
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) return json({ error: 'Datos no válidos.' }, 400)
  const a = limpiarAjustes(cuerpo)
  try {
    await guardar(a)
  } catch (e) {
    console.error('No se han podido guardar los ajustes', e)
    return json({ error: 'No se ha podido guardar. Prueba otra vez.' }, 503)
  }
  return json(a)
}
