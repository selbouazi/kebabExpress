import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-5 p-6 text-center">
      <img src="/rotulo.svg" alt="Express Kebab" width="1600" height="693" className="w-64" />
      <h1 className="text-4xl">Esta página no existe</h1>
      <Link to="/carta" className="boton boton-sol">Ir a la carta</Link>
    </main>
  )
}
