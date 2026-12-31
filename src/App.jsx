import { lazy, Suspense } from 'react'
import { Outlet, Routes, Route } from 'react-router-dom'
import { ProveedorCarrito } from './lib/carrito'
import Cabecera, { BarraPedido } from './components/Cabecera'
import Portada from './components/Portada'
import Ofertas from './components/Ofertas'
import AsiSePide from './components/AsiSePide'
import Destacados from './components/Destacados'
import Carta from './components/Carta'
import Opiniones from './components/Opiniones'
import Donde from './components/Donde'
import Pie from './components/Pie'
import FichaPlato from './components/FichaPlato'
import Pedido from './components/Pedido'
import ErrorBoundary from './components/ErrorBoundary'
import ScrollToTop from './components/ScrollToTop'

const AvisoLegal = lazy(() => import('./pages/AvisoLegal'))
const Privacidad = lazy(() => import('./pages/Privacidad'))
const Cookies = lazy(() => import('./pages/Cookies'))
const Terminos = lazy(() => import('./pages/Terminos'))
const Panel = lazy(() => import('./pages/Panel'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Tienda() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-sol focus:p-3 focus:font-bold">Ir al contenido</a>
      <Cabecera />
      <main id="contenido"><Suspense fallback={<div className="min-h-screen" />}><Outlet /></Suspense></main>
      <Pie />
      <BarraPedido />
      <Pedido />
      <FichaPlato />
    </>
  )
}

const Inicio = () => (
  <>
    <Portada />
    <Ofertas />
    <Destacados />
    <AsiSePide />
    <Opiniones />
    <Donde />
  </>
)

export default function App() {
  return (
    <ErrorBoundary>
      <ProveedorCarrito>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route element={<Tienda />}>
              <Route path="/" element={<Inicio />} />
              <Route path="/carta" element={<Carta />} />
              <Route path="/aviso-legal" element={<AvisoLegal />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/terminos" element={<Terminos />} />
            </Route>
            <Route path="/panel" element={<Panel />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ProveedorCarrito>
    </ErrorBoundary>
  )
}
