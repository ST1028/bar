import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { MotionConfig } from 'framer-motion'
import './styles/motion.css'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
)
