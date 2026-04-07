import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.tsx'

import '@unocss/reset/normalize.css'
import 'virtual:uno.css'
import './assets/styles/index.scss'

import { initEnvs } from './utils/envs'

initEnvs()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
