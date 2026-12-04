import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/geist-sans/latin-400.css'
import '@fontsource/geist-sans/latin-500.css'
import '@fontsource/geist-sans/latin-600.css'
import '@fontsource/geist-mono/latin-400.css'
import '@fontsource/geist-mono/latin-500.css'
import App from './App.tsx'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import { I18nProvider } from './i18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--surface)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            fontSize: '14px',
          },
          iconTheme: { primary: 'var(--accent)', secondary: 'var(--accent-ink)' },
        }}
      />
      <App />
    </I18nProvider>
  </StrictMode>,
)
