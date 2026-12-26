import { get, put } from '@vercel/blob'

/* Archivos JSON privados en Vercel Blob. En tu ordenador (PANEL_LOCAL) son archivos de esa carpeta. */
const enLocal = (nombre) => process.env.PANEL_LOCAL && `${process.env.PANEL_LOCAL}/${nombre}.json`
const ruta = (nombre) => `panel/${nombre}.json`

/** Lo guardado, o {} si aún no hay nada. Si el almacén falla, lanza el error. */
export async function leer(nombre) {
  if (enLocal(nombre)) {
    const { readFile } = await import('node:fs/promises')
    const t = await readFile(enLocal(nombre), 'utf8').catch((e) => {
      if (e.code === 'ENOENT') return '{}'
      throw e
    })
    return JSON.parse(t)
  }
  const r = await get(ruta(nombre), { access: 'private', useCache: false })
  return r?.stream ? new Response(r.stream).json() : {}
}

export async function guardar(nombre, datos) {
  const texto = JSON.stringify(datos)
  if (enLocal(nombre)) {
    const { mkdir, writeFile } = await import('node:fs/promises')
    await mkdir(process.env.PANEL_LOCAL, { recursive: true })
    return writeFile(enLocal(nombre), texto)
  }
  await put(ruta(nombre), texto, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 })
}
