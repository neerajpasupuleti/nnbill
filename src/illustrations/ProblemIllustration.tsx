import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function ProblemIllustration() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  const businesses = [
    { label: 'RESTAURANT', icon: 'M3 10h18M5 10v8a2 2 0 002 2h10a2 2 0 002-2v-8M8 6h8' },
    { label: 'RETAIL', icon: 'M6 7V5a2 2 0 012-2h8a2 2 0 012 2v2M3 7h18l-1 12a2 2 0 01-2 2H6a2 2 0 01-2-2L3 7z' },
    { label: 'GROCERY', icon: 'M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2zM3 4h2l2 10h10l2-7H7' },
    { label: 'SALON', icon: 'M7 20l4-10 4 10M8 4a3 3 0 106 0M12 7v3' },
    { label: 'SERVICES', icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M9 13h6 M9 17h4' },
  ]

  return (
    <div ref={ref} className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-4 items-center">
        {/* left: different businesses */}
        <div className="bg-white border border-[#080808]/10 p-6 sm:p-8">
          <p className="font-display text-[11px] tracking-[0.2em] text-[#080808]/50 mb-6">DIFFERENT BUSINESSES</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {businesses.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                className="flex items-center gap-3 border border-[#080808]/10 bg-[#F5F5F0] px-3 py-3"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d={b.icon} />
                </svg>
                <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.1em] text-[#080808]">{b.label}</span>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center border border-dashed border-[#080808]/20 px-3 py-3"
            >
              <span className="font-display text-[11px] tracking-[0.1em] text-[#080808]/40">+ MANY MORE</span>
            </motion.div>
          </div>
        </div>

        {/* middle: arrow / friction */}
        <div className="flex lg:flex-col items-center justify-center gap-4 py-2 lg:px-4">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block h-px w-16 bg-[#080808]/20 origin-left"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[#080808]/15 bg-white font-display text-[18px] text-[#080808]"
          >
            <motion.span
              animate={inView ? { x: [0, 4, 0] } : {}}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="hidden lg:inline"
            >
              →
            </motion.span>
            <motion.span
              animate={inView ? { y: [0, 4, 0] } : {}}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="lg:hidden"
            >
              ↓
            </motion.span>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block h-px w-16 bg-[#080808]/20 origin-left"
          />
        </div>

        {/* right: the rigid system vs adaptive */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 1 }}
            animate={inView ? { opacity: [1, 1, 0.25] } : {}}
            transition={{ duration: 1.2, delay: 1.2, times: [0, 0.3, 1] }}
            className="bg-[#111111] text-white p-6 sm:p-8 border border-[#111111]"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3]">ONE RIGID SYSTEM</p>
              <span className="font-display text-[10px] tracking-[0.1em] text-[#FF6A6A]/80 border border-[#FF6A6A]/30 px-2 py-1">DOESN&apos;T FIT</span>
            </div>
            <div className="space-y-3">
              {['Same workflow for everyone', 'Forced fields &amp; steps', 'Workarounds become the process', 'Your business adapts to the tool'].map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-px w-4 bg-white/20" />
                  <span className="font-body text-[13px] text-white/60" dangerouslySetInnerHTML={{ __html: t }} />
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-4 gap-2 opacity-40">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-6 bg-white/10 rounded-sm" />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#FFD600] text-[#080808] p-6 sm:p-8 border border-[#FFD600] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-7 w-auto object-contain" />
                <span className="font-display text-[10px] tracking-[0.1em] text-[#080808] border border-[#080808]/30 px-2 py-1 font-bold">ADAPTS TO YOU</span>
              </div>
              <div className="space-y-3">
                {['Workflows shaped around you', 'The modules you actually need', 'A system that grows with you', 'The tool adapts to your business'].map((t, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 bg-[#080808] rotate-45" />
                    <span className="font-body text-[13px] text-[#080808]/85 font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] leading-tight">
              Built around your business.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
