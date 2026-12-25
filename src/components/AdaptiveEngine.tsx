import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { industries, type IndustryKey } from '../data/site'

type PanelData = {
  title: string
  subtitle: string
  metrics: { label: string; value: string }[]
  rows: { name: string; meta: string; value: string; status: string }[]
  bars: number[]
  note: string
}

const panels: Record<IndustryKey, PanelData> = {
  restaurant: {
    title: 'Restaurant workspace',
    subtitle: 'Orders, tables and billing — in one flow.',
    metrics: [
      { label: "TODAY'S ORDERS", value: '48' },
      { label: 'TABLES ACTIVE', value: '12' },
      { label: 'REVENUE', value: '₹18,400' },
    ],
    rows: [
      { name: 'Table 4', meta: '3 items • Dine-in', value: '₹860', status: 'Preparing' },
      { name: 'Table 7', meta: '2 items • Dine-in', value: '₹540', status: 'Served' },
      { name: 'Takeaway #21', meta: '5 items • Pickup', value: '₹1,240', status: 'Ready' },
      { name: 'Table 2', meta: '4 items • Dine-in', value: '₹1,120', status: 'Billed' },
    ],
    bars: [35, 55, 40, 80, 65, 95, 70],
    note: 'A restaurant view — illustrative concept.',
  },
  retail: {
    title: 'Retail workspace',
    subtitle: 'Products, stock and sales — clearly connected.',
    metrics: [
      { label: "TODAY'S SALES", value: '₹24,800' },
      { label: 'ITEMS SOLD', value: '86' },
      { label: 'LOW STOCK', value: '5' },
    ],
    rows: [
      { name: 'Cotton Tee', meta: 'SKU-204 • In stock', value: '₹799', status: '128 left' },
      { name: 'Denim Jacket', meta: 'SKU-118 • Low stock', value: '₹2,499', status: '6 left' },
      { name: 'Canvas Bag', meta: 'SKU-330 • In stock', value: '₹1,199', status: '54 left' },
      { name: 'Sneakers', meta: 'SKU-089 • In stock', value: '₹3,200', status: '32 left' },
    ],
    bars: [50, 70, 60, 90, 75, 85, 100],
    note: 'A retail view — illustrative concept.',
  },
  grocery: {
    title: 'Grocery workspace',
    subtitle: 'Fast billing, quantities and everyday stock.',
    metrics: [
      { label: 'BILLS TODAY', value: '132' },
      { label: 'ITEMS MOVED', value: '540' },
      { label: 'REVENUE', value: '₹32,150' },
    ],
    rows: [
      { name: 'Basmati Rice', meta: '5 kg • Staple', value: '₹620', status: 'In stock' },
      { name: 'Milk', meta: '1 L • Dairy', value: '₹58', status: 'Fast moving' },
      { name: 'Cooking Oil', meta: '1 L • Essentials', value: '₹180', status: 'In stock' },
      { name: 'Fresh Tomatoes', meta: '1 kg • Produce', value: '₹40', status: 'Low' },
    ],
    bars: [70, 90, 85, 95, 110, 100, 120],
    note: 'A grocery view — illustrative concept.',
  },
  salon: {
    title: 'Salon workspace',
    subtitle: 'Appointments, services and loyal clients.',
    metrics: [
      { label: "TODAY'S BOOKINGS", value: '14' },
      { label: 'IN SERVICE', value: '3' },
      { label: 'REVENUE', value: '₹9,600' },
    ],
    rows: [
      { name: 'Neha K.', meta: 'Haircut & styling', value: '₹800', status: '11:00 AM' },
      { name: 'Riya M.', meta: 'Facial treatment', value: '₹1,500', status: '12:30 PM' },
      { name: 'Arjun P.', meta: 'Beard trim', value: '₹300', status: 'Done' },
      { name: 'Sara L.', meta: 'Colour & care', value: '₹2,400', status: '2:00 PM' },
    ],
    bars: [20, 45, 60, 50, 80, 70, 55],
    note: 'A salon view — illustrative concept.',
  },
  services: {
    title: 'Services workspace',
    subtitle: 'Clients, invoices and work in progress.',
    metrics: [
      { label: 'ACTIVE CLIENTS', value: '18' },
      { label: 'INVOICES DUE', value: '6' },
      { label: 'COLLECTED', value: '₹54,000' },
    ],
    rows: [
      { name: 'Acme Co.', meta: 'Website maintenance', value: '₹12,000', status: 'Sent' },
      { name: 'Studio 9', meta: 'Design retainer', value: '₹18,000', status: 'Paid' },
      { name: 'GreenLeaf', meta: 'Consulting', value: '₹8,500', status: 'Overdue' },
      { name: 'Nova Labs', meta: 'Support plan', value: '₹6,000', status: 'Draft' },
    ],
    bars: [45, 40, 75, 60, 90, 85, 95],
    note: 'A services view — illustrative concept.',
  },
}

export function AdaptiveEngine() {
  const [active, setActive] = useState<IndustryKey>('restaurant')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const panel = panels[active]

  return (
    <section className="bg-[#080808] text-white py-24 sm:py-32 lg:py-40 overflow-hidden" id="engine">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.p ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#A3A3A3] mb-8">
              The NN Bill engine
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(44px,8vw,128px)]">
              ONE ENGINE.
              <br />
              <span className="text-[#FFD600]">INFINITE POSSIBILITIES.</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-4">
            <p className="text-[17px] leading-[1.9] text-[#A3A3A3] max-w-[420px]">
              One configurable platform. <span className="text-white">Different business experiences.</span> See how the same engine adapts to the way you work.
            </p>
          </motion.div>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.25 }} className="lg:col-span-4">
            <p className="font-display text-[11px] tracking-[0.22em] text-[#A3A3A3] mb-5">CHOOSE A BUSINESS TYPE</p>
            <div className="flex flex-col">
              {industries.map((ind, i) => {
                const isActive = active === ind.key
                return (
                  <button
                    key={ind.key}
                    onClick={() => setActive(ind.key)}
                    className={`group relative flex items-center justify-between gap-4 border-b border-white/10 py-5 text-left transition-colors duration-300 ${isActive ? 'text-[#FFD600]' : 'text-white/70 hover:text-white'}`}
                    aria-pressed={isActive}
                  >
                    <span className="flex items-center gap-5">
                      <span className={`font-display text-[11px] tracking-[0.15em] ${isActive ? 'text-[#FFD600]' : 'text-white/30'}`}>0{i + 1}</span>
                      <span className="font-display text-[clamp(22px,3vw,34px)] font-bold tracking-[-0.02em]">{ind.label}</span>
                    </span>
                    <span className={`hidden sm:block font-body text-[12px] tracking-[0.02em] transition-colors ${isActive ? 'text-[#FFD600]/70' : 'text-white/30 group-hover:text-white/50'}`}>{ind.short}</span>
                    {isActive && <motion.span layoutId="engineIndicator" className="absolute left-0 bottom-[-1px] h-[2px] w-full bg-[#FFD600]" />}
                  </button>
                )
              })}
            </div>
            <p className="mt-8 text-[12px] leading-[1.8] text-[#A3A3A3]/80 max-w-[340px]">
              <span className="text-[#FFD600]">*</span> Illustrative product concepts showing how NN Bill could adapt. Not all features are available yet.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }} className="lg:col-span-8">
            <div className="relative border border-white/10 bg-[#111111] p-4 sm:p-6 lg:p-8 min-h-[520px]">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-7 w-auto object-contain" />
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3]">WORKSPACE PREVIEW</span>
                </div>
                <span className="font-display text-[10px] tracking-[0.14em] text-[#FFD600]/80 border border-[#FFD600]/30 px-3 py-1.5">CONCEPT PREVIEW</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                    <div>
                      <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-white">{panel.title}</h3>
                      <p className="mt-2 text-[14px] text-[#A3A3A3]">{panel.subtitle}</p>
                    </div>
                    <div className="font-display text-[10px] tracking-[0.18em] text-white/30 uppercase">Powered by one engine</div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {panel.metrics.map((m) => (
                      <div key={m.label} className="bg-[#191919] border border-white/5 p-4">
                        <p className="font-display text-[10px] tracking-[0.16em] text-[#A3A3A3] mb-3">{m.label}</p>
                        <p className="font-display text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] text-white">{m.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
                    <div className="xl:col-span-3 bg-[#191919] border border-white/5 p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-4">
                        <p className="font-display text-[11px] tracking-[0.16em] text-[#A3A3A3]">ACTIVITY</p>
                        <p className="font-display text-[11px] tracking-[0.1em] text-[#FFD600]">LIVE VIEW</p>
                      </div>
                      <div className="space-y-3">
                        {panel.rows.map((r) => (
                          <div key={r.name} className="flex items-center justify-between gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="h-8 w-8 rounded-full bg-[#FFD600]/10 border border-[#FFD600]/20 flex items-center justify-center text-[#FFD600] font-display text-[11px] font-bold shrink-0">
                                {r.name.charAt(0)}
                              </span>
                              <div className="min-w-0">
                                <p className="font-display text-[13px] font-medium text-white truncate">{r.name}</p>
                                <p className="text-[11px] text-[#A3A3A3] truncate">{r.meta}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-display text-[13px] font-semibold text-white">{r.value}</p>
                              <p className="text-[10px] tracking-[0.04em] text-[#FFD600]/80">{r.status}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="xl:col-span-2 bg-[#191919] border border-white/5 p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <p className="font-display text-[11px] tracking-[0.16em] text-[#A3A3A3] mb-4">WEEKLY SNAPSHOT</p>
                        <div className="flex items-end gap-2 h-[160px]">
                          {panel.bars.map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                              className={`flex-1 rounded-t-sm ${i === panel.bars.length - 2 ? 'bg-[#FFD600]' : 'bg-white/12'}`}
                            />
                          ))}
                        </div>
                        <div className="mt-3 flex justify-between font-display text-[9px] tracking-[0.1em] text-white/25">
                          <span>MON</span><span>SUN</span>
                        </div>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/5">
                        <p className="text-[11px] leading-[1.7] text-[#A3A3A3]">
                          <span className="text-[#FFD600]">●</span> Same NN Bill core. Different workflow.
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] tracking-[0.04em] text-[#A3A3A3]/60">{panel.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
