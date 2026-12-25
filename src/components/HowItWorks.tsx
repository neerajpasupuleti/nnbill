import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Tell us about your business.',
    desc: 'Choose your industry and share the basics. NN Bill starts by understanding how you work.',
  },
  {
    num: '02',
    title: 'Build your workspace.',
    desc: 'Configure the modules and workflows that fit your business — keep what matters, leave out what doesn’t.',
  },
  {
    num: '03',
    title: 'Manage with confidence.',
    desc: 'Bring your everyday operations together in one clear place, and grow with a system that grows with you.',
  },
]

export function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section className="bg-[#F5F5F0] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8">
              How it comes together
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(42px,7.5vw,118px)]">
              YOUR BUSINESS.
              <br />
              <span className="text-[#080808]/25">YOUR WORKFLOW.</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4 text-[17px] leading-[1.9] text-[#333] max-w-[420px]">
            A simple path from "this is how we work" to a workspace that actually reflects it.
          </motion.p>
        </div>

        <div className="relative">
          {/* connector line desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-px bg-[#080808]/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-[#FFD600] origin-left"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                className="relative"
              >
                <div className="flex items-center gap-5 mb-8 lg:mb-10">
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#080808] text-[#FFD600] font-display text-[20px] font-bold border border-[#080808]">
                    {step.num}
                  </div>
                  <div className="lg:hidden h-px flex-1 bg-[#080808]/10">
                    {i < steps.length - 1 && <div className="h-full w-full bg-[#FFD600]/40" />}
                  </div>
                </div>
                <p className="font-display text-[11px] tracking-[0.2em] text-[#080808]/45 mb-4">STEP {step.num}</p>
                <h3 className="font-display text-[clamp(26px,3.2vw,40px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#080808] mb-5 max-w-[420px]">
                  {step.title}
                </h3>
                <p className="text-[16px] leading-[1.9] text-[#444] max-w-[420px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 lg:mt-24 flex items-center gap-4 border-t border-[#080808]/10 pt-8"
        >
          <span className="h-2 w-2 bg-[#FFD600] rotate-45" />
          <p className="font-display text-[13px] tracking-[0.1em] text-[#080808]/60">A platform that takes shape around you — not the other way around.</p>
        </motion.div>
      </div>
    </section>
  )
}
