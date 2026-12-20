import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal" updated="20 de diciembre de 2026">
      <p>Esta web es de <strong>Express Kebab</strong>.</p>
      <ul>
        <li>Dirección: {local.direccion}</li>
        <li>Teléfono: <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a></li>
      </ul>
      <p>Los precios llevan el IVA incluido. La carta, los horarios y las ofertas pueden cambiar.</p>
      <p>Las fotos de los platos son orientativas y están hechas o retocadas con inteligencia artificial.</p>
    </LegalPage>
  )
}
