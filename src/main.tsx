import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ReducProvider from './redux/Wrapper/ReducWrapper.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReducProvider>
      <App/>
    </ReducProvider>
  </StrictMode>,
)
