import { useRef, useState } from 'react'
import { Copy, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { plato } from '../data/menuData'
import { dias, local, plataformas, reparto } from '../data/restaurantData'
import { useCarrito } from '../lib/carrito'
import { aHora, horasRecogida, nombreDia } from '../lib/horario'
import { detalle, enlaceWhatsApp, euros, necesitaElegir, precioBase, precioUnidad, textoPedido } from '../lib/pedido'
import { Cantidad, Cerrar, Comida, IconoWhatsApp, Ventana } from './Piezas'

const sugerencias = ['refresco', 'patatas-fritas', 'bote-salsa', 'nuggets']

function Vacio({ cerrar }) {
  const { ultimo, repetir } = useCarrito()
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
      <img src="/chef.svg" alt="" width="1234" height="1341" className="w-52" />
      <p className="text-lg">Aún no me has pedido nada. ¿Qué te pongo?</p>
      <Link to="/carta" onClick={cerrar} className="boton boton-rojo">Ver la carta</Link>
      {ultimo.length > 0 && (
        <div className="mt-4 w-full rounded-2xl bg-arena p-5 text-left">
          <p className="font-bold">Tu último pedido</p>
          <p className="mt-1">{ultimo.map((l) => `${l.cantidad} x ${plato(l.id).nombre}`).join(', ')}</p>
          <button type="button" onClick={repetir} className="boton boton-sol mt-4 w-full">Repetirlo</button>
        </div>
      )}
    </div>
  )
}

function Enviado({ texto, enlace, terminar }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
    } catch {
      setCopiado(false)
    }
  }
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 overflow-y-auto p-6 text-center">
      <img src="/chef.svg" alt="" width="1234" height="1341" className="w-44" />
      <div>
        <h3 className="text-2xl">Falta que le des a enviar</h3>
        <p className="mt-2">
          Te hemos abierto WhatsApp con el pedido escrito. Envíalo y espera a que te lo confirmemos.
        </p>
      </div>
      <button type="button" onClick={terminar} className="boton boton-rojo w-full">Ya lo he enviado</button>
      <div className="grid w-full gap-2 text-left">
        <p className="text-center text-sm text-tinta/75">¿No se te ha abierto?</p>
        <a href={enlace} target="_blank" rel="noopener noreferrer" className="boton boton-borde w-full">
          <IconoWhatsApp /> Abrir WhatsApp otra vez
        </a>
        <button type="button" onClick={copiar} className="boton boton-borde w-full">
          <Copy size={18} aria-hidden="true" /> {copiado ? 'Copiado' : 'Copiar el pedido'}
        </button>
        <a href={`tel:${local.telefonoEnlace}`} className="boton boton-borde w-full">
          <Phone size={18} aria-hidden="true" /> Llamar al {local.telefono}
        </a>
      </div>
    </div>
  )
}

function Linea({ linea, indice }) {
  const { cambiarCantidad, setFicha, estado } = useCarrito()
  const p = plato(linea.id)
  const texto = [...detalle(linea), linea.nota].filter(Boolean).join(' · ')
  return (
    <li className="flex gap-3.5 py-4">
      {p.foto ? (
        <Comida foto={p.foto} sizes="80px" className="size-20 shrink-0" />
      ) : (
        <span className="size-20 shrink-0 rounded-2xl bg-hoja" aria-hidden="true" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3">
          <p className="font-bold leading-tight">{p.nombre}</p>
          <p className="shrink-0 font-bold tabular-nums">{euros(precioUnidad(p, linea.sel, estado?.dia) * linea.cantidad)}</p>
        </div>
        {texto && <p className="mt-0.5 text-sm leading-snug text-tinta/80 wrap-anywhere">{texto}</p>}
        <div className="mt-2 flex items-center justify-between gap-2">
          <Cantidad valor={linea.cantidad} min={0} cambiar={(n) => cambiarCantidad(indice, n)} que={p.nombre} />
          {p.foto && (
            <button type="button" onClick={() => setFicha({ id: linea.id, indice })} className="min-h-11 px-2 font-semibold underline underline-offset-4 hover:text-brasa">
              Cambiar
            </button>
          )}
        </div>
      </div>
    </li>
  )
}

function Sugerencias() {
  const { lineas, anadir, setFicha, estado } = useCarrito()
  const hay = new Set(lineas.map((l) => l.id))
  const lista = sugerencias.map(plato).filter((p) => p && !p.agotado && !hay.has(p.id)).slice(0, 3)
  if (!lista.length) return null
  return (
    <div className="border-t-2 border-tinta/10 py-5">
      <p className="text-lg font-bold">¿Algo más?</p>
      <ul className="mt-3 grid gap-2">
        {lista.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => (necesitaElegir(p) ? setFicha({ id: p.id }) : anadir({ id: p.id, sel: {}, nota: '', cantidad: 1 }))}
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl bg-arena px-4 text-left font-semibold transition-colors hover:bg-sol"
            >
              {p.nombre}
              <span className="tabular-nums">+{euros(precioBase(p, estado?.dia))}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Formulario({ enviado }) {
  const { lineas, total, nombre, setNombre, codigo, estado } = useCarrito()
  const [hora, setHora] = useState('')
  const [nota, setNota] = useState('')
  const [entrega, setEntrega] = useState('recoger')
  const [direccion, setDireccion] = useState('')
  const [error, setError] = useState(null)
  const campoNombre = useRef(null)
  const campoDireccion = useRef(null)

  const horas = horasRecogida(estado)
  const yaMismo = !!estado?.abierto
  const elegida = horas.includes(hora) ? hora : yaMismo ? '' : horas[0]
  const dia = estado && (estado.enDias === 1 ? `mañana ${dias[estado.dia]}` : nombreDia(estado))
  const cuando = elegida ? `${dia} a las ${elegida}` : 'lo antes posible'
  const texto = textoPedido({ lineas, dia: estado?.dia, nombre, cuando, nota, codigo, entrega, direccion })
  const enlace = enlaceWhatsApp(texto)

  const mandar = (e) => {
    const falta = !nombre.trim() ? 'nombre' : entrega === 'domicilio' && !direccion.trim() ? 'direccion' : null
    if (falta) {
      e.preventDefault()
      setError(falta)
      ;(falta === 'nombre' ? campoNombre : campoDireccion).current.focus()
      return
    }
    // el enlace se abre solo; un momento después se cambia la pantalla de aquí
    setTimeout(() => enviado({ texto, enlace }), 300)
  }

  return (
    <>
      <div className="grid gap-4 border-t-2 border-tinta/10 py-5">
        {reparto && (
          <fieldset>
            <legend className="font-bold">¿Cómo lo quieres?</legend>
            <div className="mt-2 flex gap-2">
              {[['recoger', 'Lo recojo'], ['domicilio', 'A domicilio']].map(([v, t]) => (
                <label key={v} className="opcion flex-1 justify-center">
                  <input type="radio" name="entrega" className="sr-only" checked={entrega === v} onChange={() => setEntrega(v)} />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {entrega === 'domicilio' && (
          <div>
            <label htmlFor="direccion" className="font-bold">Dirección</label>
            <input id="direccion" ref={campoDireccion} value={direccion} onChange={(e) => { setDireccion(e.target.value); setError(null) }} autoComplete="street-address" aria-invalid={error === 'direccion'} className="campo mt-1.5" />
            {error === 'direccion' && <p role="alert" className="mt-1.5 font-semibold text-brasa">Escribe la dirección.</p>}
          </div>
        )}
        <div>
          <label htmlFor="nombre" className="font-bold">A nombre de</label>
          <input id="nombre" ref={campoNombre} value={nombre} onChange={(e) => { setNombre(e.target.value); setError(null) }} maxLength={40} autoComplete="given-name" aria-invalid={error === 'nombre'} aria-describedby={error === 'nombre' ? 'error-nombre' : undefined} className="campo mt-1.5" />
          {error === 'nombre' && <p id="error-nombre" role="alert" className="mt-1.5 font-semibold text-brasa">Dinos un nombre para el pedido.</p>}
        </div>
        <div>
          <label htmlFor="hora" className="font-bold">{entrega === 'recoger' ? '¿Cuándo lo recoges?' : '¿Para cuándo?'}</label>
          <select id="hora" value={elegida} onChange={(e) => setHora(e.target.value)} className="campo mt-1.5">
            {yaMismo && <option value="">Lo antes posible</option>}
            {horas.map((h) => <option key={h} value={h}>{dia[0].toUpperCase() + dia.slice(1)} a las {h}</option>)}
          </select>
          {estado && !estado.abierto && (
            <p className="mt-1.5 text-sm">Ahora está cerrado. Abre {nombreDia(estado)} a las {aHora(estado.abre)}.</p>
          )}
        </div>
        <div>
          <label htmlFor="comentario" className="font-bold">Alergias o comentarios</label>
          <textarea id="comentario" value={nota} onChange={(e) => setNota(e.target.value)} maxLength={300} rows={2} className="campo mt-1.5 py-3" />
        </div>
      </div>
      <div className="pie-pedido">
        <p className="flex items-baseline justify-between text-lg font-bold">
          Total <span className="text-2xl tabular-nums">{euros(total)}</span>
        </p>
        <a href={enlace} target="_blank" rel="noopener noreferrer" onClick={mandar} className="boton boton-rojo w-full text-lg">
          <IconoWhatsApp size={22} /> Pedir por WhatsApp
        </a>
        <p className="text-center text-sm text-tinta/80">
          {entrega === 'recoger' ? `Pagas al recogerlo en ${local.calle}.` : 'Pagas al recibirlo.'}
        </p>
        {plataformas.filter((x) => x.url).map((x) => (
          <a key={x.nombre} href={x.url} target="_blank" rel="noopener noreferrer" className="boton boton-borde w-full">
            Pedir en {x.nombre}
          </a>
        ))}
      </div>
    </>
  )
}

export default function Pedido() {
  const { abierto, setAbierto, lineas, terminar, unidades } = useCarrito()
  const [envio, setEnvio] = useState(null)
  const cerrar = () => setAbierto(false)
  const acabar = () => {
    terminar()
    setEnvio(null)
    cerrar()
  }
  return (
    <Ventana abierta={abierto} cerrar={cerrar} titulo="Tu pedido" tipo="ventana-pedido">
      <div className="mantel cinta shrink-0" aria-hidden="true" />
      <div className="flex items-center justify-between border-b-2 border-tinta/10 py-2.5 pl-5 pr-3">
        <h2 className="text-2xl">Tu pedido</h2>
        <Cerrar onClick={cerrar} className="hover:bg-arena" />
      </div>
      {lineas.length === 0 ? (
        <Vacio cerrar={cerrar} />
      ) : envio ? (
        <Enviado {...envio} terminar={acabar} />
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
          <ul className="divide-y-2 divide-tinta/10" aria-label={`${unidades} en el pedido`}>
            {lineas.map((l, i) => <Linea key={`${l.id}-${i}`} linea={l} indice={i} />)}
          </ul>
          <Sugerencias />
          <Formulario enviado={setEnvio} />
        </div>
      )}
    </Ventana>
  )
}
