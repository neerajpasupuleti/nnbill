import { StrictMode, useEffect, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import { RefreshCw, X } from 'lucide-react'
import './index.css'
import './pwa-register'
import { applyAppUpdate, hasAppUpdate, subscribeInstallState } from './data/pwa'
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
    const t = window.setTimeout(() => setVisible(false), 900)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[#FEE504] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <img src="/assets/websitelogo.png" alt="NN BILL" className="w-[72vw] max-w-[360px] h-auto object-contain" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function UpdateBanner() {
  const available = useSyncExternalStore(subscribeInstallState, hasAppUpdate, () => false)
  const [dismissed, setDismissed] = useState(false)
  const show = available && !dismissed

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-4 right-4 bottom-4 sm:left-auto sm:right-6 sm:bottom-6 z-[10000] sm:max-w-[420px]"
        >
          <div className="bg-[#111] border border-[#FFD600]/30 shadow-[0_16px_60px_rgba(0,0,0,0.55)] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-10 w-10 shrink-0 bg-[#FFD600] text-[#080808] flex items-center justify-center">
                <RefreshCw size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[13px] font-bold tracking-[0.02em] text-white">Update available</p>
                <p className="mt-1 text-[13px] leading-[1.7] text-[#A3A3A3]">A new version of NN BILL is ready with the latest changes.</p>
              </div>
              <button onClick={() => setDismissed(true)} aria-label="Dismiss update notice" className="text-white/35 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 flex items-center gap-3 pl-[52px]">
              <button
                onClick={applyAppUpdate}
                className="inline-flex items-center gap-2 bg-[#FFD600] px-4 py-2.5 font-display text-[10px] font-bold tracking-[0.14em] text-[#080808] hover:-translate-y-0.5 transition-transform"
              >
                UPDATE NOW
              </button>
              <button onClick={() => setDismissed(true)} className="font-display text-[10px] tracking-[0.12em] text-[#A3A3A3] hover:text-white transition-colors">
                LATER
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BootSplash />
    <UpdateBanner />
    <RouterApp />
  </StrictMode>,
)

