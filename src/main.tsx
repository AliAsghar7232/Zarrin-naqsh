import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { Approute } from './route/appRoute.tsx'
import "@fontsource-variable/vazirmatn/wght.css";
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Approute />
    </BrowserRouter>
  </StrictMode>,
)
