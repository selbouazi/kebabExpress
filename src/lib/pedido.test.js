import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { carta, grupos, platos, plato } from '../data/menuData.js'
import { estadoLocal, horasRecogida, textoEstado } from './horario.js'
import {
  claveLinea, enlaceWhatsApp, euros, faltaElegir, limpiar, precioUnidad, textoPedido, totalPedido,
} from './pedido.js'

const MARTES = 2
const LUNES = 1

test('la carta es coherente', () => {
  assert.equal(new Set(platos.map((p) => p.id)).size, platos.length, 'ids repetidos')
  for (const p of platos) {
    assert.ok(p.precio > 0, p.id)
    if (p.menu) assert.ok(plato(p.menu).precio > p.precio, `${p.id}: el menú cuesta más que el plato`)
    for (const g of p.opciones || []) assert.ok(grupos[g], `${p.id}: no existe el grupo ${g}`)
  }
  for (const c of carta)
    for (const p of c.platos) assert.ok(existsSync(`public/recorte/${p.foto}.webp`), `falta la foto de ${p.id}`)
})

test('precios, suplementos y oferta del martes', () => {
  const k = plato('kebab-completo')
  assert.equal(precioUnidad(k, { carne: 'mixto' }, LUNES), 400)
  assert.equal(precioUnidad(k, { carne: 'mixto' }, MARTES), 350)
  assert.equal(precioUnidad(k, { carne: 'pollo', extrasKebab: ['queso', 'doble-carne'] }, MARTES), 450)
  assert.equal(precioUnidad(plato('menu-pizza-patatas'), { pizza: '1', bebida: 'fanta' }, LUNES), 950)
  assert.equal(precioUnidad(plato('menu-pizza-patatas'), { pizza: '8', bebida: 'fanta' }, LUNES), 1050)
  assert.equal(precioUnidad(plato('tiras-pollo'), { tamano: '10' }, LUNES), 1000)
  assert.equal(precioUnidad(plato('durum-gratinado'), { relleno: 'solo-carne', carne: 'pollo' }, LUNES), 700)
  assert.equal(euros(299 * 3), '8,97 €')
})

test('lo obligatorio se pide y las líneas iguales se juntan', () => {
  const m = plato('menu-kebab')
  assert.equal(faltaElegir(m, {}), 'carne')
  assert.equal(faltaElegir(m, { carne: 'pollo' }), 'bebida')
  assert.equal(faltaElegir(m, { carne: 'pollo', bebida: 'fanta' }), null)
  const a = { id: 'menu-kebab', sel: { carne: 'pollo', bebida: 'fanta', quitar: ['sin-tomate', 'sin-cebolla'] } }
  const b = { id: 'menu-kebab', sel: { quitar: ['sin-cebolla', 'sin-tomate'], bebida: 'fanta', carne: 'pollo' }, nota: ' ' }
  assert.equal(claveLinea(a), claveLinea(b))
})

test('un pedido guardado roto o antiguo no rompe nada', () => {
  assert.deepEqual(limpiar(null), [])
  assert.deepEqual(limpiar([{ id: 'ya-no-existe', cantidad: 1 }, null, { id: 'kebab-completo', cantidad: 2 }]), [])
  assert.equal(limpiar([{ id: 'alitas', cantidad: 'x' }])[0].cantidad, 1)
})

test('mensaje de WhatsApp', () => {
  const lineas = [
    { id: 'kebab-completo', sel: { carne: 'mixto', extrasKebab: ['queso'], quitar: ['sin-cebolla'] }, nota: 'poco picante', cantidad: 2 },
    { id: 'patatas-fritas', sel: {}, nota: '', cantidad: 1 },
  ]
  assert.equal(totalPedido(lineas, LUNES), 1200)
  const t = textoPedido({ lineas, dia: LUNES, nombre: ' Ana ', cuando: 'hoy a las 21:15', nota: '', codigo: 'K123' })
  for (const x of ['2 x Kebab completo', '9,00 €', 'Carne: Mixto', 'Queso', 'Sin cebolla', 'Nota: poco picante', 'Total: 12,00 €', 'hoy a las 21:15', 'A nombre de: Ana', 'K123'])
    assert.ok(t.includes(x), x)
  const u = new URL(enlaceWhatsApp(t))
  assert.equal(u.origin + u.pathname, 'https://wa.me/34977663765')
  assert.equal(u.searchParams.get('text'), t)
})

test('horario en la hora de España', () => {
  // 2026-12-20 es domingo; en invierno España va una hora por delante de UTC
  const abierto = estadoLocal(new Date('2026-12-20T20:07:00Z')) // 21:07
  assert.equal(abierto.abierto, true)
  assert.equal(textoEstado(abierto), 'Abierto hasta las 00:00')
  assert.equal(horasRecogida(abierto)[0], '21:30')
  assert.equal(horasRecogida(abierto).at(-1), '23:45')

  const manana = estadoLocal(new Date('2026-12-21T08:00:00Z')) // lunes 9:00
  assert.equal(manana.abierto, false)
  assert.equal(manana.dia, 1)
  assert.equal(textoEstado(manana), 'Cerrado. Abre hoy a las 12:00')
  assert.equal(horasRecogida(manana)[0], '12:15')

  const casiCierre = estadoLocal(new Date('2026-12-20T22:50:00Z')) // 23:50
  assert.equal(casiCierre.abierto, true)
  assert.deepEqual(horasRecogida(casiCierre), [])

  const verano = estadoLocal(new Date('2026-07-07T22:30:00Z')) // miércoles 0:30
  assert.equal(verano.abierto, false)
  assert.equal(verano.dia, 3)
})
