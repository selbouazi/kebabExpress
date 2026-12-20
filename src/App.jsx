import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ProveedorCarrito } from './lib/carrito'
import Cabecera, { BarraPedido } from './components/Cabecera'
import Portada from './components/Portada'
import Martes from './components/Martes'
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
const NotFound = lazy(() => import('./pages/NotFound'))

function Inicio() {
  return (
    <>
      <a href="#carta" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-sol focus:p-3 focus:font-bold">Ir a la carta</a>
      <Cabecera />
      <main>
        <Portada />
        <Martes />
        <Carta />
        <Opiniones />
        <Donde />
      </main>
      <Pie />
      <BarraPedido />
      <Pedido />
      <FichaPlato />
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ProveedorCarrito>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/aviso-legal" element={<AvisoLegal />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/terminos" element={<Terminos />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ProveedorCarrito>
    </ErrorBoundary>
  )
}
