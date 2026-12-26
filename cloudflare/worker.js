/*
  La web en Cloudflare. Los archivos de dist/ los sirve Cloudflare solo; aquí únicamente llega /api.
  Usa las mismas funciones que Vercel (carpeta api/) y guarda en una base D1 en vez de en Vercel Blob.
*/
import * as ajustes from '../api/ajustes.js'
import * as sesion from '../api/sesion.js'
import { usarBase } from '../api/_almacen.js'

const rutas = { '/api/ajustes': ajustes, '/api/sesion': sesion }
const metodos = ['GET', 'POST', 'PUT', 'DELETE']

export default {
  async fetch(request, env) {
    const modulo = rutas[new URL(request.url).pathname]
    if (!modulo) return new Response('No existe', { status: 404 })
    if (!metodos.includes(request.method) || !modulo[request.method]) return new Response(null, { status: 405 })
    usarBase(env.BASE)
    return modulo[request.method](request)
  },
}
