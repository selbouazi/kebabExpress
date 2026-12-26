import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-5 tono-noche p-6 text-center">
      <img src="/chef.svg" alt="" width="1234" height="1341" className="w-64" />
      <h1 className="text-4xl">Esta página no existe</h1>
      <Link to="/carta" className="boton boton-sol">Ir a la carta</Link>
    </main>
  )
}
