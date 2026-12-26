import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function LegalPage({ title, updated, children }) {
  return (
    <main className="min-h-screen bg-papel">
      <div className="mx-auto max-w-2xl px-5 py-10">
      <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
        <ArrowLeft size={18} aria-hidden="true" /> Volver al inicio
      </Link>
      <h1 className="mt-6 text-4xl">{title}</h1>
      <div className="mt-6 space-y-4 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4">{children}</div>
      <p className="mt-10 text-sm text-tinta/75">Actualizado el {updated}</p>
      </div>
    </main>
  )
}
