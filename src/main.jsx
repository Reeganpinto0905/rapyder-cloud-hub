import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeEngineProvider } from './theme/ThemeEngineContext'
import 'primeicons/primeicons.css'
import 'primereact/resources/themes/vela-blue/theme.css'
import 'primereact/resources/primereact.min.css'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeEngineProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeEngineProvider>
  </React.StrictMode>,
)