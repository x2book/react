import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ProgressProvider } from './lib/progress.jsx'
import './styles/base.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/day.css'
import './styles/cards.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </StrictMode>,
)
