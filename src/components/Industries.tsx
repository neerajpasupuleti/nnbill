import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { industryShowcase } from '../data/site'

function IndustryIllustration({ kind }: { kind: string }) {
  const s = { stroke: '#080808', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const y = '#FFD600'
  const map: Record<string, React.ReactNode> = {
    restaurant: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <ellipse cx="100" cy="110" rx="62" ry="12" {...s} />
        <path d="M38 110 L38 135 M162 110 L162 135" {...s} />
        <path d="M70 55 C70 40 85 32 100 32 C115 32 130 40 130 55 L130 90 L70 90 Z" {...s} fill="#FFF" />
        <line x1="100" y1="32" x2="100" y2="22" {...s} />
        <circle cx="100" cy="20" r="3" fill={y} stroke="#080808" strokeWidth="1" />
        <rect x="145" y="45" width="34" height="48" rx="4" {...s} fill="#FFF" />
        <line x1="152" y1="58" x2="172" y2="58" stroke="#D8D8D0" />
        <line x1="152" y1="66" x2="168" y2="66" stroke="#D8D8D0" />
        <line x1="152" y1="74" x2="165" y2="74" stroke="#D8D8D0" />
        <text x="162" y="88" fontFamily="Space Grotesk, Arial" fontSize="6" fontWeight="700" fill="#080808" textAnchor="middle">BILL</text>
        <rect x="145" y="45" width="34" height="8" rx="4" fill={y} />
      </svg>
    ),
    retail: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <path d="M60 60 L70 45 L130 45 L140 60 L140 130 L60 130 Z" {...s} fill="#FFF" />
        <path d="M85 60 L85 52 A15 15 0 0 1 115 52 L115 60" {...s} />
        <rect x="18" y="75" width="34" height="44" rx="4" fill={y} stroke="#080808" strokeWidth="1.5" />
        <path d="M28 85 L28 80 A7 7 0 0 1 42 80 L42 85" {...s} />
        <rect x="148" y="70" width="40" height="55" rx="4" fill="#080808" />
        <text x="168" y="92" fontFamily="Manrope, Arial" fontSize="6" fill="#A3A3A3" textAnchor="middle" letterSpacing="1">SALE</text>
        <text x="168" y="112" fontFamily="Space Grotesk, Arial" fontSize="13" fontWeight="700" fill="#FFD600" textAnchor="middle">₹799</text>
      </svg>
    ),
    grocery: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <path d="M45 35 L155 35 L145 130 L55 130 Z" {...s} fill="#FFF" />
        <line x1="52" y1="65" x2="148" y2="65" stroke="#080808" strokeOpacity="0.15" />
        <line x1="54" y1="95" x2="146" y2="95" stroke="#080808" strokeOpacity="0.15" />
        <rect x="65" y="48" width="18" height="14" rx="2" fill={y} stroke="#080808" strokeWidth="1" />
        <rect x="90" y="48" width="18" height="14" rx="2" fill="#FFF" stroke="#080808" strokeWidth="1" />
        <rect x="115" y="48" width="18" height="14" rx="2" fill="#FFF" stroke="#080808" strokeWidth="1" />
        <rect x="68" y="78" width="18" height="14" rx="2" fill="#FFF" stroke="#080808" strokeWidth="1" />
        <rect x="93" y="78" width="18" height="14" rx="2" fill={y} stroke="#080808" strokeWidth="1" />
        <rect x="118" y="78" width="18" height="14" rx="2" fill="#FFF" stroke="#080808" strokeWidth="1" />
        <circle cx="150" cy="112" r="22" fill="#080808" />
        <text x="150" y="116" fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#FFD600" textAnchor="middle">FAST</text>
      </svg>
    ),
    fashion: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <path d="M100 30 L125 40 L145 35 L155 60 L135 68 L130 130 L70 130 L65 68 L45 60 L55 35 L75 40 Z" {...s} fill="#FFF" />
        <path d="M85 40 L100 58 L115 40" {...s} />
        <rect x="18" y="95" width="36" height="22" rx="4" fill={y} stroke="#080808" strokeWidth="1.5" />
        <text x="36" y="110" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#080808" textAnchor="middle">M</text>
        <rect x="148" y="95" width="36" height="22" rx="4" fill="#FFF" stroke="#080808" strokeWidth="1.5" />
        <text x="166" y="110" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#080808" textAnchor="middle">L</text>
      </svg>
    ),
    salon: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <circle cx="85" cy="70" r="26" {...s} fill="none" />
        <circle cx="135" cy="70" r="26" {...s} fill="none" />
        <line x1="103" y1="88" x2="118" y2="110" {...s} />
        <line x1="118" y1="110" x2="103" y2="138" {...s} />
        <line x1="118" y1="110" x2="133" y2="138" {...s} />
        <circle cx="85" cy="70" r="4" fill={y} stroke="#080808" strokeWidth="1" />
        <circle cx="135" cy="70" r="4" fill={y} stroke="#080808" strokeWidth="1" />
        <rect x="18" y="45" width="44" height="60" rx="6" fill="#080808" />
        <text x="40" y="66" fontFamily="Manrope, Arial" fontSize="6" fill="#A3A3A3" textAnchor="middle">BOOK</text>
        <text x="40" y="84" fontFamily="Space Grotesk, Arial" fontSize="16" fontWeight="700" fill="#FFD600" textAnchor="middle">11:00</text>
        <text x="40" y="96" fontFamily="Manrope, Arial" fontSize="5" fill="#A3A3A3" textAnchor="middle">TODAY</text>
      </svg>
    ),
    electronics: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <rect x="55" y="35" width="90" height="62" rx="6" {...s} fill="#FFF" />
        <rect x="60" y="40" width="80" height="48" rx="3" fill="#080808" />
        <polyline points="75,72 90,58 100,65 125,48" fill="none" stroke={y} strokeWidth="2" strokeLinecap="round" />
        <path d="M90 97 L110 97 L115 115 L85 115 Z" {...s} fill="#FFF" />
        <line x1="75" y1="115" x2="125" y2="115" {...s} />
        <rect x="145" y="80" width="34" height="50" rx="5" {...s} fill="#FFF" />
        <circle cx="162" cy="121" r="2" fill="#080808" />
        <rect x="150" y="86" width="24" height="28" rx="2" fill="#F5F5F0" stroke="#080808" strokeWidth="0.8" />
      </svg>
    ),
    services: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <rect x="45" y="30" width="75" height="100" rx="6" {...s} fill="#FFF" />
        <rect x="45" y="30" width="75" height="20" rx="6" fill={y} />
        <rect x="45" y="42" width="75" height="8" fill={y} />
        <line x1="58" y1="68" x2="105" y2="68" stroke="#DDD" />
        <line x1="58" y1="80" x2="98" y2="80" stroke="#DDD" />
        <line x1="58" y1="92" x2="100" y2="92" stroke="#DDD" />
        <text x="58" y="118" fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#080808">₹12,000</text>
        <circle cx="145" cy="90" r="28" fill="#080808" />
        <text x="145" y="86" fontFamily="Manrope, Arial" fontSize="6" fill="#A3A3A3" textAnchor="middle">CLIENTS</text>
        <text x="145" y="104" fontFamily="Space Grotesk, Arial" fontSize="16" fontWeight="700" fill="#FFD600" textAnchor="middle">18</text>
      </svg>
    ),
    other: (
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden="true">
        <rect x="40" y="45" width="50" height="50" rx="8" {...s} fill="#FFF" />
        <rect x="110" y="45" width="50" height="50" rx="8" fill={y} stroke="#080808" strokeWidth="1.5" />
        <rect x="75" y="100" width="50" height="50" rx="8" fill="#080808" />
        <text x="65" y="76" fontFamily="Space Grotesk, Arial" fontSize="18" fontWeight="700" fill="#080808" textAnchor="middle">+</text>
        <text x="135" y="76" fontFamily="Space Grotesk, Arial" fontSize="18" fontWeight="700" fill="#080808" textAnchor="middle">+</text>
        <text x="100" y="131" fontFamily="Space Grotesk, Arial" fontSize="18" fontWeight="700" fill="#FFD600" textAnchor="middle">?</text>
        <path d="M90 70 L110 70 M100 95 L100 100" stroke="#080808" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    ),
  }
  return <>{map[kind] || map.other}</>
}

export function Industries() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [active, setActive] = useState<string>('restaurant')

  return (
    <section id="industries" className="bg-[#111111] text-white py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#A3A3A3] mb-8">
              Built for many kinds of work
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(40px,7vw,112px)]">
              WHATEVER YOU BUILD.
              <br />
              <span className="text-[#FFD600]">WE&apos;RE BUILDING FOR IT.</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4 text-[17px] leading-[1.9] text-[#A3A3A3] max-w-[420px]">
            Different businesses, different rhythms. NN Bill is being shaped to feel at home in all of them.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {industryShowcase.map((ind, i) => {
            const isActive = active === ind.key
            return (
              <motion.button
                key={ind.key}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                onClick={() => setActive(ind.key)}
                onMouseEnter={() => setActive(ind.key)}
                className={`group relative text-left p-6 sm:p-7 min-h-[280px] flex flex-col justify-between transition-colors duration-300 ${isActive ? 'bg-[#FFD600] text-[#080808]' : 'bg-[#111111] text-white hover:bg-[#181818]'}`}
                aria-pressed={isActive}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={`font-display text-[11px] tracking-[0.16em] ${isActive ? 'text-[#080808]/60' : 'text-[#FFD600]/80'}`}>0{i + 1}</span>
                  <span className={`h-8 w-8 rounded-full border flex items-center justify-center transition-transform duration-300 ${isActive ? 'border-[#080808]/30 rotate-45' : 'border-white/20 group-hover:rotate-45'}`}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 6h10M7 2l4 4-4 4" /></svg>
                  </span>
                </div>
                <div className="my-4 h-[120px] sm:h-[130px] transition-transform duration-500 group-hover:scale-[1.03] origin-left">
                  <IndustryIllustration kind={ind.key} />
                </div>
                <div>
                  <h3 className={`font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] leading-tight mb-2 ${isActive ? 'text-[#080808]' : 'text-white'}`}>{ind.label}</h3>
                  <p className={`text-[13px] leading-[1.7] ${isActive ? 'text-[#080808]/70' : 'text-[#A3A3A3]'}`}>{ind.desc}</p>
                </div>
              </motion.button>
            )
          })}
        </div>

        <p className="mt-8 text-[12px] leading-[1.8] text-[#A3A3A3]/70 max-w-[640px]">
          <span className="text-[#FFD600]">*</span> Industry examples show the vision for NN Bill&apos;s adaptable platform. Specific workflows are being developed and will roll out over time.
        </p>
      </div>
    </section>
  )
}
