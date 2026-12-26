import { useEffect, useState } from 'react'
import { Check, LogOut } from 'lucide-react'
import { carta, plato } from '../data/menuData'
import { dias } from '../data/restaurantData'
import { limpiarAjustes, precioFabrica } from '../lib/ajustes'
import { useCarrito } from '../lib/carrito'
import { ahoraLocal } from '../lib/horario'

async function api(ruta, method = 'GET', cuerpo) {
  let r
  try {
    r = await fetch(`/api/${ruta}`, {
      method,
      ...(cuerpo && { headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo) }),
    })
  } catch {
    throw new Error('No hay conexión. Prueba otra vez.')
  }
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(d.error || 'Algo ha fallado. Prueba otra vez.'), { status: r.status })
  return d
}

const aTexto = (n) => n.toFixed(2).replace('.', ',')
const aNumero = (t) => (/^\s*\d{1,3}([.,]\d{1,2})?\s*$/.test(t) ? Number(t.replace(',', '.')) : NaN)

function Entrar({ alEntrar }) {
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [yendo, setYendo] = useState(false)
  const enviar = async (e) => {
    e.preventDefault()
    setYendo(true)
    setError('')
    try {
      await api('sesion', 'POST', { clave })
      alEntrar()
    } catch (x) {
      setError(x.message)
      setYendo(false)
    }
  }
  return (
    <main className="tono-noche grid min-h-screen place-items-center p-5">
      <form onSubmit={enviar} className="w-full max-w-sm rounded-[2rem] bg-papel p-7 text-tinta">
        <img src="/rotulo.svg" alt="Express Kebab" width="1600" height="693" className="mx-auto w-56" />
        <h1 className="mt-5 text-center text-2xl">Panel del local</h1>
        <label htmlFor="clave" className="mt-6 block font-bold">Contraseña</label>
        <input id="clave" type="password" autoComplete="current-password" required value={clave} onChange={(e) => setClave(e.target.value)} aria-invalid={!!error} className="campo mt-1.5" />
        {error && <p role="alert" className="mt-2 font-bold text-brasa">{error}</p>}
        <button type="submit" disabled={yendo} className="boton boton-rojo mt-5 w-full disabled:opacity-60">{yendo ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </main>
  )
}

function CampoPrecio({ id, valor, cambiar, etiqueta }) {
  const [texto, setTexto] = useState(aTexto(valor))
  const n = aNumero(texto)
  const mal = !(n >= 0.1 && n <= 200)
  return (
    <span className="relative block w-24 shrink-0">
      <input
        id={id} aria-label={etiqueta} inputMode="decimal" value={texto} aria-invalid={mal}
        onChange={(e) => {
          setTexto(e.target.value)
          const m = aNumero(e.target.value)
          cambiar(m >= 0.1 && m <= 200 ? m : null)
        }}
        onBlur={() => !mal && setTexto(aTexto(n))}
        className="campo !pr-8 text-right font-bold tabular-nums"
      />
      <span className="pointer-events-none absolute right-3 top-3" aria-hidden="true">€</span>
    </span>
  )
}

function Interruptor({ activo, cambiar, children, className = '' }) {
  return (
    <label className={`flex min-h-11 items-center gap-3 rounded-full has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${className}`}>
      <input type="checkbox" role="switch" checked={activo} onChange={(e) => cambiar(e.target.checked)} className="peer sr-only" />
      <span className="interruptor" aria-hidden="true" />
      <span className="font-bold">{children}</span>
    </label>
  )
}

const Bloque = ({ titulo, children }) => (
  <section className="rounded-[1.75rem] bg-white p-5 sm:p-7">
    <h2 className="text-2xl sm:text-3xl">{titulo}</h2>
    <div className="mt-4">{children}</div>
  </section>
)

function Ajustes({ inicial, salir, sinSesion }) {
  const { ponerAjustes } = useCarrito()
  const [guardado, setGuardado] = useState(inicial)
  const [a, setA] = useState(inicial)
  const [malos, setMalos] = useState({})
  const [estado, setEstado] = useState({ tipo: '', texto: '' })
  const hoy = ahoraLocal().fecha
  const cambiado = JSON.stringify(a) !== JSON.stringify(guardado)
  const hayMalos = Object.values(malos).some(Boolean)
  const poner = (x) => { setEstado({ tipo: '', texto: '' }); setA((v) => ({ ...v, ...x })) }
  const precioMalo = (k, mal) => setMalos((m) => ({ ...m, [k]: mal }))

  useEffect(() => {
    if (!cambiado) return
    const f = (e) => e.preventDefault()
    window.addEventListener('beforeunload', f)
    return () => window.removeEventListener('beforeunload', f)
  }, [cambiado])

  const ponerPlato = (id, x) =>
    setA((v) => {
      setEstado({ tipo: '', texto: '' })
      return { ...v, platos: limpiarAjustes({ platos: { ...v.platos, [id]: { ...v.platos[id], ...x } } }).platos }
    })
  const guardar = async () => {
    setEstado({ tipo: 'yendo', texto: 'Guardando…' })
    try {
      const d = await api('ajustes', 'PUT', a)
      setGuardado(d)
      setA(d)
      ponerAjustes(d)
      setEstado({ tipo: 'bien', texto: 'Guardado. En la web se ve en 5 minutos como mucho.' })
    } catch (e) {
      if (e.status === 401) return sinSesion()
      setEstado({ tipo: 'mal', texto: e.message })
    }
  }
  const agotados = Object.values(a.platos).filter((p) => p.agotado).length
  const horario = (d, h) => poner({ horario: a.horario.map((x, i) => (i === d ? h : x)) })

  return (
    <main className="min-h-screen bg-arena pb-32">
      <header className="bg-noche text-papel">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
          <img src="/rotulo.svg" alt="Express Kebab" width="1600" height="693" className="h-14 w-auto" />
          <button type="button" onClick={salir} className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-sol"><LogOut size={18} aria-hidden="true" /> Salir</button>
        </div>
      </header>
      <div className="mx-auto grid max-w-3xl gap-5 px-4 py-6">
        <h1 className="sr-only">Panel del local</h1>

        <Bloque titulo="Hoy">
          <Interruptor activo={a.cerradoHasta >= hoy} cambiar={(si) => poner({ cerradoHasta: si ? hoy : '' })}>Cerrado hoy o de vacaciones</Interruptor>
          {a.cerradoHasta >= hoy && (
            <div className="mt-3">
              <label htmlFor="hasta" className="font-bold">Cerrado hasta el final de este día</label>
              <input id="hasta" type="date" min={hoy} value={a.cerradoHasta} onChange={(e) => e.target.value && poner({ cerradoHasta: e.target.value })} className="campo mt-1.5 max-w-60" />
            </div>
          )}
          <label htmlFor="aviso" className="mt-5 block font-bold">Aviso arriba de la web</label>
          <input id="aviso" value={a.aviso} maxLength={140} onChange={(e) => poner({ aviso: e.target.value })} placeholder="Ej.: El 1 de enero cerramos" className="campo mt-1.5" />
          <p className="mt-1.5 text-sm text-tinta/75">Déjalo vacío para que no salga nada.</p>
        </Bloque>

        <Bloque titulo="Oferta del kebab completo">
          <Interruptor activo={a.oferta.activa} cambiar={(activa) => poner({ oferta: { ...a.oferta, activa } })}>Oferta puesta</Interruptor>
          {a.oferta.activa && (
            <div className="mt-3 flex flex-wrap items-end gap-4">
              <div>
                <label htmlFor="dia-oferta" className="font-bold">Día</label>
                <select id="dia-oferta" value={a.oferta.dia} onChange={(e) => poner({ oferta: { ...a.oferta, dia: Number(e.target.value) } })} className="campo mt-1.5">
                  {[1, 2, 3, 4, 5, 6, 0].map((d) => <option key={d} value={d}>{dias[d][0].toUpperCase() + dias[d].slice(1)}</option>)}
                </select>
              </div>
              <div>
                <span className="mb-1.5 block font-bold">Precio</span>
                <CampoPrecio etiqueta="Precio de la oferta" valor={a.oferta.precio} cambiar={(n) => { precioMalo('oferta', n === null); if (n !== null) poner({ oferta: { ...a.oferta, precio: n } }) }} />
              </div>
            </div>
          )}
          {a.oferta.activa && a.oferta.precio >= (a.platos['kebab-completo']?.precio ?? precioFabrica('kebab-completo')) && (
            <p className="mt-3 font-bold text-brasa">No es más barato que el precio normal, así que en la web no saldrá como oferta.</p>
          )}
        </Bloque>

        <Bloque titulo="Carta">
          <p className="mb-3 text-tinta/80">Apaga lo que se haya acabado y cambia los precios.{agotados > 0 && ` Ahora hay ${agotados} sin existencias.`}</p>
          {carta.map((c) => (
            <details key={c.id} className="group border-t border-tinta/15">
              <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between text-lg font-bold">
                {c.nombre}
                <span className="font-medium text-tinta/75">{c.platos.length}<span className="ml-3 inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span></span>
              </summary>
              <ul className="pb-3">
                {c.platos.map((p) => {
                  const x = a.platos[p.id] ?? {}
                  return (
                    <li key={p.id} className="flex items-center gap-3 py-2">
                      <Interruptor activo={!x.agotado} cambiar={(si) => ponerPlato(p.id, { agotado: !si })} className="min-w-0 flex-1">
                        <span className={x.agotado ? 'text-tinta/70 line-through' : ''}>{plato(p.id).nombre}</span>
                        {x.agotado && <span className="ml-2 text-brasa">Agotado</span>}
                      </Interruptor>
                      <CampoPrecio etiqueta={`Precio de ${p.nombre}`} valor={x.precio ?? precioFabrica(p.id)} cambiar={(n) => { precioMalo(p.id, n === null); if (n !== null) ponerPlato(p.id, { precio: n }) }} />
                    </li>
                  )
                })}
              </ul>
            </details>
          ))}
        </Bloque>

        <Bloque titulo="Horario">
          <ul className="grid gap-2">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => {
              const h = a.horario[d]
              return (
                <li key={d} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-tinta/15 py-2 first:border-0">
                  <Interruptor activo={!!h} cambiar={(si) => horario(d, si ? { abre: '12:00', cierra: '00:00' } : null)} className="w-40"><span className="inline-block first-letter:uppercase">{dias[d]}</span></Interruptor>
                  {h ? (
                    <span className="flex items-center gap-2">
                      <input type="time" aria-label={`Abre el ${dias[d]}`} value={h.abre} onChange={(e) => e.target.value && horario(d, { ...h, abre: e.target.value })} className="campo !w-28" />
                      a
                      <input type="time" aria-label={`Cierra el ${dias[d]}`} value={h.cierra} onChange={(e) => e.target.value && horario(d, { ...h, cierra: e.target.value })} className="campo !w-28" />
                    </span>
                  ) : <span>Cerrado</span>}
                </li>
              )
            })}
          </ul>
        </Bloque>
      </div>

      <div className="fixed inset-x-0 bottom-0 bg-noche p-3 text-papel">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-1">
          <p role="status" className={`font-bold ${estado.tipo === 'mal' || hayMalos ? 'text-sol' : ''}`}>
            {hayMalos ? 'Hay un precio mal escrito.' : estado.texto || (cambiado ? 'Tienes cambios sin guardar.' : 'Todo guardado.')}
          </p>
          <button type="button" onClick={guardar} disabled={!cambiado || hayMalos || estado.tipo === 'yendo'} className="boton boton-sol shrink-0 disabled:opacity-40"><Check size={19} aria-hidden="true" /> Guardar</button>
        </div>
      </div>
    </main>
  )
}

export default function Panel() {
  const [vista, setVista] = useState({ que: 'cargando' })
  const cargar = async () => {
    try {
      const s = await api('sesion')
      if (!s.dentro) return setVista({ que: 'entrar' })
      setVista({ que: 'ajustes', datos: limpiarAjustes(await api('ajustes?panel')) })
    } catch (e) {
      setVista({ que: 'error', texto: e.message })
    }
  }
  useEffect(() => {
    const m = document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' }))
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargar()
    return () => m.remove()
  }, [])
  const salir = async () => {
    await api('sesion', 'DELETE').catch(() => {})
    setVista({ que: 'entrar' })
  }
  if (vista.que === 'ajustes') return <Ajustes inicial={vista.datos} salir={salir} sinSesion={() => setVista({ que: 'entrar' })} />
  if (vista.que === 'entrar') return <Entrar alEntrar={cargar} />
  return (
    <main className="tono-noche grid min-h-screen place-content-center gap-5 p-6 text-center">
      <p role="status">{vista.que === 'error' ? vista.texto : 'Cargando…'}</p>
      {vista.que === 'error' && <button type="button" onClick={cargar} className="boton boton-sol">Probar otra vez</button>}
    </main>
  )
}
