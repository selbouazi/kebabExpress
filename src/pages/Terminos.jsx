import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

const puntos = [
  ['Cómo pedir', <>Por WhatsApp desde esta web o llamando al <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a>.</>],
  ['Cuándo vale el pedido', 'Cuando te lo confirmamos. La hora de recogida es aproximada.'],
  ['Cómo se paga', 'En el local. Los precios llevan el IVA incluido.'],
  ['¿Tienes alguna alergia?', 'Dínoslo antes de pedir y te decimos qué lleva cada plato.'],
]

export default function Terminos() {
  return <LegalPage titulo="Condiciones de los pedidos" resumen="Pides, te lo confirmamos y pagas al recogerlo." fecha="20 de diciembre de 2026" puntos={puntos} />
}
