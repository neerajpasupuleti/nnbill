import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Globe } from 'lucide-react'
import { goTo, goBack } from '../data/routes'

type Lang = { code: string; name: string; native: string; recommended?: boolean }

const LANGUAGES: Lang[] = [
  { code: 'en', name: 'English', native: 'English', recommended: true },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
]

export const LANGUAGE_KEY = 'nn_lang'

export function getSelectedLanguage() {
  try { return localStorage.getItem(LANGUAGE_KEY) || 'en' } catch { return 'en' }
}

export function LanguageSelectPage() {
  const [selected, setSelected] = useState<string>(() => {
    try { return localStorage.getItem(LANGUAGE_KEY) || 'en' } catch { return 'en' }
  })

  const continueNext = () => {
    try { localStorage.setItem(LANGUAGE_KEY, selected) } catch {}
    document.documentElement.lang = selected
    goTo('/app/onboarding', { replace: true })
  }

  return (
    <div className="min-h-[100svh] bg-[#080808] text-white font-body overflow-x-hidden">
      <div className="pointer-events-none absolute top-[-10%] right-[-10%] h-[260px] w-[260px] rounded-full bg-[#FFD600]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[220px] w-[220px] rounded-full bg-[#FFD600]/[0.06] blur-3xl" />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[560px] flex-col px-5 sm:px-8 pt-[max(18px,env(safe-area-inset-top))] pb-[max(18px,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-4">
          <button onClick={() => goBack('/app/register')} className="font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors">
            BACK
          </button>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/20 bg-[#FFD600]/[0.06] px-3 py-1.5">
            <Globe size={12} className="text-[#FFD600]" />
            <span className="font-display text-[9px] tracking-[0.18em] text-[#FFD600] uppercase">App language</span>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-3">CHOOSE YOUR LANGUAGE</p>
          <h1 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-white">
            Select your
            <span className="block text-[#FFD600]">language.</span>
          </h1>
        </div>

        <div className="mt-7 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LANGUAGES.map((lang, i) => {
              const active = selected === lang.code
              return (
                <motion.button
                  key={lang.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.02 * i, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelected(lang.code)}
                  className={`relative flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-200 active:scale-[0.99] ${active ? 'bg-[#FFD600] border-[#FFD600] text-[#080808] shadow-[0_10px_30px_rgba(255,214,0,0.16)]' : 'bg-white/[0.03] border-white/10 text-white hover:border-[#FFD600]/35 hover:bg-white/[0.05]'}`}
                >
                  <span className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 font-display text-[13px] font-bold ${active ? 'bg-[#080808]/10 text-[#080808]' : 'bg-[#FFD600]/10 text-[#FFD600]'}`}>
                    {lang.code.toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="block font-display text-[14px] font-bold tracking-[0.01em]">{lang.name}</span>
                      {lang.recommended && (
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[8px] font-bold tracking-[0.08em] uppercase ${active ? 'bg-[#080808]/10 text-[#080808]' : 'bg-[#FFD600]/15 text-[#FFD600]'}`}>
                          Recommended
                        </span>
                      )}
                    </span>
                    <span className={`block mt-0.5 text-[12px] ${active ? 'text-[#080808]/70' : 'text-[#A3A3A3]'}`}>{lang.native}</span>
                  </span>
                  <span className={`h-6 w-6 rounded-full border flex items-center justify-center shrink-0 ${active ? 'bg-[#080808] border-[#080808] text-[#FFD600]' : 'border-white/15 text-transparent'}`}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 pt-2">
          <button
            onClick={continueNext}
            className="group w-full inline-flex items-center justify-center gap-3 bg-[#FFD600] px-6 py-4 rounded-2xl font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 active:scale-[0.99] shadow-[0_10px_30px_rgba(255,214,0,0.18)]"
          >
            CONTINUE
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  )
}
