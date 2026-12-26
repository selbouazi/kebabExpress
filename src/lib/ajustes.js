import { platos, plato } from '../data/menuData.js'
import { cierre, horario } from '../data/restaurantData.js'

/*
  Lo que el dueño cambia desde /panel, encima de los datos de fábrica:
    platos        { id: { precio?, agotado? } }
    oferta        { activa, dia: 0-6, precio }     la del kebab completo
    horario       7 × ({ abre, cierra } | null)    0 = domingo
    cerradoHasta  'AAAA-MM-DD' | ''                cerrado hasta ese día incluido
    aviso         texto que sale arriba de la web
*/
const CON_OFERTA = 'kebab-completo'
const copia = (x) => structuredClone(x)
const fabrica = {
  platos: new Map(platos.map((p) => [p.id, p.precio])),
  oferta: { activa: true, ...plato(CON_OFERTA).oferta },
  horario: copia(horario),
}

const esPrecio = (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0.1 && n <= 200
const redondo = (n) => Math.round(n * 100) / 100
const esHora = (h) => typeof h === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(h)
const esFecha = (f) => typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f) && !Number.isNaN(Date.parse(f))

/** Se queda solo con lo que está bien formado. La usan el servidor al guardar y la web al leer. */
export function limpiarAjustes(a) {
  const x = a && typeof a === 'object' ? a : {}
  const r = { platos: {}, oferta: copia(fabrica.oferta), horario: copia(fabrica.horario), cerradoHasta: '', aviso: '' }
  for (const [id, original] of fabrica.platos) {
    const p = x.platos && Object.hasOwn(x.platos, id) ? x.platos[id] : null
    if (!p || typeof p !== 'object') continue
    const c = {}
    if (esPrecio(p.precio) && redondo(p.precio) !== original) c.precio = redondo(p.precio)
    if (p.agotado === true) c.agotado = true
    if (Object.keys(c).length) r.platos[id] = c
  }
  const o = x.oferta
  if (o && Number.isInteger(o.dia) && o.dia >= 0 && o.dia <= 6 && esPrecio(o.precio)) {
    r.oferta = { activa: o.activa !== false, dia: o.dia, precio: redondo(o.precio) }
  }
  if (Array.isArray(x.horario) && x.horario.length === 7) {
    r.horario = x.horario.map((h, i) =>
      h === null ? null : h && esHora(h.abre) && esHora(h.cierra) ? { abre: h.abre, cierra: h.cierra } : copia(fabrica.horario[i])
    )
  }
  if (esFecha(x.cerradoHasta)) r.cerradoHasta = x.cerradoHasta
  if (typeof x.aviso === 'string') r.aviso = x.aviso.replace(/\s+/g, ' ').trim().slice(0, 140)
  return r
}

/** Pone los ajustes sobre la carta y el horario que usa toda la web. */
export function aplicarAjustes(crudo) {
  const a = limpiarAjustes(crudo)
  for (const p of platos) {
    p.precio = a.platos[p.id]?.precio ?? fabrica.platos.get(p.id)
    p.agotado = a.platos[p.id]?.agotado ?? false
  }
  const k = plato(CON_OFERTA)
  if (a.oferta.activa && a.oferta.precio < k.precio) k.oferta = { dia: a.oferta.dia, precio: a.oferta.precio }
  else delete k.oferta
  horario.splice(0, 7, ...a.horario)
  cierre.hasta = a.cerradoHasta
  return a
}

export const precioFabrica = (id) => fabrica.platos.get(id)
