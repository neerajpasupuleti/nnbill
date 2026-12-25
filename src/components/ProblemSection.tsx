import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ProblemIllustration } from '../illustrations/ProblemIllustration'

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function ProblemSection() {
  return (
    <section id="problem" className="relative bg-[#F5F5F0] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-label text-[#080808]/70 mb-8">The problem</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display font-bold leading-[0.9] tracking-[-0.04em] text-[clamp(42px,7.5vw,112px)]">
                EVERY BUSINESS
                <br />
                <span className="text-[#080808]/25">IS DIFFERENT.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 font-display font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(28px,4.5vw,64px)] text-[#080808]">
                SO WHY DOES <span className="relative inline-block">
                  <span className="relative z-10">EVERY BUSINESS SOFTWARE</span>
                  <span className="absolute left-0 bottom-[0.12em] h-[0.38em] w-full bg-[#FFD600] -z-0" />
                </span>{' '}
                FEEL THE SAME?
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <p className="text-[17px] leading-[1.9] text-[#333] max-w-[520px] lg:ml-auto">
                Restaurants don&apos;t operate like retail stores. Grocery shops don&apos;t work like salons. Service businesses don&apos;t run like cafes.
              </p>
              <p className="mt-5 text-[17px] leading-[1.9] text-[#333] max-w-[520px] lg:ml-auto">
                Yet many business tools force everyone into similar workflows, rigid screens and the same compromises. <span className="font-semibold text-[#080808]">The work is different. The software rarely is.</span>
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-16 lg:mt-24">
          <div className="relative overflow-hidden border border-[#080808]/10 bg-[#080808]">
            <img
              src="/assets/problem.jpg"
              alt="Different businesses facing the same rigid software"
              width={1050}
              height={700}
              loading="lazy"
              className="block w-full h-[320px] sm:h-[480px] lg:h-[640px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-4 bg-[#080808]/85 px-5 py-4 sm:px-8">
              <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#FFD600] uppercase">The problem, in picture</span>
              <span className="font-display text-[10px] tracking-[0.18em] text-white/50 uppercase hidden sm:inline">One rigid system • many businesses</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 lg:mt-24">
          <ProblemIllustration />
        </Reveal>

        <Reveal delay={0.1} className="mt-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 border-t border-[#080808]/10 pt-8">
          <p className="font-display text-[13px] tracking-[0.18em] text-[#080808]/50 uppercase">A familiar story, told too often</p>
          <p className="font-display text-[clamp(20px,2.8vw,34px)] font-bold leading-[1.15] tracking-[-0.02em] max-w-[680px] text-[#080808]">
            One rigid system. <span className="text-[#080808]/35">Too many workarounds.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
