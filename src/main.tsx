import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import './index.css'
import './pwa-register'
import App from './App.tsx'
import { EarlyAccessPage } from './pages/EarlyAccessPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { routeFromPath, type Route } from './data/routes'

function RouterApp() {
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname))

  useEffect(() => {
    const onRoute = () => setRoute(routeFromPath(window.location.pathname))
    window.addEventListener('popstate', onRoute)
    window.addEventListener('nn:location', onRoute as EventListener)
    return () => {
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('nn:location', onRoute as EventListener)
    }
  }, [])

  if (route.name === 'early-access') return <EarlyAccessPage />
  if (route.name === 'login') return <LoginPage />
  if (route.name === 'register') return <RegisterPage />
  if (route.name === 'onboarding') return <OnboardingPage />
  return <App />
}

function BootSplash() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), 650)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[#FEE504] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <img src="/assets/websitelogo.png" alt="" className="w-[min(80vw,460px)] h-auto object-contain" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BootSplash />
    <RouterApp />
  </StrictMode>,
)

