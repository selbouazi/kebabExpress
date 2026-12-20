import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const titulo = { '/aviso-legal': 'Aviso legal', '/privacidad': 'Privacidad', '/cookies': 'Cookies', '/terminos': 'Condiciones' }[pathname]
    document.title = titulo ? `${titulo} | Express Kebab` : 'Express Kebab, kebab y pizza en Santa Oliva (Tarragona)'
  }, [pathname])

  return null
}
