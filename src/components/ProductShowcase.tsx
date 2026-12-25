import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { DashboardMock } from '../illustrations/DashboardMock'

export function ProductShowcase() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section id="product" className="bg-[#F5F5F0] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8">
              The product experience
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(42px,7.5vw,118px)]">
              EVERYTHING
              <br />
              CONNECTED.
              <br />
              <span className="text-[#080808]/25">ONE PLACE.</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4">
            <p className="text-[17px] leading-[1.9] text-[#333] max-w-[420px]">
              Billing, inventory, customers and insights — brought together in a workspace that feels calm, clear and built for the way you work.
            </p>
            <p className="mt-5 font-display text-[11px] tracking-[0.18em] text-[#080808]/45 uppercase">Concept interface — for illustration</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  )
}
