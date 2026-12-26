import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight, Bell, Plus, ShoppingBag, Users, FileText, BarChart3,
  Home, Receipt, Package, UserCircle2, ChevronRight, TrendingUp, Clock, CheckCircle2, Minus
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { phoneDashboard as d } from '../../data/phoneMock'

type Tab = 'home' | 'invoices' | 'products' | 'customers'
type HomeView = 'main' | 'create' | 'addCustomer' | 'addProduct' | 'reports' | 'tx'

type DemoPhase = 'browse' | 'review' | 'printing' | 'success'

const demoProducts = [
  { name: 'Premium Coffee Beans', price: 540 },
  { name: 'Ceramic Mug Set', price: 899 },
  { name: 'Organic Tea Pack', price: 320 },
  { name: 'Chocolate Cookies', price: 250 },
  { name: 'Filter Paper Pack', price: 180 },
]

function DemoFlow() {
  const [phase, setPhase] = useState<DemoPhase>('browse')
  const [added, setAdded] = useState<number[]>([])
  const [cursor, setCursor] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [billPulse, setBillPulse] = useState(false)

  useEffect(() => {
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) => new Promise<void>((res) => { timers.push(window.setTimeout(() => { if (!cancelled) res() }, ms)) })

    const run = async () => {
      while (!cancelled) {
        setPhase('browse'); setAdded([]); setCursor(0); setScrollY(0); setBillPulse(false)
        await wait(900)
        // add first product
        setCursor(0); await wait(700)
        setAdded([0]); await wait(900)
        // scroll and add second
        setScrollY(-46); setCursor(1); await wait(700)
        setAdded([0, 1]); await wait(900)
        // scroll and add third
        setScrollY(-92); setCursor(2); await wait(700)
        setAdded([0, 1, 2]); await wait(900)
        // review
        setPhase('review'); await wait(1600)
        // press bill
        setBillPulse(true); await wait(450)
        setPhase('printing'); await wait(2200)
        setPhase('success'); await wait(1800)
      }
    }
    run()
    return () => { cancelled = true; timers.forEach(clearTimeout) }
  }, [])

  const total = added.reduce((s, i) => s + demoProducts[i].price, 0)
  const count = added.length

  return (
    <div className="relative h-full flex flex-col bg-[#0B0B0B]">
      <AnimatePresence mode="wait">
        {(phase === 'browse' || phase === 'review') && (
          <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col min-h-0">
            <div className="px-1 pt-1 pb-2 flex items-center justify-between shrink-0">
              <div>
                <p className="font-display text-[15px] font-bold text-white">New Bill</p>
                <p className="text-[9px] text-white/40">Add products to create a bill</p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-[#FFD600]/12 border border-[#FFD600]/25 px-2.5 py-1">
                <ShoppingBag size={11} className="text-[#FFD600]" />
                <span className="text-[10px] font-semibold text-[#FFD600]">{count}</span>
              </div>
            </div>

            {phase === 'browse' ? (
              <div className="flex-1 min-h-0 overflow-hidden relative">
                <motion.div animate={{ y: scrollY }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="space-y-2">
                  {demoProducts.map((p, i) => {
                    const isAdded = added.includes(i)
                    const isCursor = cursor === i && !isAdded
                    return (
                      <div key={p.name} className={`flex items-center justify-between rounded-xl px-3 py-2.5 border transition-colors ${isCursor ? 'bg-[#FFD600]/[0.08] border-[#FFD600]/30' : 'bg-white/[0.04] border-white/[0.06]'}`}>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-9 w-9 rounded-lg bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Package size={15} /></div>
                          <div className="min-w-0">
                            <p className="text-[11px] text-white truncate">{p.name}</p>
                            <p className="text-[9px] text-white/40">₹{p.price}</p>
                          </div>
                        </div>
                        <div className="shrink-0 ml-2">
                          {isAdded ? (
                            <motion.span initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-1 rounded-full bg-[#FFD600] text-[#080808] px-2 py-1 text-[9px] font-bold">
                              <CheckCircle2 size={10} /> ADDED
                            </motion.span>
                          ) : (
                            <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full border ${isCursor ? 'bg-[#FFD600] text-[#080808] border-[#FFD600]' : 'border-white/15 text-white/50'}`}>
                              <Plus size={13} />
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </motion.div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0B0B0B] to-transparent" />
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex-1 min-h-0 flex flex-col">
                <p className="text-[10px] tracking-[0.14em] text-[#FFD600] font-display mb-2">REVIEW BILL</p>
                <div className="space-y-1.5 flex-1 min-h-0">
                  {added.map((i) => (
                    <div key={demoProducts[i].name} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[9px] text-white/35 w-4">1x</span>
                        <span className="text-[11px] text-white truncate">{demoProducts[i].name}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-white ml-2">₹{demoProducts[i].price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 border-t border-white/10 pt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-white/45"><span>Items</span><span>{count}</span></div>
                  <div className="flex items-center justify-between"><span className="font-display text-[12px] text-white/80">Total</span><span className="font-display text-[20px] font-bold text-[#FFD600]">₹{total.toLocaleString('en-IN')}</span></div>
                </div>
              </motion.div>
            )}

            <div className="shrink-0 pt-3">
              <motion.button
                animate={billPulse ? { scale: [1, 0.96, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
                className={`w-full rounded-xl py-3.5 font-display text-[12px] font-bold tracking-[0.14em] flex items-center justify-center gap-2 ${phase === 'review' ? 'bg-[#FFD600] text-[#080808]' : 'bg-[#FFD600]/15 text-[#FFD600]/80 border border-[#FFD600]/20'}`}
              >
                <Receipt size={15} />
                {phase === 'review' ? `BILL  •  ₹${total.toLocaleString('en-IN')}` : `REVIEW BILL (${count})`}
              </motion.button>
            </div>
          </motion.div>
        )}

        {phase === 'printing' && (
          <motion.div key="printing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 bg-[#050505] flex flex-col items-center justify-center px-6 text-center">
            <div className="relative mb-6">
              <motion.div className="absolute -inset-6 rounded-full bg-[#FFD600]/10 blur-2xl" animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.95, 1.05, 0.95] }} transition={{ duration: 1.6, repeat: Infinity }} />
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className="relative">
                <motion.rect x="30" y="18" width="60" height="28" rx="2" fill="#F5F5F0"
                  initial={{ y: 18 }} animate={{ y: [18, 34, 18] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} />
                <motion.g initial={{ y: 18 }} animate={{ y: [18, 34, 18] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
                  <line x1="40" y1="26" x2="74" y2="26" stroke="#111" strokeWidth="2" strokeLinecap="round" />
                  <line x1="40" y1="32" x2="68" y2="32" stroke="#999" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="40" y1="37" x2="62" y2="37" stroke="#999" strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
                <rect x="22" y="46" width="76" height="40" rx="6" fill="#1A1A1A" stroke="#FFD600" strokeWidth="2" />
                <rect x="32" y="54" width="56" height="10" rx="2" fill="#111" />
                <motion.rect x="36" y="57" width="18" height="4" rx="1" fill="#FFD600"
                  animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.9, repeat: Infinity }} />
                <circle cx="78" cy="59" r="2.5" fill="#4ADE80" />
                <rect x="38" y="72" width="18" height="8" rx="2" fill="#2A2A2A" />
                <rect x="64" y="72" width="18" height="8" rx="2" fill="#2A2A2A" />
                <motion.path d="M44 92 L44 100 L76 100 L76 92" stroke="#FFD600" strokeWidth="2" strokeLinecap="round"
                  animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }} />
                <motion.rect x="40" y="96" width="40" height="10" rx="1.5" fill="#F5F5F0"
                  animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} />
              </svg>
            </div>
            <p className="font-display text-[16px] font-bold text-white tracking-[0.01em]">Billing please wait</p>
            <p className="mt-2 text-[11px] text-white/45">Printing your bill...</p>
            <div className="mt-5 flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-[#FFD600]"
                  animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }} />
              ))}
            </div>
          </motion.div>
        )}

        {phase === 'success' && (
          <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 bg-[#0A7A3F] flex flex-col items-center justify-center px-6 text-center">
            <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative mb-6">
              <motion.div className="absolute -inset-5 rounded-full bg-white/10" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: [0.9, 1.15, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 1.2, repeat: Infinity }} />
              <div className="relative h-[96px] w-[96px] rounded-full bg-white flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <motion.path d="M14 27 L22 35 L38 18" stroke="#0A7A3F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }} />
                </svg>
              </div>
            </motion.div>
            <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }} className="font-display text-[22px] font-bold text-white">Billing completed</motion.p>
            <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }} className="mt-2 text-[12px] text-white/80">Invoice saved successfully</motion.p>
            <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45 }} className="mt-6 rounded-full bg-white/15 px-4 py-2 text-[10px] font-display tracking-[0.12em] text-white">
              TOTAL  ₹{total.toLocaleString('en-IN')}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function PhoneAppPreview({ compact = false, autoDemo = false }: { compact?: boolean; autoDemo?: boolean }) {
  const [tab, setTab] = useState<Tab>('home')
  const [homeView, setHomeView] = useState<HomeView>('main')
  const [toast, setToast] = useState<string | null>(null)
  const [invoiceFilter, setInvoiceFilter] = useState<'All' | 'Paid' | 'Pending' | 'Sent'>('All')
  const [form, setForm] = useState({ name: '', amount: '' })
  const [customerForm, setCustomerForm] = useState({ name: '', phone: '' })
  const [productForm, setProductForm] = useState({ name: '', price: '' })
  const [localInvoices, setLocalInvoices] = useState(d.invoices)
  const [localCustomers, setLocalCustomers] = useState(d.customers)
  const [localProducts, setLocalProducts] = useState(d.products)

  const notify = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(null), 1800) }

  const maxRev = Math.max(...d.revenue)
  const filteredInvoices = useMemo(
    () => invoiceFilter === 'All' ? localInvoices : localInvoices.filter(i => i.status === invoiceFilter),
    [invoiceFilter, localInvoices]
  )

  const goTab = (t: Tab) => { setTab(t); if (t === 'home') setHomeView('main') }

  const submitInvoice = () => {
    if (!form.name.trim() || !form.amount.trim()) { notify('Enter client and amount'); return }
    const inv = { id: `INV-${2042 + localInvoices.length - 3}`, client: form.name.trim(), amount: form.amount.startsWith('₹') ? form.amount : `₹${form.amount}`, due: 'Due in 7d', status: 'Sent' as const }
    setLocalInvoices([inv, ...localInvoices])
    setForm({ name: '', amount: '' }); setHomeView('main'); notify('Invoice created')
  }
  const submitCustomer = () => {
    if (!customerForm.name.trim()) { notify('Enter a name'); return }
    setLocalCustomers([{ name: customerForm.name.trim(), note: customerForm.phone || 'New customer', tag: 'New' }, ...localCustomers])
    setCustomerForm({ name: '', phone: '' }); setHomeView('main'); notify('Customer added')
  }
  const submitProduct = () => {
    if (!productForm.name.trim()) { notify('Enter a product name'); return }
    setLocalProducts([{ name: productForm.name.trim(), stock: 0, price: productForm.price ? (productForm.price.startsWith('₹') ? productForm.price : `₹${productForm.price}`) : '₹0' }, ...localProducts])
    setProductForm({ name: '', price: '' }); setHomeView('main'); notify('Product added')
  }

  return (
    <div className={`relative mx-auto ${compact ? 'w-[272px] sm:w-[292px]' : 'w-[292px] sm:w-[320px] md:w-[340px]'}`}>
      {/* phone frame */}
      <div className={`relative bg-[#1a1a1a] shadow-[0_30px_90px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08),0_0_0_6px_#0d0d0d,0_0_60px_rgba(255,214,0,0.08)] ${compact ? 'rounded-[38px] p-[8px]' : 'rounded-[44px] p-[10px]'}`}>
        <div className={`absolute left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#0a0a0a] ${compact ? 'top-[15px] h-[24px] w-[96px]' : 'top-[18px] h-[28px] w-[112px]'}`} />
        <div className="absolute right-[-3px] top-[120px] h-[70px] w-[3px] rounded-r bg-[#2a2a2a]" />
        <div className="absolute left-[-3px] top-[100px] h-[34px] w-[3px] rounded-l bg-[#2a2a2a]" />
        <div className="absolute left-[-3px] top-[145px] h-[50px] w-[3px] rounded-l bg-[#2a2a2a]" />

        <div className={`relative overflow-hidden bg-[#0B0B0B] text-white flex flex-col ${compact ? 'rounded-[30px] h-[540px]' : 'rounded-[34px] h-[620px] sm:h-[660px]'}`}>
          {/* status bar */}
          <div className="flex items-center justify-between px-7 pt-3 pb-1 text-[10px] font-medium text-white/80 shrink-0">
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor" className="opacity-80"><rect x="0" y="4" width="2" height="6" rx=".5"/><rect x="4" y="2" width="2" height="8" rx=".5"/><rect x="8" y="0" width="2" height="10" rx=".5"/><rect x="12" y="0" width="2" height="10" rx=".5" opacity=".3"/></svg>
              <svg width="14" height="10" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-80"><path d="M2 5a14 14 0 0 1 20 0M5.5 8.5a9 9 0 0 1 13 0M9 12a4 4 0 0 1 6 0"/><circle cx="12" cy="15" r="1" fill="currentColor"/></svg>
              <span className="flex items-center gap-[2px]"><span className="w-[18px] h-[9px] border border-white/70 rounded-[2px] relative"><span className="absolute inset-[1px] right-[3px] bg-[#FFD600] rounded-[1px]"/></span><span className="w-[1px] h-[4px] bg-white/70 rounded-r"/></span>
            </span>
          </div>

          {/* app header */}
          <div className="px-5 pt-2 pb-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center font-display text-[11px] font-bold">N</div>
              <div>
                <p className="font-display text-[9px] tracking-[0.18em] text-[#FFD600] font-semibold">NN BILL</p>
                <p className="text-[12px] text-white/90 leading-tight">Good morning, Arjun</p>
              </div>
            </div>
            <button onClick={() => notify('3 new notifications')} className="relative h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-white/70 hover:text-[#FFD600] transition-colors">
              <Bell size={15} />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
            </button>
          </div>

          {/* content */}
          {autoDemo ? (
            <div className="flex-1 min-h-0 px-4 pb-3 overflow-hidden">
              <DemoFlow />
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {tab === 'home' && homeView === 'main' && <HomeMain d={d} maxRev={maxRev} onAction={(v) => setHomeView(v)} onTx={() => setHomeView('tx')} />}
                {tab === 'home' && homeView === 'create' && <MiniForm title="Create invoice" fields={[{label:'Client name', value:form.name, onChange:(v:string)=>setForm({...form,name:v}), placeholder:'Client name'}, {label:'Amount (?)', value:form.amount, onChange:(v:string)=>setForm({...form,amount:v}), placeholder:'2500'}]} onBack={()=>setHomeView('main')} onSubmit={submitInvoice} submit="Create invoice" />}
                {tab === 'home' && homeView === 'addCustomer' && <MiniForm title="Add customer" fields={[{label:'Full name', value:customerForm.name, onChange:(v:string)=>setCustomerForm({...customerForm,name:v}), placeholder:'Customer name'}, {label:'Phone (optional)', value:customerForm.phone, onChange:(v:string)=>setCustomerForm({...customerForm,phone:v}), placeholder:'+91 98765 43210'}]} onBack={()=>setHomeView('main')} onSubmit={submitCustomer} submit="Add customer" />}
                {tab === 'home' && homeView === 'addProduct' && <MiniForm title="Add product" fields={[{label:'Product name', value:productForm.name, onChange:(v:string)=>setProductForm({...productForm,name:v}), placeholder:'Product name'}, {label:'Price (?)', value:productForm.price, onChange:(v:string)=>setProductForm({...productForm,price:v}), placeholder:'499'}]} onBack={()=>setHomeView('main')} onSubmit={submitProduct} submit="Add product" />}
                {tab === 'home' && homeView === 'reports' && <ReportsView d={d} maxRev={maxRev} onBack={()=>setHomeView('main')} />}
                {tab === 'home' && homeView === 'tx' && <TxView items={d.transactions} onBack={()=>setHomeView('main')} />}
                {tab === 'invoices' && <InvoicesView items={filteredInvoices} filter={invoiceFilter} setFilter={setInvoiceFilter} onNew={() => { goTab('home'); setHomeView('create') }} />}
                {tab === 'products' && <ProductsView items={localProducts} onNew={() => { goTab('home'); setHomeView('addProduct') }} />}
                {tab === 'customers' && <CustomersView items={localCustomers} onNew={() => { goTab('home'); setHomeView('addCustomer') }} />}
              </div>

              {/* bottom nav */}
              <div className="shrink-0 border-t border-white/10 bg-[#0E0E0E] px-2 pt-2 pb-5">
                <div className="grid grid-cols-4 gap-1">
                  {([
                    { id: 'home' as Tab, icon: Home, label: 'Home' },
                    { id: 'invoices' as Tab, icon: Receipt, label: 'Invoices' },
                    { id: 'products' as Tab, icon: Package, label: 'Products' },
                    { id: 'customers' as Tab, icon: UserCircle2, label: 'Customers' },
                  ]).map((it) => {
                    const active = tab === it.id
                    const Icon = it.icon
                    return (
                      <button key={it.id} onClick={() => goTab(it.id)} className={`flex flex-col items-center gap-1 py-1.5 rounded-lg transition-colors ${active ? 'text-[#FFD600]' : 'text-white/35 hover:text-white/70'}`}>
                        <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
                        <span className="text-[9px] font-medium tracking-[0.02em]">{it.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </>
          )}

          {/* toast */}
          {toast && (
            <div className="absolute left-4 right-4 bottom-24 z-40 rounded-lg bg-[#FFD600] text-[#080808] px-3 py-2 text-[11px] font-semibold text-center shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>

    </div>
  )
}

function StatCard({ label, value, note, accent }: { label: string; value: string; note: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-3 ${accent ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.05] text-white'}`}>
      <p className={`text-[9px] tracking-[0.04em] ${accent ? 'text-[#080808]/70' : 'text-white/45'}`}>{label}</p>
      <p className="mt-1 font-display text-[18px] font-bold tracking-[-0.02em] leading-none">{value}</p>
      <p className={`mt-1.5 text-[9px] ${accent ? 'text-[#080808]/70' : 'text-[#FFD600]'}`}>{note}</p>
    </div>
  )
}

function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between mb-2.5">
      <p className="font-display text-[11px] font-semibold text-white/90">{title}</p>
      {action && <button onClick={onAction} className="text-[9px] text-[#FFD600] flex items-center gap-0.5">{action}<ChevronRight size={10}/></button>}
    </div>
  )
}

function HomeMain({ d, maxRev, onAction, onTx }: { d: typeof import('../../data/phoneMock').phoneDashboard; maxRev: number; onAction: (v: 'create'|'addCustomer'|'addProduct'|'reports') => void; onTx: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5">
        <StatCard label="Total sales" value={d.totalSales} note={d.salesDelta} accent />
        <StatCard label="Total orders" value={d.orders} note={d.ordersDelta} />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white/[0.05] p-3">
          <p className="text-[9px] text-white/45">Pending payments</p>
          <p className="mt-1 font-display text-[18px] font-bold text-white">{d.pending}</p>
          <p className="mt-1.5 text-[9px] text-white/40">{d.pendingNote}</p>
        </div>
        <div className="rounded-xl bg-white/[0.05] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[9px] text-white/45">Revenue</p>
            <span className="text-[9px] text-[#FFD600] flex items-center gap-0.5"><TrendingUp size={9}/>+24%</span>
          </div>
          <div className="mt-2 flex items-end gap-[3px] h-[44px]">
            {d.revenue.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-[2px]" style={{ height: `${Math.max(8, (v / maxRev) * 36)}px`, background: i === d.revenue.length - 1 ? '#FFD600' : 'rgba(255,255,255,0.16)' }} />
              </div>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[6px] text-white/25"><span>Mon</span><span>Sun</span></div>
        </div>
      </div>

      <div>
        <SectionTitle title="Recent transactions" action="See all" onAction={onTx} />
        <div className="space-y-1.5">
          {d.transactions.slice(0, 2).map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${t.status === 'Paid' ? 'bg-[#FFD600]/15 text-[#FFD600]' : 'bg-white/10 text-white/50'}`}>
                  {t.status === 'Paid' ? <CheckCircle2 size={13}/> : <Clock size={13}/>}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white truncate">{t.name}</p>
                  <p className="text-[8px] text-white/35">{t.time}</p>
                </div>
              </div>
              <div className="text-right shrink-0 ml-2">
                <p className="text-[11px] font-semibold text-white">{t.amount}</p>
                <p className={`text-[8px] ${t.status === 'Paid' ? 'text-[#FFD600]' : 'text-white/40'}`}>{t.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle title="Recent invoices" action="Open" onAction={() => onAction('create')} />
        <div className="space-y-1.5">
          {d.invoices.slice(0, 2).map((inv) => (
            <div key={inv.id} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] text-white truncate">{inv.client}</p>
                <p className="text-[8px] text-white/35">{inv.id} · {inv.due}</p>
              </div>
              <div className="text-right ml-2">
                <p className="text-[11px] font-semibold text-white">{inv.amount}</p>
                <p className={`text-[8px] ${inv.status === 'Paid' ? 'text-[#FFD600]' : 'text-white/40'}`}>{inv.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle title="Quick actions" />
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Invoice', icon: FileText, v: 'create' as const },
            { label: 'Customer', icon: Users, v: 'addCustomer' as const },
            { label: 'Product', icon: ShoppingBag, v: 'addProduct' as const },
            { label: 'Reports', icon: BarChart3, v: 'reports' as const },
          ].map((a) => {
            const Icon = a.icon
            return (
              <button key={a.label} onClick={() => onAction(a.v)} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/[0.04] py-3 hover:bg-white/[0.08] transition-colors">
                <span className="h-8 w-8 rounded-lg bg-[#FFD600]/12 text-[#FFD600] flex items-center justify-center"><Icon size={15}/></span>
                <span className="text-[8px] text-white/65">{a.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function MiniForm({ title, fields, onBack, onSubmit, submit }: { title: string; fields: {label:string;value:string;onChange:(v:string)=>void;placeholder:string}[]; onBack:()=>void; onSubmit:()=>void; submit:string }) {
  return (
    <div className="pt-1">
      <button onClick={onBack} className="text-[10px] text-[#FFD600] mb-3 flex items-center gap-1">← Back</button>
      <p className="font-display text-[16px] font-bold text-white mb-4">{title}</p>
      <div className="space-y-3">
        {fields.map((f) => (
          <label key={f.label} className="block">
            <span className="block text-[9px] tracking-[0.08em] text-white/45 mb-1.5">{f.label.toUpperCase()}</span>
            <input value={f.value} onChange={(e)=>f.onChange(e.target.value)} placeholder={f.placeholder}
              className="w-full rounded-lg bg-white/[0.06] border border-white/10 px-3 py-2.5 text-[12px] text-white placeholder:text-white/20 focus:outline-none focus:border-[#FFD600]/60" />
          </label>
        ))}
      </div>
      <button onClick={onSubmit} className="mt-5 w-full rounded-lg bg-[#FFD600] text-[#080808] py-3 font-display text-[11px] font-bold tracking-[0.1em]">{submit.toUpperCase()}</button>
    </div>
  )
}

function ReportsView({ d, maxRev, onBack }: { d: typeof import('../../data/phoneMock').phoneDashboard; maxRev:number; onBack:()=>void }) {
  return (
    <div className="pt-1">
      <button onClick={onBack} className="text-[10px] text-[#FFD600] mb-3 flex items-center gap-1">← Back</button>
      <p className="font-display text-[16px] font-bold text-white mb-1">Business reports</p>
      <p className="text-[10px] text-white/40 mb-4">This week overview</p>
      <div className="rounded-xl bg-white/[0.05] p-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-white/50">Revenue</span>
          <span className="text-[10px] text-[#FFD600] font-semibold">+24%</span>
        </div>
        <div className="flex items-end gap-2 h-[120px]">
          {d.revenue.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full rounded-t-[3px]" style={{ height: `${Math.max(10, (v / maxRev) * 100)}px`, background: i === d.revenue.length - 1 ? '#FFD600' : 'rgba(255,255,255,0.16)' }} />
              <span className="text-[7px] text-white/30">{d.revenueLabels[i].slice(0,1)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white/[0.05] p-3"><p className="text-[9px] text-white/45">Total sales</p><p className="mt-1 font-display text-[18px] font-bold text-[#FFD600]">{d.totalSales}</p></div>
        <div className="rounded-xl bg-white/[0.05] p-3"><p className="text-[9px] text-white/45">Orders</p><p className="mt-1 font-display text-[18px] font-bold text-white">{d.orders}</p></div>
        <div className="rounded-xl bg-white/[0.05] p-3"><p className="text-[9px] text-white/45">Pending</p><p className="mt-1 font-display text-[18px] font-bold text-white">{d.pending}</p></div>
        <div className="rounded-xl bg-white/[0.05] p-3"><p className="text-[9px] text-white/45">Growth</p><p className="mt-1 font-display text-[18px] font-bold text-[#FFD600]">+18.4%</p></div>
      </div>
    </div>
  )
}

function TxView({ items, onBack }: { items: typeof import('../../data/phoneMock').phoneDashboard.transactions; onBack:()=>void }) {
  return (
    <div className="pt-1">
      <button onClick={onBack} className="text-[10px] text-[#FFD600] mb-3 flex items-center gap-1">← Back</button>
      <p className="font-display text-[16px] font-bold text-white mb-4">Transactions</p>
      <div className="space-y-1.5">
        {items.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2.5">
            <div className="min-w-0">
              <p className="text-[11px] text-white truncate">{t.name}</p>
              <p className="text-[8px] text-white/35">{t.id} · {t.time}</p>
            </div>
            <div className="text-right ml-2">
              <p className="text-[11px] font-semibold text-white">{t.amount}</p>
              <p className={`text-[8px] ${t.status === 'Paid' ? 'text-[#FFD600]' : 'text-white/40'}`}>{t.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function InvoicesView({ items, filter, setFilter, onNew }: { items: {id:string;client:string;amount:string;due:string;status:string}[]; filter: 'All'|'Paid'|'Pending'|'Sent'; setFilter:(v:any)=>void; onNew:()=>void }) {
  const filters: ('All'|'Paid'|'Pending'|'Sent')[] = ['All','Paid','Pending','Sent']
  return (
    <div className="pt-1">
      <div className="flex items-center justify-between mb-3">
        <p className="font-display text-[16px] font-bold text-white">Invoices</p>
        <button onClick={onNew} className="h-7 w-7 rounded-lg bg-[#FFD600] text-[#080808] flex items-center justify-center"><Plus size={14}/></button>
      </div>
      <div className="flex gap-1.5 mb-3">
        {filters.map((f) => (
          <button key={f} onClick={()=>setFilter(f)} className={`px-2.5 py-1 rounded-full text-[9px] font-medium transition-colors ${filter===f ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.06] text-white/50'}`}>{f}</button>
        ))}
      </div>
      <div className="space-y-1.5">
        {items.map((inv) => (
          <div key={inv.id} className="rounded-lg bg-white/[0.04] px-3 py-2.5 flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-[11px] text-white truncate">{inv.client}</p>
              <p className="text-[8px] text-white/35">{inv.id} · {inv.due}</p>
            </div>
            <div className="text-right ml-2">
              <p className="text-[11px] font-semibold text-white">{inv.amount}</p>
              <span className={`inline-block mt-0.5 text-[7px] px-1.5 py-0.5 rounded-full ${inv.status==='Paid' ? 'bg-[#FFD600]/15 text-[#FFD600]' : inv.status==='Pending' ? 'bg-white/10 text-white/60' : 'bg-white/10 text-white/50'}`}>{inv.status}</span>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-[11px] text-white/35 py-6 text-center">No invoices in this filter.</p>}
      </div>
    </div>
  )
}

function ProductsView({ items, onNew }: { items: {name:string;stock:number;price:string}[]; onNew:()=>void }) {
  return (
    <div className="pt-1">
      <div className="flex items-center justify-between mb-3">
        <p className="font-display text-[16px] font-bold text-white">Products</p>
        <button onClick={onNew} className="h-7 w-7 rounded-lg bg-[#FFD600] text-[#080808] flex items-center justify-center"><Plus size={14}/></button>
      </div>
      <div className="space-y-1.5">
        {items.map((p) => (
          <div key={p.name} className="rounded-lg bg-white/[0.04] px-3 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Package size={14}/></div>
              <div className="min-w-0">
                <p className="text-[11px] text-white truncate">{p.name}</p>
                <p className="text-[8px] text-white/35">{p.stock} in stock</p>
              </div>
            </div>
            <p className="text-[11px] font-semibold text-white ml-2">{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CustomersView({ items, onNew }: { items: {name:string;note:string;tag:string}[]; onNew:()=>void }) {
  return (
    <div className="pt-1">
      <div className="flex items-center justify-between mb-3">
        <p className="font-display text-[16px] font-bold text-white">Customers</p>
        <button onClick={onNew} className="h-7 w-7 rounded-lg bg-[#FFD600] text-[#080808] flex items-center justify-center"><Plus size={14}/></button>
      </div>
      <div className="space-y-1.5">
        {items.map((c) => (
          <div key={c.name + c.note} className="rounded-lg bg-white/[0.04] px-3 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-full bg-white/10 text-white/70 flex items-center justify-center text-[10px] font-semibold shrink-0">{c.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
              <div className="min-w-0">
                <p className="text-[11px] text-white truncate">{c.name}</p>
                <p className="text-[8px] text-white/35 truncate">{c.note}</p>
              </div>
            </div>
            <span className={`text-[7px] px-1.5 py-0.5 rounded-full ml-2 ${c.tag==='VIP' ? 'bg-[#FFD600]/15 text-[#FFD600]' : 'bg-white/10 text-white/50'}`}>{c.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
