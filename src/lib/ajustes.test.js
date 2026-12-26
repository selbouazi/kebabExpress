import test, { afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { plato } from '../data/menuData.js'
import { aplicarAjustes, limpiarAjustes } from './ajustes.js'
import { estadoLocal, textoEstado } from './horario.js'
import { limpiar, precioBase } from './pedido.js'

afterEach(() => aplicarAjustes({}))

test('cambia precios, agotados y oferta, y se puede deshacer', () => {
  aplicarAjustes({ platos: { taco: { precio: 5.5 }, alitas: { agotado: true } }, oferta: { activa: true, dia: 4, precio: 2.5 } })
  assert.equal(precioBase(plato('taco'), 1), 550)
  assert.equal(plato('alitas').agotado, true)
  assert.deepEqual(limpiar([{ id: 'alitas', cantidad: 1 }]), [])
  assert.equal(precioBase(plato('kebab-completo'), 4), 250)
  assert.equal(precioBase(plato('kebab-completo'), 2), 400)
  aplicarAjustes({ oferta: { activa: false, dia: 2, precio: 2.99 } })
  assert.equal(plato('kebab-completo').oferta, undefined)
  aplicarAjustes({})
  assert.equal(precioBase(plato('taco'), 1), 500)
  assert.equal(plato('alitas').agotado, false)
  assert.equal(precioBase(plato('kebab-completo'), 2), 299)
})

test('no deja pasar datos malos', () => {
  const a = limpiarAjustes({
    platos: { taco: { precio: -3 }, alitas: { precio: '5' }, nuggets: { precio: 4 }, inventado: { precio: 1 }, __proto__: { x: 1 } },
    oferta: { dia: 9, precio: 1 }, horario: [{ abre: '25:00', cierra: 'x' }], cerradoHasta: 'mañana', aviso: `  a\n\nb ${'x'.repeat(300)}`,
  })
  assert.deepEqual(a.platos, {})
  assert.deepEqual(a.oferta, { activa: true, dia: 2, precio: 2.99 })
  assert.equal(a.horario.length, 7)
  assert.deepEqual(a.horario[0], { abre: '12:00', cierra: '00:00' })
  assert.equal(a.cerradoHasta, '')
  assert.equal(a.aviso.length, 140)
  for (const x of [null, 3, 'x', []]) assert.equal(limpiarAjustes(x).horario.length, 7)
})

test('días cerrados y vacaciones', () => {
  const lunes = new Date('2026-06-15T18:00:00Z') // lunes, 20:00 en España
  aplicarAjustes({ cerradoHasta: '2026-06-15' })
  assert.equal(textoEstado(estadoLocal(lunes)), 'Cerrado. Abre mañana a las 12:00')
  aplicarAjustes({ cerradoHasta: '2026-06-30' })
  assert.equal(textoEstado(estadoLocal(lunes)), 'Cerrado. Abre el 1 de julio a las 12:00')
  aplicarAjustes({ cerradoHasta: '2026-06-14' })
  assert.equal(estadoLocal(lunes).abierto, true)
  const h = Array(7).fill({ abre: '13:00', cierra: '23:00' })
  h[1] = null
  aplicarAjustes({ horario: h })
  assert.equal(textoEstado(estadoLocal(lunes)), 'Cerrado. Abre mañana a las 13:00')
  aplicarAjustes({ horario: Array(7).fill(null) })
  assert.equal(estadoLocal(lunes), null)
})
