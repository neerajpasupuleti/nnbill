import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterApp />
  </StrictMode>,
)

