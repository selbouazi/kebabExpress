import { carta } from '../data/menuData'
import Pestanas from './Pestanas'
import Plato from './Plato'
import Pizzas from './Pizzas'

const columnas = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3' }
const tonos = { burgers: 'tono-sol', pizzas: 'tono-papel' }

export default function Carta() {
  return (
    <div>
      <h1 className="sr-only">La carta de Express Kebab</h1>
      <Pestanas partes={carta} nombre="Partes de la carta" />
      {carta.map((c) => {
        const n = c.platos.length
        const cols = n < 4 ? n : 4
        // los primeros platos ocupan el doble para que no quede ninguna fila coja
        const anchos = (cols - (n % cols)) % cols
        return (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className={`scroll-mt-30 ${tonos[c.id] ?? 'tono-noche'}`}>
            <div className="caja py-14 lg:py-20">
              <h2 id={`t-${c.id}`} className="titulo">{c.nombre}</h2>
              {c.desc && <p className="mt-3 max-w-xl text-lg text-(--suave) lg:text-xl">{c.desc}</p>}
              {c.id === 'pizzas' ? <Pizzas platos={c.platos} /> : (
                <ul className={`mt-8 grid grid-cols-2 gap-x-3.5 gap-y-6 lg:mt-10 lg:gap-x-6 lg:gap-y-8 ${columnas[cols] ?? 'lg:grid-cols-4'}`}>
                  {c.platos.map((p, i) => <Plato key={p.id} p={p} titulo="h3" ancho={i < anchos ? 2 : cols === 2 ? 1 : 0} anchoMovil={n % 2 === 1 && i === 0} />)}
                </ul>
              )}
            </div>
          </section>
        )
      })}
      <p className="bg-noche px-5 pb-12 text-center text-papel/80">
        Precios con IVA. Las fotos son orientativas. Si tienes alguna alergia, pregúntanos antes de pedir.
      </p>
    </div>
  )
}
