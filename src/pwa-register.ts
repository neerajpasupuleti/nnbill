import { initPwaInstallCapture, setUpdateRegistration } from './data/pwa'

function watchForUpdate(reg: ServiceWorkerRegistration) {
  const onWaiting = () => { if (reg.waiting) setUpdateRegistration(reg) }
  const attach = (sw: ServiceWorker | null) => {
    if (!sw) return
    sw.addEventListener('statechange', () => {
      if (sw.state === 'installed' && navigator.serviceWorker.controller) {
        setUpdateRegistration(reg)
      }
    })
  }

  onWaiting()
  attach(reg.installing)
  reg.addEventListener('updatefound', () => attach(reg.installing))
}

function registerServiceWorker() {
  if (!(import.meta as any).env?.PROD) return
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
      watchForUpdate(reg)
      reg.update().catch(() => {})
      setInterval(() => { reg.update().catch(() => {}) }, 60 * 1000)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {})
      })
    } catch (err) {
      console.warn('[NN BILL] Service worker registration failed:', err)
    }
  })
}

initPwaInstallCapture()
registerServiceWorker()
