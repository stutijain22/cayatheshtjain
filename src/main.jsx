import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { preloadPage } from './App.jsx'

// Load the code for the page being opened first, so the pre-rendered page is replaced without a blank flash.
preloadPage(window.location.pathname)
  .catch(() => {})
  .then(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
