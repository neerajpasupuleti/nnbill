import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { faqs } from '../data/site'
import { Plus } from 'lucide-react'

export function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [open, setOpen] = useState<number>(0)

  return (
    <section className="bg-[#FFFFFF] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8">
              Questions
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.9] tracking-[-0.04em] text-[clamp(40px,5.5vw,84px)]">
              GOOD TO
              <br />
              <span className="text-[#080808]/25">KNOW.</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 text-[16px] leading-[1.9] text-[#444] max-w-[360px]">
              A few honest answers about what NN Bill is, who it&apos;s for and where we are in the journey.
            </motion.p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#080808]/10">
              {faqs.map((faq, i) => {
                const isOpen = open === i
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.05 * i }}
                    className="border-b border-[#080808]/10"
                  >
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="w-full flex items-start justify-between gap-6 py-6 sm:py-7 text-left group"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                    >
                      <span className="flex items-start gap-5 sm:gap-8">
                        <span className="font-display text-[12px] font-bold tracking-[0.14em] text-[#FFD600] mt-1.5">0{i + 1}</span>
                        <span className="font-display text-[20px] sm:text-[24px] font-semibold tracking-[-0.01em] leading-[1.25] text-[#080808] group-hover:text-[#080808]/70 transition-colors">
                          {faq.q}
                        </span>
                      </span>
                      <span className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#080808]/15 transition-all duration-300 ${isOpen ? 'bg-[#080808] text-[#FFD600] rotate-45' : 'bg-transparent text-[#080808] group-hover:bg-[#FFD600] group-hover:border-[#FFD600]'}`}>
                        <Plus size={18} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-button-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-[52px] sm:pl-[76px] pr-14 pb-8">
                            <p className="text-[16px] leading-[1.9] text-[#444] max-w-[720px]">{faq.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
