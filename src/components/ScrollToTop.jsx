import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const titulo = { '/carta': 'La carta', '/panel': 'Panel', '/aviso-legal': 'Aviso legal', '/privacidad': 'Privacidad', '/cookies': 'Cookies', '/terminos': 'Condiciones' }[pathname]
    document.title = titulo ? `${titulo} | Express Kebab` : 'Express Kebab, kebab y pizza en Santa Oliva (Tarragona)'
  }, [pathname])
  useEffect(() => {
    const destino = hash && document.getElementById(hash.slice(1))
    if (destino) {
      destino.scrollIntoView()
      // al entrar directo, la letra llega después y mueve la página
      if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => destino.scrollIntoView())
    }
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
