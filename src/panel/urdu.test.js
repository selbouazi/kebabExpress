import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { carta } from '../data/menuData.js'
import { dias } from '../data/restaurantData.js'
import urdu from './urdu.js'

const leer = (f) => readFileSync(f, 'utf8')
const huecos = (t) => (t.match(/\{\w+\}/g) || []).sort().join()

test('todo el panel está en urdu', () => {
  const panel = leer('src/pages/Panel.jsx')
  const textos = new Set([...dias, ...carta.map((c) => c.nombre)])
  for (const [, t] of panel.matchAll(/\btr\('([^']+)'/g)) textos.add(t)
  for (const [, t] of panel.matchAll(/(?:texto|nombre): '([^']+)'/g)) textos.add(t)
  for (const [, t] of panel.matchAll(/'([^']+\{precio\}[^']*|Cargando…|Tienes cambios sin guardar|(?:No hay|Algo ha)[^']+)'/g)) textos.add(t)
  for (const f of ['_sesion', 'ajustes', 'sesion'])
    for (const [, , t] of leer(`api/${f}.js`).matchAll(/error: (['`])(.+?)\1/g)) textos.add(t.replace('${MINIMO}', '10'))
  assert.ok(textos.size > 70, `solo ${textos.size}`)
  for (const t of textos) {
    assert.ok(urdu[t], `sin traducir: ${t}`)
    assert.equal(huecos(urdu[t]), huecos(t), t)
  }
})
