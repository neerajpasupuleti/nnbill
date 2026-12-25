import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { brand, navLinks } from '../data/site'
import { navigate, type SectionKey } from '../data/navigate'
import { Logo } from './Logo'

export function SideNav({ active }: { active: SectionKey }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    navigate(href)
  }

  const Links = ({ onPick }: { onPick?: () => void }) => (
    <nav className="flex flex-col gap-1" aria-label="Primary">
      {navLinks.map((l, i) => {
        const isActive = active === l.href.replace('#', '')
        return (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => { e.preventDefault(); go(l.href); onPick?.() }}
            className={`group relative flex items-center gap-4 rounded-md px-4 py-3.5 transition-colors duration-200 ${
              isActive ? 'text-[#FFD600] bg-white/[0.04]' : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.03]'
            }`}
          >
            <span className={`font-display text-[10px] tracking-[0.1em] w-5 shrink-0 ${isActive ? 'text-[#FFD600]' : 'text-white/25 group-hover:text-[#FFD600]/70'}`}>0{i + 1}</span>
            <span className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase">{l.label}</span>
            <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] bg-[#FFD600] transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`} />
          </a>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* Desktop permanent side panel */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 h-[100dvh] z-50 w-[96px] xl:w-[220px] flex-col border-r border-white/10 bg-[#0A0A0A] overscroll-behavior-contain">
        <button
          onClick={() => go('#top')}
          className="flex h-[112px] xl:h-[136px] items-center justify-center xl:justify-start xl:px-5 border-b border-white/10 group"
          aria-label="NN BILL home"
        >
          <div className="flex flex-col items-center xl:items-start">
            <Logo className="h-[84px] xl:h-[104px]" />
            <span className="-mt-6 font-display text-[8px] tracking-[0.12em] xl:text-[9px] xl:tracking-[0.32em] text-[#A3A3A3] whitespace-nowrap">ONE PLATFORM</span>
          </div>
        </button>

        <div className="flex-1 flex flex-col justify-center px-2 xl:px-4 py-8 overflow-y-auto">
          <p className="hidden xl:block px-4 mb-5 font-display text-[9px] tracking-[0.28em] text-white/30 uppercase">Navigation</p>
          <nav className="flex flex-col gap-1" aria-label="Primary">
            {navLinks.map((l, i) => {
              const isActive = active === l.href.replace('#', '')
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href) }}
                  title={l.label}
                  className={`group relative flex items-center gap-4 rounded-md px-3 xl:px-4 py-3.5 transition-colors duration-200 ${
                    isActive ? 'text-[#FFD600] bg-white/[0.04]' : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <span className={`font-display text-[10px] tracking-[0.1em] w-5 shrink-0 ${isActive ? 'text-[#FFD600]' : 'text-white/25 group-hover:text-[#FFD600]/70'}`}>0{i + 1}</span>
                  <span className="hidden xl:inline font-display text-[12px] font-semibold tracking-[0.16em] uppercase">{l.label}</span>
                  <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] bg-[#FFD600] transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`} />
                </a>
              )
            })}
          </nav>
        </div>

        <div className="p-3 xl:p-5 border-t border-white/10">
          <a
            href="#early-access"
            onClick={(e) => { e.preventDefault(); go('#early-access') }}
            className="group flex items-center justify-center xl:justify-between gap-2 bg-[#FFD600] px-3 xl:px-4 py-4 font-display text-[10px] font-bold tracking-[0.16em] text-[#080808] hover:-translate-y-0.5 transition-transform duration-200"
          >
            <span className="hidden xl:inline">EARLY ACCESS</span>
            <ArrowUpRight size={16} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="hidden xl:block mt-5 font-display text-[9px] leading-[1.8] tracking-[0.12em] text-white/25 uppercase">
            Built around<br />your business.
          </p>
        </div>
      </aside>

      {/* Mobile permanent slim rail */}
      <aside className="lg:hidden fixed top-0 left-0 bottom-0 h-[100dvh] z-50 w-[58px] bg-[#0A0A0A] border-r border-white/10 flex flex-col items-center overflow-y-auto overscroll-y-contain overscroll-x-none touch-pan-y [-webkit-overflow-scrolling:touch]">
        <button onClick={() => go('#top')} className="h-[72px] w-full flex items-center justify-center border-b border-white/10" aria-label="NN BILL home">
          <Logo className="h-12" />
        </button>
        <button
          onClick={() => setOpen(true)}
          className="mt-5 flex flex-col items-center gap-2 text-[#A3A3A3]"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <span className="flex flex-col gap-[5px] w-5">
            <span className="block h-[2px] w-full bg-[#FFD600]" />
            <span className="block h-[2px] w-full bg-white/70" />
            <span className="block h-[2px] w-3 bg-white/50" />
          </span>
          <span className="font-display text-[8px] tracking-[0.28em] uppercase [writing-mode:vertical-rl] rotate-180 mt-3 text-white/50">Menu</span>
        </button>

        <div className="flex-1 flex flex-col items-center justify-center gap-3 py-4">
          {navLinks.map((l, i) => {
            const isActive = active === l.href.replace('#', '')
            return (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                aria-label={l.label}
                title={l.label}
                className={`h-7 w-7 flex items-center justify-center font-display text-[9px] tracking-[0.05em] rounded-sm transition-colors ${isActive ? 'text-[#080808] bg-[#FFD600]' : 'text-white/30 hover:text-[#FFD600]'}`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>

        <a
          href="#early-access"
          onClick={(e) => { e.preventDefault(); go('#early-access') }}
          className="mb-4 h-10 w-10 flex items-center justify-center bg-[#FFD600] text-[#080808]"
          aria-label="Get early access"
          title="Get early access"
        >
          <ArrowUpRight size={16} />
        </a>
      </aside>

      {/* Mobile expanded panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="lg:hidden fixed inset-0 z-[60] bg-black/60"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed top-0 left-0 bottom-0 h-[100dvh] z-[70] w-[min(320px,84vw)] bg-[#0A0A0A] border-r border-white/10 flex flex-col overscroll-behavior-contain"
            >
              <div className="h-[72px] px-5 flex items-center justify-between border-b border-white/10">
                <Logo className="h-14" />
                <button onClick={() => setOpen(false)} aria-label="Close navigation" className="h-10 w-10 inline-flex items-center justify-center text-white">
                  <X size={22} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-8">
                <p className="px-4 mb-5 font-display text-[9px] tracking-[0.28em] text-white/30 uppercase">Navigation</p>
                <Links onPick={() => setOpen(false)} />
              </div>
              <div className="p-5 border-t border-white/10">
                <a
                  href="#early-access"
                  onClick={(e) => { e.preventDefault(); go('#early-access') }}
                  className="flex w-full items-center justify-between gap-2 bg-[#FFD600] px-5 py-4 font-display text-[11px] font-bold tracking-[0.16em] text-[#080808]"
                >
                  <span>GET EARLY ACCESS</span>
                  <ArrowUpRight size={16} />
                </a>
                <p className="mt-5 font-display text-[10px] tracking-[0.12em] text-white/30">{brand.tagline}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
