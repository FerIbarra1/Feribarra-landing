import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/geist-sans/latin-400.css'
import '@fontsource/geist-sans/latin-500.css'
import '@fontsource/geist-sans/latin-600.css'
import '@fontsource/geist-mono/latin-400.css'
import '@fontsource/geist-mono/latin-500.css'
import App from './App.tsx'
import './globals.css'
import { findRoute } from './lib/routes'

const container = document.getElementById('root')!
const route = findRoute(window.location.pathname)
const app = (
  <StrictMode>
    <App route={route} />
  </StrictMode>
)

// El build entrega #root con el HTML ya pintado: se hidrata. `pnpm dev` lo
// entrega vacío (solo un comentario): se monta desde cero. En dev <html lang>
// no lo fija el pre-render, así que se alinea aquí con la ruta.
document.documentElement.lang = route.lang
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
