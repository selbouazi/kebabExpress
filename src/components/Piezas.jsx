import { useEffect, useRef } from 'react'
import { Minus, Plus, X } from 'lucide-react'

/** Las ondas que cuelgan del toldo. */
export const Faldon = () => <span className="faldon" aria-hidden="true"><span /></span>

/** Precio como en el folleto: 8'00€, los euros grandes y los céntimos pequeños. */
export function Precio({ centimos, className = '' }) {
  const [e, c] = (centimos / 100).toFixed(2).split('.')
  return (
    <span dir="ltr" lang="es" className={`font-precio inline-flex items-end leading-none whitespace-nowrap ${className}`}>
      <span className="sr-only">{e},{c} €</span>
      <span aria-hidden="true">{e}’</span>
      <span aria-hidden="true" className="text-[.66em] leading-[1.12]">{c}€</span>
    </span>
  )
}

/** La foto del plato recortada, sin fondo. */
export function Comida({ foto, alt = '', sizes, className = '', ...resto }) {
  return (
    <img
      src={`/recorte/${foto}.webp`}
      srcSet={`/recorte/400/${foto}.webp 380w, /recorte/${foto}.webp 700w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`comida object-contain ${className}`}
      {...resto}
    />
  )
}

export function Cantidad({ valor, cambiar, min = 1, que = '' }) {
  const boton =
    'size-11 grid place-items-center rounded-full transition-colors hover:bg-arena disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div className="inline-flex items-center rounded-full border-2 border-tinta/15 bg-white">
      <button type="button" className={boton} onClick={() => cambiar(valor - 1)} disabled={valor <= min} aria-label={`Quitar uno${que && ` de ${que}`}`}>
        <Minus size={18} aria-hidden="true" />
      </button>
      <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">{valor}</span>
      <button type="button" className={boton} onClick={() => cambiar(valor + 1)} disabled={valor >= 50} aria-label={`Añadir uno${que && ` de ${que}`}`}>
        <Plus size={18} aria-hidden="true" />
      </button>
    </div>
  )
}

/** Ventana nativa del navegador: atrapa el foco, se cierra con Esc y tocando fuera. */
export function Ventana({ abierta, cerrar, titulo, tipo, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (abierta && !d.open) d.showModal()
    if (!abierta && d.open) d.close()
  }, [abierta])
  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      className={`ventana ${tipo}`}
      onClose={cerrar}
      onMouseDown={(e) => e.target === ref.current && cerrar()}
    >
      {abierta && children}
    </dialog>
  )
}

export function Cerrar({ onClick, className = '', etiqueta = 'Cerrar' }) {
  return (
    <button type="button" onClick={onClick} aria-label={etiqueta} className={`size-11 grid place-items-center rounded-full transition-colors ${className}`}>
      <X size={22} aria-hidden="true" />
    </button>
  )
}

export function IconoWhatsApp({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.49-8.42" />
    </svg>
  )
}
