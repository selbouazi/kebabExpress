import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

export default function Terminos() {
  return (
    <LegalPage title="Condiciones de los pedidos" updated="20 de diciembre de 2026">
      <p>
        Puedes pedir por WhatsApp desde esta web o llamando al <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a>. El pedido vale cuando te lo confirmamos, y se paga
        en el local.
      </p>
      <p>Los precios llevan el IVA incluido. La hora de recogida es aproximada.</p>
      <p><strong>¿Tienes alguna alergia?</strong> Dínoslo antes de pedir y te decimos qué lleva cada plato.</p>
    </LegalPage>
  )
}
