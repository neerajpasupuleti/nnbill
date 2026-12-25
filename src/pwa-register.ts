import { initPwaInstallCapture } from './data/pwa'

function registerServiceWorker() {
  if (!(import.meta as any).env?.PROD) return
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
      setInterval(() => { reg.update().catch(() => {}) }, 60 * 60 * 1000)
    } catch (err) {
      console.warn('[NN BILL] Service worker registration failed:', err)
    }
  })
}

initPwaInstallCapture()
registerServiceWorker()
