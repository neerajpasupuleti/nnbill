export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable' | 'already-installed'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let updateReg: ServiceWorkerRegistration | null = null
let refreshing = false
const listeners = new Set<() => void>()

function notify() { listeners.forEach((l) => l()) }

export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(display-mode: standalone)').matches
    || (window.navigator as any).standalone === true
    || document.referrer.startsWith('android-app://')
}

export function canPromptInstall(): boolean {
  return !!deferredPrompt
}

export function hasAppUpdate(): boolean {
  return !!updateReg?.waiting
}

export function subscribeInstallState(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function setUpdateRegistration(reg: ServiceWorkerRegistration | null) {
  updateReg = reg
  notify()
}

export function applyAppUpdate() {
  const waiting = updateReg?.waiting
  if (waiting) {
    waiting.postMessage({ type: 'SKIP_WAITING' })
    return
  }
  window.location.reload()
}

export function initPwaInstallCapture() {
  if (typeof window === 'undefined') return
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault()
    deferredPrompt = e as BeforeInstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    notify()
  })
  window.matchMedia('(display-mode: standalone)').addEventListener?.('change', notify)

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return
      refreshing = true
      window.location.reload()
    })
  }
}

export async function requestInstall(): Promise<InstallOutcome> {
  if (isStandalone()) return 'already-installed'
  const prompt = deferredPrompt
  if (!prompt) return 'unavailable'
  deferredPrompt = null
  notify()
  await prompt.prompt()
  const choice = await prompt.userChoice
  if (choice.outcome === 'accepted') return 'accepted'
  // dismissed: allow future prompt event to repopulate
  return 'dismissed'
}

export function isIos(): boolean {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

export function isSafari(): boolean {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent
  return /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|Chrome|Android/i.test(ua)
}
