import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function Philosophy() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  const lines = ['WE DON\'T BELIEVE IN', 'ONE-SIZE-FITS-ALL', 'SOFTWARE.']
  const lines2 = ['WE BELIEVE SOFTWARE', 'SHOULD FIT THE', 'BUSINESS.']

  return (
    <section id="vision" className="relative bg-[#080808] text-white py-28 sm:py-36 lg:py-48 overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full border border-white/[0.04]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] rounded-full border border-[#FFD600]/[0.08]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20vw] h-[20vw] max-w-[240px] max-h-[240px] rounded-full bg-[#FFD600]/[0.04] blur-2xl" />
      </div>

      <div ref={ref} className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 relative">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="section-label text-[#A3A3A3] mb-12">
          Our belief
        </motion.p>

        <div className="max-w-[1400px]">
          <div className="space-y-1 sm:space-y-2">
            {lines.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.p
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display font-bold leading-[0.9] tracking-[-0.045em] text-[clamp(38px,7.5vw,128px)] ${i === 1 ? 'text-white/25' : 'text-white'}`}
                >
                  {line}
                </motion.p>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="my-10 sm:my-14 h-[3px] w-full max-w-[280px] bg-[#FFD600] origin-left"
          />

          <div className="space-y-1 sm:space-y-2">
            {lines2.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.p
                  initial={{ y: '105%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 0.9, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display font-bold leading-[0.9] tracking-[-0.045em] text-[clamp(38px,7.5vw,128px)] ${i === 2 ? 'text-[#FFD600]' : 'text-white'}`}
                >
                  {line}
                </motion.p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-16 lg:mt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-white/10 pt-8"
        >
          <p className="text-[16px] leading-[1.9] text-[#A3A3A3] max-w-[520px]">
            That belief guides every decision behind NN Bill. We&apos;re building a platform that respects the uniqueness of your work.
          </p>
          <p className="font-display text-[11px] tracking-[0.25em] text-[#FFD600] uppercase">NN BILL — The Vision</p>
        </motion.div>
      </div>
    </section>
  )
}
