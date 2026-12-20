import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-content-center justify-items-center gap-5 p-6 text-center">
          <h1 className="text-4xl">Algo ha fallado</h1>
          <p>Recarga la página. Si sigue igual, llámanos al <a href="tel:+34977663765" className="font-bold underline">977 663 765</a>.</p>
          <button type="button" onClick={() => window.location.reload()} className="boton boton-rojo">Recargar</button>
        </main>
      )
    }

    return this.props.children
  }
}
