import { createContext, useContext, useMemo, useState } from 'react'
import urdu from './urdu'

const Contexto = createContext(null)
export const useIdioma = () => useContext(Contexto)

const leer = () => {
  try {
    return localStorage.getItem('ek-panel-idioma') === 'es' ? 'es' : 'ur'
  } catch {
    return 'ur'
  }
}

/** Todo lo de dentro sale en urdu (de derecha a izquierda) o en español. El móvil recuerda el elegido. */
export function ProveedorIdioma({ children }) {
  const [idioma, setIdioma] = useState(leer)
  const valor = useMemo(() => ({
    idioma,
    cambiar: (i) => {
      setIdioma(i)
      try {
        localStorage.setItem('ek-panel-idioma', i)
      } catch { /* sin permiso: vale para esta visita */ }
    },
    tr: (texto, datos = {}) => {
      const ur = idioma === 'ur'
      const base = (ur && urdu[texto]) || texto
      // las marcas invisibles evitan que las horas y los precios se desordenen entre letras urdu
      return base.replace(/\{(\w+)\}/g, (_, k) => (ur ? `\u2068${datos[k]}\u2069` : datos[k]))
    },
  }), [idioma])
  return <Contexto.Provider value={valor}><div lang={idioma} dir={idioma === 'ur' ? 'rtl' : 'ltr'} className="panel">{children}</div></Contexto.Provider>
}

const Pakistan = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className="size-full">
    <rect width="40" height="40" fill="#01411C" /><rect width="11" height="40" fill="#fff" />
    <path d="M28.6 27.6A9 9 0 1 1 22.4 12 7.6 7.6 0 1 0 31.6 24.300A9 9 0 0 1 28.6 27.600Z" fill="#fff" />
    <path d="M0-4 .9-1.24 3.8-1.24 1.45.47 2.35 3.24 0 1.53-2.35 3.24-1.45.47-3.8-1.24-.9-1.24Z" transform="translate(29.500 14.500) rotate(20)" fill="#fff" />
  </svg>
)
const Espana = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className="size-full">
    <rect width="40" height="40" fill="#AA151B" /><rect y="10" width="40" height="20" fill="#F1BF00" />
  </svg>
)
const idiomas = [['ur', 'اردو', Pakistan], ['es', 'Español', Espana]]

/** Las dos banderas, Pakistán primero. */
export function Banderas({ conNombre }) {
  const { idioma, cambiar, tr } = useIdioma()
  return (
    <div role="group" aria-label={tr('Idioma')} className={`flex items-center ${conNombre ? 'justify-center gap-3' : 'gap-1'}`}>
      {idiomas.map(([id, nombre, Bandera]) => (
        <button key={id} type="button" lang={id} aria-pressed={idioma === id} aria-label={nombre} onClick={() => cambiar(id)} className={conNombre ? `flex min-h-12 items-center gap-2.5 rounded-full border-2 py-1 pe-4 ps-1.5 font-bold ${idioma === id ? 'border-hoja bg-hoja text-white' : 'border-tinta/25 bg-white hover:border-tinta'}` : 'grid size-11 place-items-center rounded-full'}>
          <span className={`block size-8 shrink-0 overflow-hidden rounded-full transition ${conNombre ? '' : idioma === id ? 'ring-3 ring-sol' : 'opacity-60 hover:opacity-100'}`}><Bandera /></span>
          {conNombre && nombre}
        </button>
      ))}
    </div>
  )
}
