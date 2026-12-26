import { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { grupos, plato } from '../data/menuData'
import { dias } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { euros, faltaElegir, precioBase, precioUnidad } from '../lib/pedido'
import { Cantidad, Cerrar, Comida, Precio, Ventana } from './Piezas'

const signo = (opcion) => (opcion.precio ? `+${euros(opcion.precio * 100)}` : '')

function Grupo({ id, sel, elegir, falta }) {
  const g = grupos[id]
  const valor = [].concat(sel[id] ?? [])
  return (
    <fieldset id={`grupo-${id}`} className="scroll-mt-6">
      <legend className="flex w-full items-baseline gap-3 text-lg font-bold">
        {g.titulo}
        {g.obligatorio && !valor.length && (
          <span className={`text-sm font-semibold ${falta ? 'text-brasa' : 'text-tinta/70'}`}>
            {falta ? 'Falta elegir esto' : 'Elige una'}
          </span>
        )}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {g.opciones.map((o) => (
          <label key={o.id} className={`opcion ${falta ? 'border-brasa' : ''}`}>
            <input
              type={g.varios ? 'checkbox' : 'radio'}
              name={id}
              checked={valor.includes(o.id)}
              onChange={() => elegir(id, o.id)}
              className="sr-only"
            />
            {g.varios && <Check size={16} strokeWidth={3} className="marca" aria-hidden="true" />}
            <span>{o.nombre}</span>
            {o.precio && <span className="font-medium opacity-75">{signo(o)}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Contenido({ inicio, cerrar }) {
  const { lineas, anadir, avisar, estado } = useCarrito()
  const linea = inicio.indice === undefined ? null : lineas[inicio.indice]
  const [id, setId] = useState(inicio.id)
  const [sel, setSel] = useState(linea?.sel ?? {})
  const [nota, setNota] = useState(linea?.nota ?? '')
  const [cantidad, setCantidad] = useState(linea?.cantidad ?? 1)
  const [falta, setFalta] = useState(null)
  const cuerpo = useRef(null)

  const original = plato(inicio.id)
  const p = plato(id)
  const menu = original.menu && plato(original.menu)
  const esMenu = menu && id === menu.id
  const dia = estado?.dia
  const oferta = precioBase(p, dia) < p.precio * 100

  const elegir = (g, o) => {
    setFalta(null)
    setSel((s) => {
      if (!grupos[g].varios) return { ...s, [g]: o }
      const antes = s[g] ?? []
      return { ...s, [g]: antes.includes(o) ? antes.filter((x) => x !== o) : [...antes, o] }
    })
  }

  const enviar = (e) => {
    e.preventDefault()
    const g = faltaElegir(p, sel)
    if (g) {
      setFalta(g)
      const caja = cuerpo.current.querySelector(`#grupo-${g}`)
      caja.scrollIntoView({ block: 'center' })
      caja.querySelector('input').focus({ preventScroll: true })
      return
    }
    // solo las opciones de este plato: al pasar de plato a menú pueden sobrar
    const limpia = Object.fromEntries((p.opciones || []).filter((k) => sel[k]).map((k) => [k, sel[k]]))
    anadir({ id, sel: limpia, nota: nota.trim(), cantidad }, linea ? inicio.indice : null)
    avisar(linea ? `${p.nombre}, cambiado` : `${p.nombre}, añadido a tu pedido`)
    cerrar()
  }

  return (
    <form onSubmit={enviar} noValidate className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[1fr_1.1fr]">
      <div ref={cuerpo} className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents">
        <div className="relative overflow-hidden bg-hoja px-5 lg:h-full">
          <div className="sol grid h-64 place-items-center [--sol:15rem] sm:h-72 lg:h-full lg:[--sol:24rem]">
            <Comida key={p.foto} foto={p.foto} loading="eager" sizes="(min-width: 1024px) 460px, 92vw" className="cambia h-56 w-full drop-shadow-2xl sm:h-64 lg:h-auto lg:w-[108%] lg:max-w-none" />
          </div>
          <Cerrar onClick={cerrar} className="absolute right-3 top-3 z-10 bg-papel text-tinta lg:hidden" />
        </div>
        <div className="relative flex min-h-0 flex-col gap-6 p-5 sm:p-7 lg:overflow-y-auto lg:overscroll-contain lg:pb-28">
          <Cerrar onClick={cerrar} className="absolute right-4 top-4 hidden hover:bg-arena lg:grid" />
          <div className="lg:pr-12">
            <h2 className="text-3xl">{p.nombre}</h2>
            {p.desc && <p className="mt-1.5 text-tinta/80">{p.desc}</p>}
            <p className="mt-3 flex items-center gap-3">
              <Precio centimos={precioBase(p, dia)} className="text-4xl text-brasa" />
              {oferta && <span className="text-tinta/70"><s>{euros(p.precio * 100)}</s> Oferta del {dias[p.oferta.dia]}</span>}
            </p>
          </div>

          {menu && !menu.agotado && (
            <label className="flex cursor-pointer items-center gap-4 rounded-2xl bg-sol p-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-tinta">
              <input type="checkbox" role="switch" checked={esMenu} onChange={() => setId(esMenu ? original.id : menu.id)} className="peer sr-only" />
              <span className="interruptor" aria-hidden="true" />
              <span className="flex-1">
                <span className="block font-bold">Hazlo menú</span>
                <span className="text-sm">{menu.desc.replace(/^[^,]+, /, 'Con ')}</span>
              </span>
              <span className="font-bold">+{euros(precioBase(menu, dia) - precioBase(original, dia))}</span>
            </label>
          )}

          {(p.opciones || []).map((g) => (
            <Grupo key={g} id={g} sel={sel} elegir={elegir} falta={falta === g} />
          ))}

          <div>
            <label htmlFor="nota" className="text-lg font-bold">Algo más</label>
            <input id="nota" value={nota} onChange={(e) => setNota(e.target.value)} maxLength={140} placeholder="Ej.: poca salsa, partido por la mitad" className="campo mt-2.5" />
          </div>

          <p className="text-sm text-tinta/75">
            {p.alergenos?.length ? `Por sus ingredientes lleva ${p.alergenos.join(', ')}. ` : ''}
            Si tienes alguna alergia, pregúntanos antes de pedir. Las fotos son orientativas.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 border-t-2 border-tinta/10 bg-papel p-4 sm:px-7 lg:absolute lg:bottom-0 lg:right-0 lg:w-[calc(100%*1.1/2.1)]">
        <Cantidad valor={cantidad} cambiar={setCantidad} />
        <button type="submit" className="boton boton-rojo flex-1 justify-between px-5">
          <span>{linea ? 'Guardar' : 'Añadir'}</span>
          <span className="tabular-nums">{euros(precioUnidad(p, sel, dia) * cantidad)}</span>
        </button>
      </div>
    </form>
  )
}

export default function FichaPlato() {
  const { ficha, setFicha } = useCarrito()
  const cerrar = () => setFicha(null)
  return (
    <Ventana abierta={!!ficha} cerrar={cerrar} titulo={ficha ? plato(ficha.id).nombre : ''} tipo="ventana-plato">
      <Contenido key={ficha && `${ficha.id}-${ficha.indice}`} inicio={ficha} cerrar={cerrar} />
    </Ventana>
  )
}
