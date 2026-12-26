import { useEffect, useState } from 'react'
import { Check, ExternalLink, LogOut, Minus, Pencil, Plus } from 'lucide-react'
import Pestanas from '../components/Pestanas'
import { Cerrar, Comida, Precio, Ventana } from '../components/Piezas'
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

const vale = (n) => n >= 0.1 && n <= 200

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
    <main className="tono-noche relative isolate grid min-h-screen place-items-center overflow-hidden p-5">
      <img src="/fachada.webp" alt="" className="absolute inset-0 -z-20 size-full object-cover object-[35%_0]" />
      <div className="absolute inset-0 -z-10 bg-noche/70" aria-hidden="true" />
      <form onSubmit={enviar} className="relative mt-32 w-full max-w-sm rounded-[2rem] bg-papel p-7 pt-14 text-tinta">
        <img src="/chef.svg" alt="" width="1234" height="1341" className="cocinero absolute -top-32 left-1/2 -ml-20 h-auto w-40" />
        <h1 className="text-center text-3xl">Panel del local</h1>
        <label htmlFor="clave" className="mt-6 block font-bold">Contraseña</label>
        <input id="clave" type="password" autoComplete="current-password" required value={clave} onChange={(e) => setClave(e.target.value)} aria-invalid={!!error} className="campo mt-1.5" />
        {error && <p role="alert" className="mt-2 font-bold text-brasa">{error}</p>}
        <button type="submit" disabled={yendo} className="boton boton-rojo mt-5 w-full disabled:opacity-60">{yendo ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </main>
  )
}

/** Precio en grande, con botones para subir y bajar. Solo avisa cuando lo escrito vale. */
function CampoPrecio({ valor, cambiar }) {
  const [texto, setTexto] = useState(aTexto(valor))
  const n = aNumero(texto)
  const mal = !vale(n)
  const poner = (t) => {
    setTexto(t)
    if (vale(aNumero(t))) cambiar(aNumero(t))
  }
  const mover = (d) => poner(aTexto(Math.min(200, Math.max(0.5, Math.round((n + d) * 100) / 100))))
  const boton = 'grid size-14 shrink-0 place-items-center rounded-full bg-arena transition-colors hover:bg-sol disabled:opacity-40'
  return (
    <div>
      <div className="flex items-center gap-3">
        <button type="button" disabled={mal} onClick={() => mover(-0.5)} aria-label="Bajar 50 céntimos" className={boton}><Minus size={24} aria-hidden="true" /></button>
        <span className="relative block w-40">
          <input aria-label="Precio en euros" inputMode="decimal" value={texto} aria-invalid={mal} onChange={(e) => poner(e.target.value)} onFocus={(e) => e.target.select()} onBlur={() => !mal && setTexto(aTexto(n))} className="campo font-precio !min-h-16 !pr-11 text-right !text-4xl text-brasa" />
          <span className="font-precio pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-brasa" aria-hidden="true">€</span>
        </span>
        <button type="button" disabled={mal} onClick={() => mover(0.5)} aria-label="Subir 50 céntimos" className={boton}><Plus size={24} aria-hidden="true" /></button>
      </div>
      {mal && <p role="alert" className="mt-2 font-bold text-brasa">Escribe un precio, por ejemplo 4,50.</p>}
    </div>
  )
}

function Interruptor({ activo, cambiar, children, className = '' }) {
  return (
    <label className={`flex min-h-11 items-center gap-3 rounded-full font-bold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${className}`}>
      <input type="checkbox" role="switch" checked={activo} onChange={(e) => cambiar(e.target.checked)} className="peer sr-only" />
      <span className="interruptor" aria-hidden="true" />
      <span>{children}</span>
    </label>
  )
}

/** Si queda o no, a mano en cada plato. */
const Queda = ({ p, x, poner }) => (
  <Interruptor activo={!x.agotado} cambiar={(si) => poner(p.id, { agotado: !si })} className="relative z-[2] !gap-2 whitespace-nowrap text-[.95rem]">
    <span className="sr-only">{p.nombre}: </span>{x.agotado ? 'No queda' : 'Queda'}
  </Interruptor>
)

const Cambiado = () => <span className="rounded-full bg-brasa px-2.5 py-0.5 text-sm font-bold text-white">Sin guardar</span>

/** La misma tarjeta que ve el cliente; al tocarla se cambia el precio. */
function Tarjeta({ p, x, nuevo, abrir, poner }) {
  return (
    <li className="plato [--sale:2.25rem] lg:[--sale:3.5rem]">
      <div className="relative -mt-9 h-34 px-3 sm:h-48 lg:-mt-14 lg:h-56 lg:px-5">
        <Comida foto={p.foto} sizes="(min-width: 1024px) 290px, 44vw" className={`mx-auto size-full object-bottom ${x.agotado ? 'opacity-60 grayscale' : ''}`} />
        {nuevo && <span className="absolute left-3 top-10 lg:left-5 lg:top-16"><Cambiado /></span>}
      </div>
      <div className="relative flex flex-1 flex-col px-4 pb-3 pt-4 lg:px-6 lg:pb-5">
        <h3 className="text-[1.12rem] leading-[1.15] sm:text-[1.4rem]">
          <button type="button" onClick={() => abrir(p.id)} className="text-left before:absolute before:inset-x-0 before:-top-60 before:bottom-0 before:z-[1] before:rounded-3xl">{p.nombre}<span className="sr-only">, cambiar precio</span></button>
        </h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-3">
          <span className="flex items-center gap-2 text-(--precio)">
            <Precio centimos={x.precio * 100} className="text-[2rem] sm:text-[2.6rem]" />
            <Pencil size={17} aria-hidden="true" />
          </span>
          <Queda p={p} x={x} poner={poner} />
        </div>
      </div>
    </li>
  )
}

/** Las pizzas, en lista y por número, como en la web. */
function Fila({ p, x, nuevo, abrir, poner }) {
  return (
    <li className="relative flex items-center gap-3 border-b border-tinta/15 py-2 lg:gap-5">
      <span className="font-rotulo w-9 shrink-0 text-2xl italic text-brasa lg:w-14 lg:text-4xl">{p.desc.match(/\d+/)[0]}</span>
      <Comida foto={p.foto} sizes="110px" className={`h-16 w-[5.2rem] shrink-0 max-[420px]:hidden lg:h-20 lg:w-28 ${x.agotado ? 'opacity-60 grayscale' : ''}`} />
      <span className="min-w-0 flex-1">
        <button type="button" onClick={() => abrir(p.id)} className="text-left text-lg font-bold leading-tight before:absolute before:inset-0 before:z-[1] lg:text-xl">{p.nombre}<span className="sr-only">, cambiar precio</span></button>
        <span className="flex items-center gap-2 text-brasa"><Precio centimos={x.precio * 100} className="text-2xl" /><Pencil size={15} aria-hidden="true" />{nuevo && <Cambiado />}</span>
      </span>
      <Queda p={p} x={x} poner={poner} />
    </li>
  )
}

/** Ventana para cambiar algo, con la foto sobre el círculo amarillo como en la web. */
function Editar({ foto, titulo, cerrar, children }) {
  return (
    <div className="grid min-h-0 overflow-y-auto lg:h-full lg:grid-cols-2">
      <div className="grid place-items-center bg-hoja p-5 lg:p-10">
        <div className="sol w-full [--sol:min(78%,13rem)] lg:[--sol:84%]"><Comida foto={foto} sizes="(min-width: 1024px) 420px, 60vw" className="mx-auto h-44 w-full lg:h-80" /></div>
      </div>
      <div className="flex flex-col gap-6 p-6 lg:p-9">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-3xl">{titulo}</h2>
          <Cerrar onClick={cerrar} className="-mr-2 -mt-1 shrink-0 hover:bg-arena" />
        </div>
        {children}
        <button type="button" onClick={cerrar} className="boton boton-rojo mt-auto w-full">Listo</button>
      </div>
    </div>
  )
}

const partes = [{ id: 'hoy', nombre: 'Hoy' }, { id: 'oferta', nombre: 'Oferta' }, ...carta, { id: 'horario', nombre: 'Horario' }]
const tonos = { burgers: 'tono-sol', pizzas: 'tono-papel' }
const semana = [1, 2, 3, 4, 5, 6, 0]
const fechaLarga = (f) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(f))

function Ajustes({ inicial, salir, sinSesion }) {
  const { ponerAjustes } = useCarrito()
  const [guardado, setGuardado] = useState(inicial)
  const [a, setA] = useState(inicial)
  const [abierto, setAbierto] = useState(null) // id de plato, o 'oferta'
  const [estado, setEstado] = useState({ tipo: '', texto: '' })
  const { fecha: hoy, dia } = ahoraLocal()
  const cambiado = JSON.stringify(a) !== JSON.stringify(guardado)
  const poner = (x) => { setEstado({ tipo: '', texto: '' }); setA((v) => ({ ...v, ...x })) }

  useEffect(() => {
    if (!cambiado) return
    const f = (e) => e.preventDefault()
    window.addEventListener('beforeunload', f)
    return () => window.removeEventListener('beforeunload', f)
  }, [cambiado])

  useEffect(() => {
    if (estado.tipo !== 'bien') return
    const t = setTimeout(() => setEstado({ tipo: '', texto: '' }), 7000)
    return () => clearTimeout(t)
  }, [estado])

  const ver = (id) => ({ agotado: false, precio: precioFabrica(id), ...a.platos[id] })
  const esNuevo = (id) => JSON.stringify(a.platos[id]) !== JSON.stringify(guardado.platos[id])
  const ponerPlato = (id, x) => {
    setEstado({ tipo: '', texto: '' })
    setA((v) => ({ ...v, platos: limpiarAjustes({ platos: { ...v.platos, [id]: { precio: precioFabrica(id), ...v.platos[id], ...x } } }).platos }))
  }
  const ponerHoras = (d, h) => poner({ horario: a.horario.map((x, i) => (i === d ? h : x)) })
  const guardar = async () => {
    setEstado({ tipo: 'yendo', texto: 'Guardando…' })
    try {
      const d = await api('ajustes', 'PUT', a)
      setGuardado(d)
      setA(d)
      ponerAjustes(d)
      setEstado({ tipo: 'bien', texto: '¡Guardado! En la web se ve en 5 minutos como mucho.' })
    } catch (e) {
      if (e.status === 401) return sinSesion()
      setEstado({ tipo: 'mal', texto: e.message })
    }
  }

  const cerrado = a.cerradoHasta >= hoy
  const h = a.horario[dia]
  const dice = cerrado
    ? a.cerradoHasta === hoy ? 'Hoy estamos cerrados.' : `Cerrados hasta el ${fechaLarga(a.cerradoHasta)}, incluido.`
    : h ? `Hoy abrimos de ${h.abre} a ${h.cierra}.` : `Los ${dias[dia]} cerramos.`
  const kebab = plato('kebab-completo')
  const normal = ver(kebab.id).precio
  const { oferta } = a
  const p = abierto && abierto !== 'oferta' ? plato(abierto) : null
  const comunes = { abrir: setAbierto, poner: ponerPlato }

  return (
    <div className="bg-noche pb-28">
      <header className="sticky top-0 z-30 h-16 bg-noche text-papel">
        <div className="caja flex h-full items-center gap-5">
          <img src="/rotulo.svg" alt="Express Kebab" width="1600" height="693" className="mr-auto h-12 w-auto" />
          <a href="/" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-sol"><ExternalLink size={18} aria-hidden="true" /> Ver la web</a>
          <button type="button" onClick={() => (!cambiado || window.confirm('Tienes cambios sin guardar. ¿Salir y perderlos?')) && salir()} className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-sol"><LogOut size={18} aria-hidden="true" /> Salir</button>
        </div>
      </header>
      <Pestanas partes={partes} nombre="Partes del panel" />
      <main>
        <h1 className="sr-only">Panel de Express Kebab</h1>

        <section id="hoy" aria-labelledby="t-hoy" className="relative isolate scroll-mt-30 overflow-hidden text-papel">
          <img src="/fachada.webp" alt="" className="absolute inset-0 -z-20 size-full object-cover object-[35%_0]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-noche/80 via-noche/85 to-noche" aria-hidden="true" />
          <div className="caja grid items-end gap-8 py-10 lg:grid-cols-[1fr_22rem] lg:gap-16 lg:py-16">
            <div className="order-2 lg:order-1">
              <h2 id="t-hoy" className="titulo">{cerrado || !h ? 'Hoy cerrado' : 'Hoy abierto'}</h2>
              <div className="tono-noche mt-6 rounded-[1.75rem] !bg-hoja p-5 lg:p-7">
                <Interruptor activo={!cerrado} cambiar={(si) => poner({ cerradoHasta: si ? '' : hoy })} className="text-xl">{cerrado ? 'Cerrado por hoy o vacaciones' : 'Abrimos con el horario normal'}</Interruptor>
                {cerrado && (
                  <div className="cambia mt-4">
                    <label htmlFor="hasta" className="font-bold">¿Hasta qué día, incluido?</label>
                    <input id="hasta" type="date" min={hoy} value={a.cerradoHasta} onChange={(e) => e.target.value >= hoy && poner({ cerradoHasta: e.target.value })} className="campo mt-1.5 max-w-60 text-tinta" />
                  </div>
                )}
              </div>
              <div className="mt-4 rounded-[1.75rem] bg-brasa p-5 text-white lg:p-7">
                <label htmlFor="aviso" className="text-xl font-bold">Aviso para los clientes</label>
                <input id="aviso" value={a.aviso} maxLength={140} onChange={(e) => poner({ aviso: e.target.value })} placeholder="Ej.: El 1 de enero cerramos" className="campo mt-2 !border-white text-tinta" />
                <p className="mt-2">{a.aviso ? 'Sale en una franja roja como esta, arriba de la web.' : 'Si lo dejas vacío, no sale nada.'}</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p key={dice} className="cambia bocadillo mx-auto mb-3 w-fit px-5 py-3 text-center text-lg font-bold leading-snug" style={{ '--pico': '58%' }}>{dice}</p>
              <img src="/chef.svg" alt="" width="1234" height="1341" className={`cocinero mx-auto h-auto w-40 lg:w-72 ${cerrado || !h ? 'grayscale' : ''}`} />
            </div>
          </div>
        </section>

        <section id="oferta" aria-labelledby="t-oferta" className="scroll-mt-30 bg-papel">
          <div className="mantel cinta" aria-hidden="true" />
          <div className="caja py-12 lg:py-20">
            <div className={`relative flex min-h-[29rem] flex-col items-start overflow-clip rounded-[2rem] p-6 sm:min-h-[26rem] lg:p-10 ${oferta.activa ? 'bg-sol' : 'bg-arena'}`}>
              <h2 id="t-oferta" className="titulo">{oferta.activa ? <span className="inline-block first-letter:uppercase">{dias[oferta.dia]} de kebab</span> : 'Sin oferta'}</h2>
              <p className="mt-3 max-w-xs text-lg lg:text-xl">{oferta.activa ? `Los demás días, ${aTexto(normal)} €.` : `El kebab completo vale siempre ${aTexto(normal)} €.`}</p>
              {oferta.activa && <Precio centimos={oferta.precio * 100} className="relative z-10 mt-5 text-8xl text-brasa lg:text-[8rem]" />}
              {oferta.activa && oferta.precio >= normal && <p className="relative z-10 mt-3 max-w-xs font-bold text-brasa">No es más barata que el precio normal, así que en la web no saldrá.</p>}
              <button type="button" onClick={() => setAbierto('oferta')} className="boton relative z-10 mt-6 bg-tinta text-white hover:bg-hoja"><Pencil size={18} aria-hidden="true" /> Cambiar la oferta</button>
              <Comida foto={kebab.foto} sizes="(min-width: 640px) 60vw, 100vw" className={`absolute -bottom-6 -right-[10%] w-[92%] max-w-none -rotate-6 drop-shadow-2xl sm:-right-[3%] sm:w-[54%] ${oferta.activa ? '' : 'opacity-60 grayscale'}`} />
            </div>
          </div>
        </section>

        {carta.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className={`scroll-mt-30 ${tonos[c.id] ?? 'tono-noche'}`}>
            <div className="caja py-12 lg:py-20">
              <h2 id={`t-${c.id}`} className="titulo">{c.nombre}</h2>
              <p className="mt-3 text-lg text-(--suave)">Toca un plato para cambiar el precio.</p>
              {c.id === 'pizzas' ? (
                <ul className="mt-6 lg:columns-2 lg:gap-16">{c.platos.map((x) => <Fila key={x.id} p={x} x={ver(x.id)} nuevo={esNuevo(x.id)} {...comunes} />)}</ul>
              ) : (
                <ul className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-6 lg:mt-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
                  {c.platos.map((x) => <Tarjeta key={x.id} p={x} x={ver(x.id)} nuevo={esNuevo(x.id)} {...comunes} />)}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section id="horario" aria-labelledby="t-horario" className="scroll-mt-30 bg-sol">
          <div className="caja py-12 lg:py-20">
            <h2 id="t-horario" className="titulo">Horario</h2>
            <ul className="mt-8 grid gap-3 lg:grid-cols-2 lg:gap-4">
              {semana.map((d) => {
                const x = a.horario[d]
                return (
                  <li key={d} className="flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[1.75rem] bg-papel px-5 py-4">
                    <Interruptor activo={!!x} cambiar={(si) => ponerHoras(d, si ? guardado.horario[d] ?? { abre: '12:00', cierra: '00:00' } : null)} className="text-xl"><span className="inline-block first-letter:uppercase">{dias[d]}</span></Interruptor>
                    {x ? (
                      <span className="flex items-center gap-2">
                        <input type="time" aria-label={`Abre el ${dias[d]}`} value={x.abre} onChange={(e) => e.target.value && ponerHoras(d, { ...x, abre: e.target.value })} className="campo !w-28 !px-3" />
                        a
                        <input type="time" aria-label={`Cierra el ${dias[d]}`} value={x.cierra} onChange={(e) => e.target.value && ponerHoras(d, { ...x, cierra: e.target.value })} className="campo !w-28 !px-3" />
                      </span>
                    ) : <span className="font-bold text-brasa">Cerrado</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      </main>

      <Ventana abierta={!!abierto} cerrar={() => setAbierto(null)} tipo="ventana-plato" titulo={p ? `Cambiar ${p.nombre}` : 'Cambiar la oferta'}>
        {p && (
          <Editar foto={p.foto} titulo={p.nombre} cerrar={() => setAbierto(null)}>
            <div><p className="mb-2 font-bold">Precio</p><CampoPrecio key={p.id} valor={ver(p.id).precio} cambiar={(precio) => ponerPlato(p.id, { precio })} /></div>
            <Interruptor activo={!ver(p.id).agotado} cambiar={(si) => ponerPlato(p.id, { agotado: !si })} className="text-lg">{ver(p.id).agotado ? 'No queda: no se puede pedir' : 'Queda: se puede pedir'}</Interruptor>
          </Editar>
        )}
        {abierto === 'oferta' && (
          <Editar foto={kebab.foto} titulo="Oferta del kebab" cerrar={() => setAbierto(null)}>
            <Interruptor activo={oferta.activa} cambiar={(activa) => poner({ oferta: { ...oferta, activa } })} className="text-lg">{oferta.activa ? 'Oferta puesta' : 'Sin oferta'}</Interruptor>
            {oferta.activa && (
              <>
                <fieldset>
                  <legend className="mb-2 font-bold">Qué día</legend>
                  <div className="flex flex-wrap gap-2">
                    {semana.map((d) => (
                      <label key={d} className="opcion">
                        <input type="radio" name="dia" checked={oferta.dia === d} onChange={() => poner({ oferta: { ...oferta, dia: d } })} className="sr-only" />
                        <span className="inline-block first-letter:uppercase">{dias[d]}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div><p className="mb-2 font-bold">Precio ese día</p><CampoPrecio valor={oferta.precio} cambiar={(precio) => poner({ oferta: { ...oferta, precio } })} /></div>
              </>
            )}
          </Editar>
        )}
      </Ventana>

      <div className={`fixed inset-x-0 bottom-0 z-30 p-3 transition-transform duration-300 ${cambiado || estado.texto ? '' : 'translate-y-full'}`} inert={!cambiado && !estado.texto}>
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-[2rem] bg-papel py-2.5 pl-6 pr-2.5 text-tinta shadow-2xl">
          <p role="status" className={`font-bold leading-snug ${estado.tipo === 'mal' ? 'text-brasa' : ''}`}>{estado.texto || (cambiado ? 'Tienes cambios sin guardar' : '')}</p>
          {cambiado
            ? <button type="button" onClick={guardar} disabled={estado.tipo === 'yendo'} className="boton boton-rojo shrink-0 disabled:opacity-60"><Check size={20} aria-hidden="true" /> Guardar</button>
            : <Cerrar onClick={() => setEstado({ tipo: '', texto: '' })} className="shrink-0 hover:bg-arena" />}
        </div>
      </div>
    </div>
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
