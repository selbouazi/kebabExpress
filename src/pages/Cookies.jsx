import LegalPage from '../components/LegalPage'

const puntos = [
  ['Si vienes a pedir', 'Esta web no usa cookies ni te sigue por internet.'],
  ['Lo que guarda tu navegador', 'El pedido que estás haciendo, el último que hiciste y tu nombre, para que no tengas que repetirlos, y una copia de los precios y el horario.'],
  ['El panel del local', 'Es privado y usa una cookie para mantener la sesión abierta.'],
]

export default function Cookies() {
  return <LegalPage titulo="Cookies" resumen="Si vienes a pedir, aquí no hay cookies." fecha="31 de diciembre de 2026" puntos={puntos} />
}
