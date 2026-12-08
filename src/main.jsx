import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts (latin subset only) — no requests to Google Fonts
import '@fontsource/public-sans/latin-400.css'
import '@fontsource/public-sans/latin-500.css'
import '@fontsource/public-sans/latin-600.css'
import '@fontsource/public-sans/latin-700.css'
import '@fontsource/archivo/latin-600.css'
import '@fontsource/archivo/latin-700.css'
import '@fontsource/archivo/latin-800.css'
import '@fontsource/quicksand/latin-500.css'
import '@fontsource/quicksand/latin-600.css'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// Lead counting (SEO plan task 10): when a phone or email link is tapped, tell the
// Worker which kind it was. No cookie, no ID, nothing about the visitor is sent.
document.addEventListener(
  'click',
  (e) => {
    const a = e.target.closest?.('a[href^="tel:"], a[href^="mailto:"]')
    if (!a || !navigator.sendBeacon) return
    const type = a.getAttribute('href').startsWith('tel:') ? 'call' : 'email'
    navigator.sendBeacon('/api/event', new Blob([JSON.stringify({ type })], { type: 'application/json' }))
  },
  { capture: true },
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
