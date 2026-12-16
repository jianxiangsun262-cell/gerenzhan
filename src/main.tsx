import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/fonts.css'
import './styles/global.css'
import './styles/home.css'
import './styles/case.css'
import './styles/responsive.css'
import './styles/redesign.css'
import './styles/cinematic.css'
import './styles/polish.css'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
    <App />
  </BrowserRouter>,
)
