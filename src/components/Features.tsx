import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { features } from '../data/site'

function FeatureIllustration({ index }: { index: number }) {
  const common = { stroke: '#080808', strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  // Each returns a distinct small scene
  const scenes = [
    // 01 Smart Billing
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect x="70" y="30" width="140" height="180" rx="8" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
      <rect x="70" y="30" width="140" height="30" rx="8" fill="#FFD600" />
      <rect x="70" y="50" width="140" height="10" fill="#FFD600" />
      <text x="90" y="50" fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#080808" letterSpacing="2">INVOICE</text>
      <line x1="92" y1="90" x2="188" y2="90" stroke="#D8D8D0" />
      <line x1="92" y1="112" x2="170" y2="112" stroke="#D8D8D0" />
      <line x1="92" y1="134" x2="160" y2="134" stroke="#D8D8D0" />
      <line x1="92" y1="156" x2="175" y2="156" stroke="#D8D8D0" />
      <text x="92" y="86" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Cappuccino x2      ₹240</text>
      <text x="92" y="108" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Sandwich            ₹180</text>
      <text x="92" y="130" fontFamily="Manrope, Arial" fontSize="8" fill="#666">Cake slice          ₹150</text>
      <text x="92" y="182" fontFamily="Space Grotesk, Arial" fontSize="13" fontWeight="700" fill="#080808">TOTAL ₹570</text>
      <circle cx="235" cy="170" r="34" fill="#080808" />
      <path d="M222 170 L231 179 L248 160" stroke="#FFD600" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.g initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }}>
        <rect x="228" y="60" width="70" height="34" rx="17" fill="#F5F5F0" stroke="#080808" strokeWidth="1.5" />
        <text x="263" y="81" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#080808" textAnchor="middle">PAID</text>
      </motion.g>
    </svg>,
    // 02 Inventory
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <g transform="translate(40,40)">
        {[0,1,2].map((r) => [0,1,2].map((c) => {
          const x = c * 72; const y = r * 52;
          const highlight = r === 0 && c === 1;
          return <g key={`${r}-${c}`} transform={`translate(${x},${y})`}>
            <path d="M0 16 L30 4 L60 16 L60 44 L30 56 L0 44 Z" fill={highlight ? '#FFD600' : '#FFFFFF'} stroke="#080808" strokeWidth="1.4" />
            <path d="M0 16 L30 28 L60 16" fill="none" stroke="#080808" strokeWidth="1.4" />
            <line x1="30" y1="28" x2="30" y2="56" stroke="#080808" strokeWidth="1.4" />
          </g>
        }))}
      </g>
      <g transform="translate(210,150)">
        <rect width="84" height="54" rx="8" fill="#080808" />
        <text x="12" y="22" fontFamily="Manrope, Arial" fontSize="8" fill="#A3A3A3" letterSpacing="1">IN STOCK</text>
        <text x="12" y="44" fontFamily="Space Grotesk, Arial" fontSize="20" fontWeight="700" fill="#FFD600">1,284</text>
      </g>
    </svg>,
    // 03 Customers
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      {[
        { cx: 110, cy: 90, r: 34, name: 'A', fill: '#FFD600', fg: '#080808' },
        { cx: 200, cy: 120, r: 42, name: 'M', fill: '#080808', fg: '#FFD600' },
        { cx: 135, cy: 170, r: 28, name: 'R', fill: '#FFFFFF', fg: '#080808' },
      ].map((p) => (
        <g key={p.name}>
          <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.fill} stroke="#080808" strokeWidth="1.5" />
          <text x={p.cx} y={p.cy + 7} fontFamily="Space Grotesk, Arial" fontSize={p.r * 0.7} fontWeight="700" fill={p.fg} textAnchor="middle">{p.name}</text>
        </g>
      ))}
      <g transform="translate(200,45)">
        <rect width="92" height="44" rx="6" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <text x="12" y="18" fontFamily="Manrope, Arial" fontSize="8" fill="#666">TOTAL CUSTOMERS</text>
        <text x="12" y="36" fontFamily="Space Grotesk, Arial" fontSize="16" fontWeight="700" fill="#080808">342</text>
      </g>
      <path d="M144 90 C165 95 170 100 158 118" {...common} strokeDasharray="4 4" />
      <path d="M165 152 C175 145 180 140 178 138" {...common} strokeDasharray="4 4" />
    </svg>,
    // 04 Expenses
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect x="55" y="35" width="210" height="150" rx="10" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
      <text x="75" y="65" fontFamily="Manrope, Arial" fontSize="9" fill="#666" letterSpacing="1">EXPENSE BREAKDOWN</text>
      <g transform="translate(120,125)">
        <circle r="52" fill="none" stroke="#EEEDE7" strokeWidth="18" />
        <circle r="52" fill="none" stroke="#FFD600" strokeWidth="18" strokeDasharray="130 327" transform="rotate(-90)" />
        <circle r="52" fill="none" stroke="#080808" strokeWidth="18" strokeDasharray="80 327" strokeDashoffset="-130" transform="rotate(-90)" />
        <circle r="52" fill="none" stroke="#CFCFC7" strokeWidth="18" strokeDasharray="117 327" strokeDashoffset="-210" transform="rotate(-90)" />
        <text y="5" fontFamily="Space Grotesk, Arial" fontSize="14" fontWeight="700" fill="#080808" textAnchor="middle">₹24k</text>
      </g>
      <g transform="translate(200,95)" fontFamily="Manrope, Arial" fontSize="9" fill="#333">
        <circle cx="0" cy="-4" r="4" fill="#FFD600" /><text x="10" y="0">Supplies</text>
        <circle cx="0" cy="16" r="4" fill="#080808" /><text x="10" y="20">Rent</text>
        <circle cx="0" cy="36" r="4" fill="#CFCFC7" /><text x="10" y="40">Other</text>
      </g>
    </svg>,
    // 05 Analytics
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect x="45" y="30" width="230" height="160" rx="10" fill="#080808" />
      <text x="65" y="58" fontFamily="Manrope, Arial" fontSize="9" fill="#A3A3A3" letterSpacing="1">GROWTH</text>
      <text x="65" y="82" fontFamily="Space Grotesk, Arial" fontSize="22" fontWeight="700" fill="#FFFFFF">+24.8%</text>
      <polyline points="65,160 100,135 135,145 170,110 205,120 245,85" fill="none" stroke="#FFD600" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="65,160 100,135 135,145 170,110 205,120 245,85 245,170 65,170" fill="#FFD600" fillOpacity="0.1" />
      {[{x:65,y:160},{x:100,y:135},{x:135,y:145},{x:170,y:110},{x:205,y:120},{x:245,y:85}].map((p,i)=>(<circle key={i} cx={p.x} cy={p.y} r="4" fill={i===5?'#FFD600':'#111'} stroke="#FFD600" strokeWidth="2"/>))}
      <g transform="translate(200,50)">
        <rect width="58" height="24" rx="12" fill="#FFD600" fillOpacity="0.15" />
        <text x="29" y="16" fontFamily="Manrope, Arial" fontSize="10" fontWeight="700" fill="#FFD600" textAnchor="middle">↑ 24%</text>
      </g>
    </svg>,
    // 06 Invoice management
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <g transform="translate(60,35)">
        <rect x="20" y="10" width="130" height="165" rx="8" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="10" y="20" width="130" height="165" rx="8" fill="#F5F5F0" stroke="#080808" strokeWidth="1.5" />
        <rect x="0" y="30" width="130" height="165" rx="8" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="0" y="30" width="130" height="28" rx="8" fill="#FFD600" />
        <rect x="0" y="48" width="130" height="10" fill="#FFD600" />
        <text x="14" y="49" fontFamily="Space Grotesk, Arial" fontSize="9" fontWeight="700" fill="#080808">INV-1048</text>
        <line x1="16" y1="82" x2="110" y2="82" stroke="#DDD" />
        <line x1="16" y1="100" x2="100" y2="100" stroke="#DDD" />
        <line x1="16" y1="118" x2="90" y2="118" stroke="#DDD" />
        <text x="16" y="150" fontFamily="Space Grotesk, Arial" fontSize="12" fontWeight="700" fill="#080808">₹2,400</text>
        <rect x="16" y="160" width="52" height="20" rx="10" fill="#EAF7F1" />
        <text x="42" y="173" fontFamily="Manrope, Arial" fontSize="8" fontWeight="700" fill="#1F8F5F" textAnchor="middle">PAID</text>
      </g>
      <g transform="translate(210,120)">
        <rect width="76" height="72" rx="8" fill="#080808" />
        <text x="12" y="24" fontFamily="Manrope, Arial" fontSize="8" fill="#A3A3A3">PENDING</text>
        <text x="12" y="48" fontFamily="Space Grotesk, Arial" fontSize="22" fontWeight="700" fill="#FFD600">07</text>
        <text x="12" y="62" fontFamily="Manrope, Arial" fontSize="7" fill="#A3A3A3">invoices</text>
      </g>
    </svg>,
    // 07 Team
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      {[
        { x: 160, y: 70, s: 28, c: '#FFD600', l: 'O', role: 'OWNER' },
        { x: 90, y: 160, s: 24, c: '#FFFFFF', l: 'S', role: 'STAFF' },
        { x: 160, y: 175, s: 24, c: '#FFFFFF', l: 'M', role: 'MANAGER' },
        { x: 230, y: 160, s: 24, c: '#FFFFFF', l: 'C', role: 'CASHIER' },
      ].map((p) => (
        <g key={p.role}>
          {p.role !== 'OWNER' && <line x1="160" y1="98" x2={p.x} y2={p.y - p.s} stroke="#080808" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3" />}
          <circle cx={p.x} cy={p.y} r={p.s} fill={p.c} stroke="#080808" strokeWidth="1.5" />
          <text x={p.x} y={p.y + 6} fontFamily="Space Grotesk, Arial" fontSize={p.s * 0.7} fontWeight="700" fill="#080808" textAnchor="middle">{p.l}</text>
          <text x={p.x} y={p.y + p.s + 18} fontFamily="Manrope, Arial" fontSize="8" fill="#666" textAnchor="middle" letterSpacing="1">{p.role}</text>
        </g>
      ))}
    </svg>,
    // 08 Customization
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect x="50" y="40" width="220" height="150" rx="10" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
      <rect x="50" y="40" width="220" height="32" rx="10" fill="#F5F5F0" />
      <rect x="50" y="62" width="220" height="10" fill="#F5F5F0" />
      <circle cx="68" cy="56" r="4" fill="#FFD600" />
      <text x="80" y="60" fontFamily="Manrope, Arial" fontSize="8" fill="#666" letterSpacing="1">YOUR WORKSPACE</text>
      <g transform="translate(68,90)">
        <rect width="84" height="36" rx="6" fill="#FFD600" stroke="#080808" strokeWidth="1" />
        <text x="10" y="22" fontFamily="Manrope, Arial" fontSize="9" fontWeight="700" fill="#080808">Billing</text>
        <rect x="92" y="0" width="84" height="36" rx="6" fill="#FFFFFF" stroke="#080808" strokeWidth="1" />
        <text x="102" y="22" fontFamily="Manrope, Arial" fontSize="9" fill="#080808">Inventory</text>
        <rect x="0" y="44" width="84" height="36" rx="6" fill="#FFFFFF" stroke="#080808" strokeWidth="1" />
        <text x="10" y="66" fontFamily="Manrope, Arial" fontSize="9" fill="#080808">Customers</text>
        <rect x="92" y="44" width="84" height="36" rx="6" fill="#080808" stroke="#080808" strokeWidth="1" />
        <text x="102" y="66" fontFamily="Manrope, Arial" fontSize="9" fill="#FFD600">+ Add</text>
      </g>
      <g transform="translate(228,150)">
        <circle r="26" fill="#FFD600" stroke="#080808" strokeWidth="1.5" />
        <path d="M-8 0 L0 8 L10 -6" stroke="#080808" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>,
  ]
  return <div className="w-full max-w-[420px] mx-auto aspect-[4/3]">{scenes[index]}</div>
}

export function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section id="features" className="bg-[#FFFFFF] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8">
              What NN Bill is built to do
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(42px,7.5vw,118px)]">
              BUILT FOR THE
              <br />
              <span className="text-[#080808]/25">WAY YOU WORK.</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4">
            <p className="text-[17px] leading-[1.9] text-[#333] max-w-[420px]">
              Every capability is shaped around a simple belief: your tools should feel natural to your business. Some are core concepts, others are planned as we build.
            </p>
          </motion.div>
        </div>

        <div className="divide-y divide-[#080808]/10 border-t border-b border-[#080808]/10">
          {features.map((f, i) => {
            const flip = i % 2 === 1
            return (
              <FeatureRow key={f.num} feature={f} index={i} flip={flip} />
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FeatureRow({ feature, index, flip }: { feature: typeof features[number]; index: number; flip: boolean }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-12 lg:py-16 items-center"
    >
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <div className="flex items-start gap-5">
          <span className="font-display text-[14px] font-bold tracking-[0.14em] text-[#FFD600] mt-2">{feature.num}</span>
          <div>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <h3 className="font-display text-[clamp(30px,4vw,52px)] font-bold tracking-[-0.03em] leading-[1] text-[#080808]">{feature.title}</h3>
            </div>
            <span className="inline-block mb-5 font-display text-[10px] tracking-[0.16em] uppercase text-[#080808]/55 border border-[#080808]/15 px-3 py-1.5">
              {feature.tag}
            </span>
            <p className="text-[16px] sm:text-[17px] leading-[1.9] text-[#444] max-w-[480px]">{feature.desc}</p>
          </div>
        </div>
      </div>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
        <div className={`relative bg-[#F5F5F0] border border-[#080808]/8 p-6 sm:p-10 ${flip ? 'lg:mr-6' : 'lg:ml-6'}`}>
          <div className="absolute top-4 right-4 font-display text-[10px] tracking-[0.2em] text-[#080808]/20">{feature.num}</div>
          <FeatureIllustration index={index} />
        </div>
      </div>
    </motion.div>
  )
}
