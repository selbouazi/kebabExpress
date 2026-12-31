import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

const puntos = [
  ['De quién es esta web', 'De Express Kebab.'],
  ['Dónde estamos', local.direccion],
  ['Teléfono', <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a>],
  ['Precios', 'Llevan el IVA incluido. La carta, los horarios y las ofertas pueden cambiar.'],
  ['Fotos', 'Son orientativas y están hechas o retocadas con inteligencia artificial.'],
]

export default function AvisoLegal() {
  return <LegalPage titulo="Aviso legal" resumen="Esta web es nuestra, del Express Kebab de Santa Oliva." fecha="20 de diciembre de 2026" puntos={puntos} />
}
