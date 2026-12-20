import { grupos, plato } from '../data/menuData.js'
import { local } from '../data/restaurantData.js'

/* El dinero se suma en céntimos para no arrastrar decimales. */
const cent = (euros) => Math.round(euros * 100)

export const euros = (c) => `${(c / 100).toFixed(2).replace('.', ',')} €`

/** Precio base de un plato en céntimos. `dia` (0-6) es el día de recogida, por si hay oferta. */
export const precioBase = (p, dia) =>
  p.oferta && p.oferta.dia === dia ? cent(p.oferta.precio) : cent(p.precio)

/** Opciones elegidas de una línea, en el orden de la carta: [{ grupo, opcion }] */
export function elegidas(p, sel = {}) {
  return (p.opciones || []).flatMap((g) => {
    const v = [].concat(sel[g] ?? [])
    return grupos[g].opciones.filter((o) => v.includes(o.id)).map((opcion) => ({ grupo: g, opcion }))
  })
}

export const precioUnidad = (p, sel, dia) =>
  precioBase(p, dia) + elegidas(p, sel).reduce((s, { opcion }) => s + cent(opcion.precio || 0), 0)

/** Primer grupo obligatorio sin elegir, o null si el plato ya se puede añadir. */
export const faltaElegir = (p, sel = {}) =>
  (p.opciones || []).find((g) => grupos[g].obligatorio && !sel[g]) || null

export const necesitaElegir = (p) => faltaElegir(p, {}) !== null

/** Dos líneas con el mismo plato, las mismas opciones y la misma nota son la misma línea. */
export const claveLinea = ({ id, sel = {}, nota = '' }) =>
  [id, ...elegidas(plato(id), sel).map(({ grupo, opcion }) => `${grupo}:${opcion.id}`), nota.trim()].join('|')

/** Deja solo líneas que siguen siendo válidas con la carta de hoy. */
export const limpiar = (lineas) =>
  (Array.isArray(lineas) ? lineas : []).flatMap((l) => {
    const p = l && plato(l.id)
    if (!p || p.agotado) return []
    const cantidad = Math.min(50, Math.max(1, Math.trunc(Number(l.cantidad)) || 1))
    const limpia = { id: l.id, sel: l.sel || {}, nota: String(l.nota || '').slice(0, 140), cantidad }
    const valida = (p.opciones || []).every(
      (g) => !grupos[g].obligatorio || grupos[g].opciones.some((o) => o.id === limpia.sel[g])
    )
    return valida ? [limpia] : []
  })

export const totalPedido = (lineas, dia) =>
  lineas.reduce((s, l) => s + precioUnidad(plato(l.id), l.sel, dia) * l.cantidad, 0)

export const cuantos = (lineas) => lineas.reduce((s, l) => s + l.cantidad, 0)

/** «Carne: Mixto · Bebida: Fanta · Queso · Sin cebolla» */
export function detalle(l) {
  return elegidas(plato(l.id), l.sel).map(({ grupo, opcion }) =>
    grupos[grupo].obligatorio ? `${grupos[grupo].titulo}: ${opcion.nombre}` : opcion.nombre
  )
}

export function textoPedido({ lineas, dia, nombre, cuando, nota, codigo, entrega = 'recoger', direccion = '' }) {
  const cuerpo = lineas.map((l) => {
    const p = plato(l.id)
    const extra = detalle(l)
    if (l.nota?.trim()) extra.push(`Nota: ${l.nota.trim()}`)
    return [
      `*${l.cantidad} x ${p.nombre}* (${euros(precioUnidad(p, l.sel, dia) * l.cantidad)})`,
      ...extra.map((t) => `   - ${t}`),
    ].join('\n')
  })
  return [
    `Hola, quiero hacer este pedido (${codigo}):`,
    cuerpo.join('\n'),
    `*Total: ${euros(totalPedido(lineas, dia))}*`,
    [
      entrega === 'domicilio' ? `A domicilio: ${direccion.trim()}` : `Para recoger: ${cuando}`,
      entrega === 'domicilio' && `Hora: ${cuando}`,
      `A nombre de: ${nombre.trim()}`,
      nota?.trim() && `Comentario: ${nota.trim()}`,
    ]
      .filter(Boolean)
      .join('\n'),
  ].join('\n\n')
}

export const enlaceWhatsApp = (texto) => `https://wa.me/${local.whatsapp}?text=${encodeURIComponent(texto)}`

/** Código corto para reconocer el pedido al recogerlo, sin letras que se confundan. */
export function codigoPedido(azar = Math.random) {
  const L = 'ABCDEFGHJKMNPRSTUVWXYZ'
  return `${L[Math.floor(azar() * L.length)]}${String(Math.floor(azar() * 900) + 100)}`
}
