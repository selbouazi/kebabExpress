import LegalPage from '../components/LegalPage'
import { local } from '../data/restaurantData'

const telefono = <a href={`tel:${local.telefonoEnlace}`}>{local.telefono}</a>

const puntos = [
  ['Lo que se queda en tu móvil', 'Lo que eliges y tu nombre, para que no tengas que repetirlo. Puedes borrarlo desde los ajustes del navegador.'],
  ['Lo que nos llega', `Cuando nos envías el pedido por WhatsApp, Express Kebab (${local.direccion}) recibe tu teléfono, tu nombre y el mensaje. WhatsApp es de Meta y tiene sus propias condiciones.`],
  ['Para qué lo usamos', 'Solo para atender tu pedido, porque tú nos lo pides. Lo guardamos el tiempo necesario para eso y el que nos obligue la ley.'],
  ['Tus derechos', <>Puedes pedirnos ver, corregir, borrar o llevarte tus datos, o limitar u oponerte a su uso, en el {telefono}. Si no te hacemos caso, puedes reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos</a>.</>],
]

export default function Privacidad() {
  return <LegalPage titulo="Privacidad" resumen="Tus datos, solo para prepararte el pedido." fecha="20 de diciembre de 2026" puntos={puntos} />
}
