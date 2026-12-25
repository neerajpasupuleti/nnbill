import { motion, useInView } from 'framer-motion'
import { navigate } from '../data/navigate'
import { useRef } from 'react'
import { pricing } from '../data/site'
import { ArrowRight, Check } from 'lucide-react'

export function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  const go = (href: string) => navigate(href)

  return (
    <section id="pricing" className="bg-[#F5F5F0] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8">
              Pricing
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(42px,7.5vw,118px)]">
              SIMPLE PLANS.
              <br />
              <span className="text-[#080808]/25">ROOM TO GROW.</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4 text-[17px] leading-[1.9] text-[#333] max-w-[420px]">
            Transparent plans built to grow with your business. Final details will be confirmed at launch.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {pricing.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              className={`relative flex flex-col p-7 sm:p-8 border ${plan.highlight ? 'bg-[#080808] text-white border-[#080808]' : 'bg-white text-[#080808] border-[#080808]/10'}`}
            >
              {plan.highlight && (
                <span className="absolute top-6 right-6 font-display text-[10px] font-bold tracking-[0.16em] bg-[#FFD600] text-[#080808] px-3 py-1.5">
                  RECOMMENDED
                </span>
              )}
              <p className={`font-display text-[12px] tracking-[0.2em] uppercase mb-6 ${plan.highlight ? 'text-[#FFD600]' : 'text-[#080808]/50'}`}>{plan.name}</p>
              <div className="mb-2">
                <span className={`font-display text-[44px] sm:text-[52px] font-bold tracking-[-0.03em] ${plan.highlight ? 'text-white' : 'text-[#080808]'}`}>{plan.price}</span>
              </div>
              <p className={`font-display text-[11px] tracking-[0.14em] uppercase mb-6 ${plan.highlight ? 'text-[#A3A3A3]' : 'text-[#080808]/45'}`}>{plan.note}</p>
              <p className={`text-[15px] leading-[1.8] mb-8 ${plan.highlight ? 'text-[#CFCFCF]' : 'text-[#444]'}`}>{plan.desc}</p>

              <div className={`h-px w-full mb-6 ${plan.highlight ? 'bg-white/10' : 'bg-[#080808]/10'}`} />

              <ul className="space-y-4 flex-1">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${plan.highlight ? 'bg-[#FFD600] text-[#080808]' : 'bg-[#080808] text-[#FFD600]'}`}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className={`text-[14px] leading-[1.7] ${plan.highlight ? 'text-[#EAEAEA]' : 'text-[#333]'}`}>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => go('#early-access')}
                className={`mt-10 inline-flex items-center justify-center gap-3 px-6 py-4 font-display text-[12px] font-bold tracking-[0.14em] transition-transform duration-300 hover:-translate-y-1 ${
                  plan.highlight
                    ? 'bg-[#FFD600] text-[#080808]'
                    : 'bg-[#080808] text-white'
                }`}
              >
                JOIN EARLY ACCESS <ArrowRight size={15} />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-[12px] leading-[1.8] text-[#080808]/50">
          * Planned pricing — launching soon. Features and plan structure may evolve as NN Bill develops.
        </motion.p>
      </div>
    </section>
  )
}
