import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { carta } from '../data/menuData'
import { useParteVista } from './Pestanas'
import { Comida } from './Piezas'
import Plato from './Plato'
import Pizzas from './Pizzas'

const columnas = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3' }

const fotos = { menus: 'menu-kebab', kebabs: 'kebab-completo', platos: 'plato-kebab', burgers: 'burger-ternera', pizzas: 'pizza-express', picar: 'patatas-fritas', verde: 'ensalada-turca', bebidas: 'refrescos' }

/** Las partes de la carta con la foto de un plato; se quedan arriba mientras miras. */
function Partes() {
  const vista = useParteVista(carta)
  const tira = useRef(null)
  useEffect(() => {
    const t = tira.current
    const a = t.querySelector('[aria-current]')
    t.scrollTo({ left: a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2 })
  }, [vista])
  return (
    <nav aria-label="Partes de la carta" className="sticky top-(--barra) z-20 border-b border-papel/15 bg-bosque before:absolute before:inset-x-0 before:bottom-full before:h-(--barra) before:bg-bosque">
      <div ref={tira} className="carril relative mx-auto flex max-w-[82rem] overflow-x-auto px-2 lg:justify-between lg:px-7">
        {carta.map((c) => (
          <Link key={c.id} to={`/carta#${c.id}`} aria-current={vista === c.id ? 'true' : undefined} className="parte">
            <Comida foto={fotos[c.id]} sizes="70px" loading="eager" />
            {c.nombre}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default function Carta() {
  return (
    <div>
      <h1 className="sr-only">La carta de Express Kebab</h1>
      <Partes />
      {carta.map((c) => {
        const n = c.platos.length
        const cols = n < 4 ? n : 4
        // los primeros platos ocupan el doble para que no quede ninguna fila coja
        const anchos = (cols - (n % cols)) % cols
        return (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className="scroll-mt-20">
            <div className="caja py-14 lg:py-20">
              <h2 id={`t-${c.id}`} className="titulo">{c.nombre}</h2>
              {c.desc && <p className="mt-3 max-w-xl text-lg text-papel/80 lg:text-xl">{c.desc}</p>}
              {c.id === 'pizzas' ? <Pizzas platos={c.platos} /> : (
                <ul className={`mt-8 grid grid-cols-2 gap-x-3.5 gap-y-6 lg:mt-10 lg:gap-x-6 lg:gap-y-8 ${columnas[cols] ?? 'lg:grid-cols-4'}`}>
                  {c.platos.map((p, i) => <Plato key={p.id} p={p} titulo="h3" ancho={i < anchos ? 2 : cols === 2 ? 1 : 0} anchoMovil={n % 2 === 1 && i === 0} />)}
                </ul>
              )}
            </div>
          </section>
        )
      })}
      <p className="px-5 pb-12 text-center text-papel/80">
        Precios con IVA. Las fotos son orientativas. Si tienes alguna alergia, pregúntanos antes de pedir.
      </p>
    </div>
  )
}
