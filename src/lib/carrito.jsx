import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { aplicarAjustes } from './ajustes'
import { estadoLocal } from './horario'
import { claveLinea, codigoPedido, cuantos, limpiar, totalPedido } from './pedido'

const Contexto = createContext(null)
export const useCarrito = () => useContext(Contexto)

/* Si el navegador no deja guardar (modo privado), el pedido funciona igual, solo que no se recuerda. */
const leer = (clave, vacio) => {
  try {
    return JSON.parse(localStorage.getItem(clave)) ?? vacio
  } catch {
    return vacio
  }
}
const guardar = (clave, valor) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    /* sin sitio o sin permiso */
  }
}

/* Lo último que puso el dueño, para no enseñar ni un momento los precios viejos. */
aplicarAjustes(leer('ek-ajustes', {}))

function useEstado(ajustes) {
  const [estado, setEstado] = useState(() => estadoLocal())
  useEffect(() => {
    const mirar = () => setEstado(estadoLocal())
    mirar()
    const t = setInterval(mirar, 30000)
    document.addEventListener('visibilitychange', mirar)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', mirar)
    }
  }, [ajustes])
  return estado
}

export function ProveedorCarrito({ children }) {
  const [ajustes, setAjustes] = useState(() => leer('ek-ajustes', {}))
  const estado = useEstado(ajustes)
  const [lineas, setLineas] = useState(() => limpiar(leer('ek-carrito', [])))
  const [ultimo, setUltimo] = useState(() => limpiar(leer('ek-ultimo', [])))
  const [nombre, setNombre] = useState(() => String(leer('ek-nombre', '')))
  const [codigo, setCodigo] = useState(() => codigoPedido())
  const [ficha, setFicha] = useState(null) // { id, indice? }
  const [abierto, setAbierto] = useState(false)
  const [aviso, setAviso] = useState({ n: 0, texto: '' })

  useEffect(() => guardar('ek-carrito', lineas), [lineas])
  useEffect(() => guardar('ek-ultimo', ultimo), [ultimo])
  useEffect(() => guardar('ek-nombre', nombre), [nombre])

  /** Cambia precios, agotados y horario en toda la web; lo agotado sale del pedido. */
  const ponerAjustes = useCallback((crudo) => {
    const a = aplicarAjustes(crudo)
    guardar('ek-ajustes', a)
    setAjustes(a)
    setLineas(limpiar)
  }, [])
  useEffect(() => {
    if (location.pathname === '/panel') return
    fetch('/api/ajustes')
      .then((r) => (r.ok ? r.json() : null))
      .then((a) => a && ponerAjustes(a))
      .catch(() => { /* sin conexión: se queda lo último */ })
  }, [ponerAjustes])

  const anadir = useCallback((linea, indice = null) => {
    setLineas((antes) => {
      const resto = indice === null ? antes : antes.filter((_, i) => i !== indice)
      const igual = resto.findIndex((l) => claveLinea(l) === claveLinea(linea))
      if (igual >= 0) {
        return resto.map((l, i) =>
          i === igual ? { ...l, cantidad: Math.min(50, l.cantidad + linea.cantidad) } : l
        )
      }
      const nuevo = [...resto]
      nuevo.splice(indice ?? resto.length, 0, linea)
      return nuevo
    })
  }, [])

  const avisar = useCallback((texto) => setAviso((a) => ({ n: a.n + 1, texto })), [])

  const cambiarCantidad = useCallback((indice, cantidad) => {
    setLineas((antes) =>
      cantidad < 1
        ? antes.filter((_, i) => i !== indice)
        : antes.map((l, i) => (i === indice ? { ...l, cantidad: Math.min(50, cantidad) } : l))
    )
  }, [])

  /** El cliente confirma que ya lo ha mandado: se guarda para repetirlo y se empieza de cero. */
  const terminar = useCallback(() => {
    setUltimo(lineas)
    setLineas([])
    setCodigo(codigoPedido())
  }, [lineas])

  const valor = useMemo(
    () => ({
      ajustes, ponerAjustes, estado, lineas, ultimo, nombre, setNombre, codigo, ficha, setFicha, abierto, setAbierto, aviso, avisar,
      anadir, cambiarCantidad, terminar,
      repetir: () => setLineas(ultimo),
      vaciar: () => setLineas([]),
      total: totalPedido(lineas, estado?.dia),
      unidades: cuantos(lineas),
    }),
    [ajustes, ponerAjustes, estado, lineas, ultimo, nombre, codigo, ficha, abierto, aviso, avisar, anadir, cambiarCantidad, terminar]
  )
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}
