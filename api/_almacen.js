import { get, put } from '@vercel/blob'

/* Un solo archivo privado en Vercel Blob. En tu ordenador (PANEL_LOCAL) es un archivo de .dev/. */
const RUTA = 'panel/ajustes.json'
const enLocal = () => process.env.PANEL_LOCAL

export async function leer() {
  if (enLocal()) {
    const { readFile } = await import('node:fs/promises')
    return readFile(enLocal(), 'utf8').then(JSON.parse, () => ({}))
  }
  const r = await get(RUTA, { access: 'private', useCache: false })
  return r?.stream ? new Response(r.stream).json() : {}
}

export async function guardar(datos) {
  const texto = JSON.stringify(datos)
  if (enLocal()) {
    const { mkdir, writeFile } = await import('node:fs/promises')
    const { dirname } = await import('node:path')
    await mkdir(dirname(enLocal()), { recursive: true })
    return writeFile(enLocal(), texto)
  }
  await put(RUTA, texto, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 })
}
