import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

export default function Privacidad() {
  return (
    <LegalPage title="Privacidad" updated="20 de diciembre de 2026">
      <p>
        Lo que eliges y tu nombre se guardan <strong>solo en tu móvil u ordenador</strong>, para que no tengas que
        repetirlo. Puedes borrarlo desde los ajustes del navegador.
      </p>
      <p>
        Cuando nos envías el pedido por WhatsApp, Express Kebab ({local.direccion}) recibe tu teléfono, tu nombre y el
        mensaje, y los usa <strong>solo para atender tu pedido</strong>, porque tú nos lo pides. Los guardamos el tiempo
        necesario para eso y el que nos obligue la ley. WhatsApp es de Meta y tiene sus propias condiciones.
      </p>
      <p>
        Puedes pedirnos ver, corregir, borrar o llevarte tus datos, o limitar u oponerte a su uso, en el <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a>. Si no te
        hacemos caso, puedes reclamar ante la{' '}
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos</a>.
      </p>
    </LegalPage>
  )
}
