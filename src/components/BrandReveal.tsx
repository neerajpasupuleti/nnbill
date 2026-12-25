import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function BrandReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <section className="relative bg-[#FFD600] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full border border-[#080808]/10" />
        <div className="absolute -top-10 -right-10 h-[280px] w-[280px] rounded-full border border-[#080808]/10" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-[#080808]/10" />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.p
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8 before:bg-[#080808]"
            >
              <span className="inline-block">Introducing NN Bill</span>
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(46px,8.5vw,132px)]"
              >
                MEET YOUR
                <br />
                BUSINESS.
              </motion.h2>
            </div>
            <div className="overflow-hidden mt-1">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(46px,8.5vw,132px)] text-[#080808]/25"
              >
                MEET YOUR
                <br />
                SYSTEM.
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 max-w-[620px] text-[18px] sm:text-[20px] leading-[1.8] text-[#080808]/80"
            >
              <span className="font-semibold text-[#080808]">NN Bill</span> is being developed around one simple idea: business software should adapt to the business using it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex items-center gap-5"
            >
              <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-16 w-auto object-contain" />
              <div className="h-px flex-1 max-w-[160px] bg-[#080808]/20" />
              <p className="font-display text-[11px] tracking-[0.22em] text-[#080808]/60 uppercase">A new way to manage</p>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[520px]"
            >
              <BrandOrbit />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BrandOrbit() {
  const items = [
    { label: 'BILLING', angle: -90 },
    { label: 'INVENTORY', angle: -18 },
    { label: 'CUSTOMERS', angle: 54 },
    { label: 'ANALYTICS', angle: 126 },
    { label: 'TEAM', angle: 198 },
  ]
  const r = 42
  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 400 400" className="w-full h-full" aria-label="NN Bill platform connecting business workflows">
        <defs>
          <filter id="softY">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#080808" floodOpacity="0.15" />
          </filter>
        </defs>
        {/* rings */}
        <circle cx="200" cy="200" r="165" fill="none" stroke="#080808" strokeOpacity="0.1" strokeWidth="1" />
        <circle cx="200" cy="200" r="165" fill="none" stroke="#080808" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="4 10" />
        <circle cx="200" cy="200" r="110" fill="none" stroke="#080808" strokeOpacity="0.08" strokeWidth="1" />
        <circle cx="200" cy="200" r="70" fill="#080808" fillOpacity="0.03" />

        {/* spokes */}
        {items.map((it) => {
          const a = (it.angle * Math.PI) / 180
          const x1 = 200 + Math.cos(a) * 58
          const y1 = 200 + Math.sin(a) * 58
          const x2 = 200 + Math.cos(a) * (165 - 36)
          const y2 = 200 + Math.sin(a) * (165 - 36)
          return <line key={it.label} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#080808" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="5 5" />
        })}

        {/* orbiting dots */}
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="28s" repeatCount="indefinite" />
          <circle cx="200" cy="35" r="4" fill="#080808" />
          <circle cx="365" cy="200" r="3" fill="#080808" opacity="0.35" />
          <circle cx="200" cy="365" r="3" fill="#080808" opacity="0.35" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360 200 200" to="0 200 200" dur="20s" repeatCount="indefinite" />
          <circle cx="200" cy="90" r="3" fill="#080808" opacity="0.3" />
          <circle cx="310" cy="200" r="4" fill="#080808" opacity="0.5" />
        </g>

        {/* center mark */}
        <image href="/assets/faviconlogo.jpeg" x="152" y="156" width="96" height="96" preserveAspectRatio="xMidYMid meet" />

        {/* nodes */}
        {items.map((it) => {
          const a = (it.angle * Math.PI) / 180
          const x = 200 + Math.cos(a) * r * 4
          const y = 200 + Math.sin(a) * r * 4
          const pillW = it.label.length * 7.2 + 26
          return (
            <g key={it.label} transform={`translate(${x}, ${y})`}>
              <g>
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur={`${4 + (it.angle % 3)}s`} repeatCount="indefinite" />
                <rect x={-pillW / 2} y={-16} width={pillW} height={32} rx="16" fill="#F5F5F0" stroke="#080808" strokeWidth="1.5" />
                <circle cx={-pillW / 2 + 16} cy={0} r="4" fill="#FFD600" stroke="#080808" strokeWidth="1" />
                <text x={-pillW / 2 + 28} y={4} fontFamily="Space Grotesk, Arial" fontSize="10" fontWeight="700" fill="#080808" letterSpacing="1.2">{it.label}</text>
              </g>
            </g>
          )
        })}

        {/* small decorative label */}
        <text x="200" y="388" fontFamily="Manrope, Arial" fontSize="9" fill="#080808" textAnchor="middle" letterSpacing="3" opacity="0.45">CONFIGURABLE • CONNECTED • YOURS</text>
      </svg>
    </div>
  )
}
