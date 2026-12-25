export type SectionKey = 'top' | 'product' | 'features' | 'industries' | 'vision' | 'pricing' | 'contact'

const VALID: SectionKey[] = ['top', 'product', 'features', 'industries', 'vision', 'pricing', 'contact']

export function sectionFromHash(hash: string): SectionKey {
  const key = hash.replace('#', '')
  if (key === 'early-access') return 'contact'
  return VALID.includes(key as SectionKey) ? (key as SectionKey) : 'top'
}

export function navigate(href: string) {
  if (href === '#early-access') {
    window.dispatchEvent(new CustomEvent('nn:routepath', { detail: '/early-access' }))
    return
  }
  const detail = sectionFromHash(href)
  // Keep home-section navigation as in-page state (no history push) to avoid back-button spam.
  if (window.location.pathname !== '/') {
    window.history.pushState(window.history.state, '', '/')
    window.dispatchEvent(new Event('nn:location'))
  }
  window.dispatchEvent(new CustomEvent<SectionKey>('nn:navigate', { detail }))
}
