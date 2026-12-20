import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-5 bg-sol p-6 text-center">
      <img src="/mascota.webp" alt="" width="300" height="223" />
      <h1 className="text-4xl">Esta página no existe</h1>
      <Link to="/" className="boton boton-rojo">Ir a la carta</Link>
    </main>
  )
}
