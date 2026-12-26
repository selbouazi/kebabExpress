import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import * as ajustes from './ajustes.js'
import * as sesion from './sesion.js'

const pedir = (modulo, method, cuerpo, cookie) =>
  modulo[method](new Request('http://x/api', {
    method,
    headers: { 'content-type': 'application/json', ...(cookie && { cookie }) },
    ...(cuerpo && { body: JSON.stringify(cuerpo) }),
  }))
const galleta = (r) => r.headers.get('set-cookie').split(';')[0]
const entrar = (clave) => pedir(sesion, 'POST', { clave })

test('cambiar la contraseña desde el panel', async (t) => {
  const carpeta = mkdtempSync(join(tmpdir(), 'panel-'))
  t.after(() => rmSync(carpeta, { recursive: true }))
  t.mock.method(console, 'error', () => {})
  process.env.PANEL_LOCAL = carpeta
  process.env.PANEL_CLAVE = 'clave-inicial-1'

  const movil = galleta(await entrar('clave-inicial-1'))
  const otro = galleta(await entrar('clave-inicial-1'))
  const cambiar = (x, c = movil) => pedir(sesion, 'PUT', x, c)
  const buena = { actual: 'clave-inicial-1', nueva: 'clave-nueva-22' }

  assert.equal((await cambiar(buena, null)).status, 401, 'sin sesión no')
  assert.equal((await cambiar({ ...buena, actual: 'otra-cosa-mala' })).status, 403)
  assert.equal((await cambiar({ ...buena, nueva: 'corta' })).status, 400)
  assert.equal((await cambiar({ ...buena, nueva: ' '.repeat(12) })).status, 400)
  assert.equal((await cambiar({ ...buena, nueva: buena.actual })).status, 400)

  const r = await cambiar(buena)
  assert.equal(r.status, 200)
  assert.ok(!readFileSync(join(carpeta, 'clave.json'), 'utf8').includes('clave-nueva'), 'no se guarda a la vista')
  assert.equal((await pedir(ajustes, 'PUT', {}, galleta(r))).status, 200, 'quien la cambia sigue dentro')
  assert.equal((await pedir(ajustes, 'PUT', {}, otro)).status, 401, 'los demás salen')
  assert.equal((await entrar('clave-inicial-1')).status, 401, 'la vieja ya no vale')
  assert.equal((await entrar('clave-nueva-22')).status, 200)

  process.env.PANEL_CLAVE = 'clave-rescate-3'
  assert.equal((await entrar('clave-nueva-22')).status, 401)
  assert.equal((await entrar('clave-rescate-3')).status, 200, 'cambiarla en Vercel la recupera')
  assert.equal((await pedir(ajustes, 'PUT', {}, galleta(r))).status, 401)

  writeFileSync(join(carpeta, 'clave.json'), 'roto')
  assert.equal((await entrar('clave-rescate-3')).status, 503, 'si falla el almacén, no entra nadie')
})
