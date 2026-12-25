import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function Counter({ to, prefix = '', suffix = '', duration = 1600 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(ease * to))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to, duration])
  return <span ref={ref}>{prefix}{val.toLocaleString('en-IN')}{suffix}</span>
}

export function DashboardMock() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  const bars = [38, 52, 44, 78, 62, 90, 72]
  const invoices = [
    { id: '#1048', name: 'Aarav Sharma', amount: '₹2,400', status: 'Paid' },
    { id: '#1047', name: 'Maya Patel', amount: '₹1,150', status: 'Pending' },
    { id: '#1046', name: 'Rohan & Co.', amount: '₹6,800', status: 'Paid' },
  ]
  const inventory = [
    { name: 'Product A', stock: 128, pct: 80 },
    { name: 'Product B', stock: 54, pct: 45 },
    { name: 'Product C', stock: 12, pct: 12 },
  ]

  return (
    <div ref={ref} className="relative mx-auto max-w-[1280px]">
      {/* desktop frame */}
      <div className="relative rounded-[18px] border border-[#080808]/15 bg-white shadow-[0_30px_100px_rgba(8,8,8,0.12)] overflow-hidden">
        {/* browser top */}
        <div className="flex items-center justify-between gap-4 border-b border-[#080808]/10 bg-[#FBFBF8] px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#080808]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#080808]/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFD600]" />
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#080808]/[0.04] px-4 py-2 font-display text-[10px] tracking-[0.16em] text-[#080808]/45">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22A06A]" />
            <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-5 w-auto object-contain" />
            WORKSPACE
          </div>
          <div className="font-display text-[10px] tracking-[0.14em] text-[#080808]/35">CONCEPT</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] min-h-[620px]">
          {/* sidebar */}
          <div className="hidden lg:flex flex-col border-r border-[#080808]/10 bg-[#080808] text-white p-5">
            <div className="mb-10 px-2">
              <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-9 w-auto object-contain" />
            </div>
            <nav className="space-y-1 flex-1">
              {[
                { name: 'Overview', active: true },
                { name: 'Billing', active: false },
                { name: 'Inventory', active: false },
                { name: 'Customers', active: false },
                { name: 'Analytics', active: false },
                { name: 'Settings', active: false },
              ].map((item) => (
                <div key={item.name} className={`flex items-center gap-3 px-3 py-3 rounded-md font-display text-[13px] ${item.active ? 'bg-[#FFD600] text-[#080808] font-semibold' : 'text-white/55'}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${item.active ? 'bg-[#080808]' : 'bg-white/20'}`} />
                  {item.name}
                </div>
              ))}
            </nav>
            <div className="mt-6 rounded-lg bg-white/5 p-4 border border-white/5">
              <p className="font-display text-[10px] tracking-[0.16em] text-white/40 mb-2">WORKSPACE</p>
              <p className="font-display text-[13px] text-white">My Business</p>
              <p className="text-[11px] text-[#FFD600]/80 mt-1">All systems connected</p>
            </div>
          </div>

          {/* main */}
          <div className="bg-[#F7F7F3] p-4 sm:p-6 lg:p-7">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <p className="font-display text-[11px] tracking-[0.18em] text-[#080808]/45 mb-2">GOOD MORNING</p>
                <h3 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#080808]">Business overview</h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white border border-[#080808]/10 px-4 py-2.5 font-display text-[11px] tracking-[0.06em] text-[#080808]/60">This week</div>
                <div className="bg-[#080808] text-[#FFD600] px-4 py-2.5 font-display text-[11px] font-bold tracking-[0.08em]">+ NEW BILL</div>
              </div>
            </div>

            {/* metrics */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-5">
              {[
                { label: 'REVENUE', value: <Counter to={84200} prefix="₹" />, change: '+18.4%' },
                { label: 'ORDERS', value: <Counter to={128} />, change: '+12%' },
                { label: 'CUSTOMERS', value: <Counter to={342} />, change: '+6%' },
                { label: 'PENDING', value: <Counter to={7} />, change: 'Action needed' },
              ].map((m) => (
                <div key={m.label} className="bg-white border border-[#080808]/8 p-4 sm:p-5">
                  <p className="font-display text-[10px] tracking-[0.16em] text-[#080808]/45 mb-3">{m.label}</p>
                  <p className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#080808]">{m.value}</p>
                  <p className={`mt-2 text-[11px] ${m.change.includes('+') ? 'text-[#1F8F5F]' : 'text-[#B07A00]'}`}>{m.change}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
              {/* chart */}
              <div className="xl:col-span-3 bg-white border border-[#080808]/8 p-5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="font-display text-[11px] tracking-[0.16em] text-[#080808]/45">REVENUE OVERVIEW</p>
                    <p className="font-display text-[20px] font-bold text-[#080808] mt-1">Weekly performance</p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#080808]/50">
                    <span className="h-2 w-2 bg-[#FFD600]" /> This week
                  </div>
                </div>
                <div className="flex items-end gap-3 sm:gap-4 h-[220px] pt-4 border-b border-[#080808]/8">
                  {bars.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={inView ? { height: `${h}%` } : {}}
                        transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className={`w-full rounded-t-[3px] ${i === 5 ? 'bg-[#FFD600]' : 'bg-[#080808]'}`}
                        style={{ minHeight: 4 }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between font-display text-[9px] tracking-[0.12em] text-[#080808]/35">
                  {['MON','TUE','WED','THU','FRI','SAT','SUN'].map(d => <span key={d}>{d}</span>)}
                </div>
              </div>

              {/* inventory */}
              <div className="xl:col-span-2 bg-white border border-[#080808]/8 p-5">
                <p className="font-display text-[11px] tracking-[0.16em] text-[#080808]/45 mb-1">INVENTORY</p>
                <p className="font-display text-[18px] font-bold text-[#080808] mb-6">Stock overview</p>
                <div className="space-y-5">
                  {inventory.map((it) => (
                    <div key={it.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[13px] text-[#080808]">{it.name}</span>
                        <span className="font-display text-[12px] font-semibold text-[#080808]">{it.stock}</span>
                      </div>
                      <div className="h-2 w-full bg-[#080808]/6 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${it.pct}%` } : {}}
                          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${it.pct < 20 ? 'bg-[#D97706]' : 'bg-[#FFD600]'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-lg bg-[#F5F5F0] p-4 border border-[#080808]/5">
                  <p className="font-display text-[10px] tracking-[0.14em] text-[#080808]/45 mb-1">NOTE</p>
                  <p className="text-[12px] leading-[1.7] text-[#555]">Low stock alerts help you act before you run out.</p>
                </div>
              </div>
            </div>

            {/* invoices */}
            <div className="mt-4 bg-white border border-[#080808]/8 p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="font-display text-[11px] tracking-[0.16em] text-[#080808]/45">RECENT INVOICES</p>
                </div>
                <span className="font-display text-[11px] tracking-[0.08em] text-[#080808]/40">View all</span>
              </div>
              <div className="divide-y divide-[#080808]/6">
                {invoices.map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between gap-4 py-3">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="font-display text-[12px] text-[#080808]/35 w-12">{inv.id}</span>
                      <span className="text-[14px] text-[#080808] truncate">{inv.name}</span>
                    </div>
                    <div className="flex items-center gap-5 sm:gap-8">
                      <span className="font-display text-[14px] font-semibold text-[#080808]">{inv.amount}</span>
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${inv.status === 'Paid' ? 'bg-[#EAF7F1] text-[#1F8F5F]' : 'bg-[#FFF7E0] text-[#A06800]'}`}>{inv.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating mobile mock */}
      <motion.div
        initial={{ opacity: 0, y: 40, x: 20 }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute -right-2 lg:right-6 -bottom-10 lg:-bottom-14 w-[220px] lg:w-[260px]"
      >
        <div className="rounded-[34px] border-[6px] border-[#080808] bg-[#080808] shadow-[0_30px_80px_rgba(8,8,8,0.28)] overflow-hidden">
          <div className="bg-[#080808] px-5 pt-3 pb-2 flex justify-center">
            <div className="h-5 w-24 rounded-full bg-[#1a1a1a]" />
          </div>
          <div className="bg-[#F7F7F3] p-4 min-h-[420px]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <img src="/assets/faviconlogo.jpeg" alt="NN BILL" className="h-6 w-auto object-contain mb-1" />
                <p className="font-display text-[16px] font-bold text-[#080808]">Today</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-[#FFD600] flex items-center justify-center font-display text-[11px] font-bold text-[#080808]">N</div>
            </div>
            <div className="bg-[#080808] text-white rounded-2xl p-4 mb-4">
              <p className="font-display text-[9px] tracking-[0.14em] text-white/50 mb-2">REVENUE</p>
              <p className="font-display text-[28px] font-bold">₹8,420</p>
              <p className="text-[10px] text-[#FFD600] mt-2">+18.4% this week</p>
            </div>
            <div className="space-y-2">
              {[
                { n: 'New sale', v: '₹850', c: '#FFD600' },
                { n: 'Invoice paid', v: '₹2,400', c: '#1F8F5F' },
                { n: 'Low stock', v: '3 items', c: '#D97706' },
              ].map((r) => (
                <div key={r.n} className="flex items-center justify-between bg-white rounded-xl p-3 border border-[#080808]/5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: r.c }} />
                    <span className="text-[11px] text-[#080808]">{r.n}</span>
                  </div>
                  <span className="font-display text-[11px] font-semibold text-[#080808]">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-[#FFD600] rounded-xl py-3 text-center font-display text-[11px] font-bold tracking-[0.08em] text-[#080808]">
              + QUICK BILL
            </div>
          </div>
        </div>
      </motion.div>

      {/* caption */}
      <p className="mt-16 md:mt-8 text-[12px] text-[#080808]/45 font-body max-w-[520px]">
        * Demonstration interface with sample data. Features shown represent the product vision and may be in development.
      </p>
    </div>
  )
}
