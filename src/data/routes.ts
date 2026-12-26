export type Route =
  | { name: 'home' }
  | { name: 'early-access' }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'language' }
  | { name: 'onboarding' }
  | { name: 'business-setup' }
  | { name: 'dashboard' }

export function routeFromPath(pathname: string): Route {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/early-access') return { name: 'early-access' }
  if (p === '/app/login' || p === '/login') return { name: 'login' }
  if (p === '/app/register' || p === '/register' || p === '/signup' || p === '/app/signup') return { name: 'register' }
  if (p === '/app/language' || p === '/language') return { name: 'language' }
  if (p === '/app/onboarding' || p === '/onboarding') return { name: 'onboarding' }
  if (p === '/app/business-setup' || p === '/business-setup') return { name: 'business-setup' }
  if (p === '/app/dashboard' || p === '/dashboard') return { name: 'dashboard' }
  return { name: 'home' }
}

function currentPath() {
  return window.location.pathname + window.location.search + window.location.hash
}

export function goTo(path: string, opts?: { replace?: boolean }) {
  const next = path || '/'
  if (currentPath() === next) {
    window.dispatchEvent(new Event('nn:location'))
    return
  }
  if (opts?.replace) window.history.replaceState(window.history.state, '', next)
  else window.history.pushState(window.history.state, '', next)
  window.dispatchEvent(new Event('nn:location'))
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}

export function goBack(fallback: string) {
  if (window.history.length > 1) {
    window.history.back()
    return
  }
  goTo(fallback, { replace: true })
}
