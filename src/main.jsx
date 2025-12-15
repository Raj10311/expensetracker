import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Expensetracker from './expensetracker.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Expensetracker/>

  </StrictMode>,
)
