import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle, Bell, CalendarDays, Check, ChevronRight, CreditCard, Globe, IndianRupee, LayoutDashboard,
  Minus, Package, Pencil, Plus, Printer, Receipt, Search, Settings, ShoppingBag, Sparkles, Store,
  TrendingUp, Users, Wallet, X,
} from 'lucide-react'
import { Logo } from '../components/Logo'
import { goTo } from '../data/routes'
import { getSelectedLanguage } from './LanguageSelectPage'
import { appCopyForLanguage, type DashboardCopy } from '../data/i18nApp'
import { optionsForLanguage } from '../data/i18nOptions'
import {
  formatMoney, getBusinessProfile, getWorkspaceData, nextBillId,
  saveBusinessProfile, saveWorkspaceData,
  type BusinessProfile, type DemoBill, type DemoProduct, type WorkspaceData,
} from '../data/appStore'
import {
  averageOrderValue, buildActivity, buildChart, buildForecasts, buildInsights, businessLabel, businessNouns,
  estimateProfit, inRange, percentDelta, previousRangeTotal, productPerformance, rangeLabel, sumSales, type RangeKey,
} from '../data/dashboardInsights'

type Tab = 'overview' | 'billing' | 'inventory' | 'customers' | 'settings'

const fallbackProfile: BusinessProfile = {
  businessName: 'My Business', ownerName: 'there', phone: '', email: '', address: '', city: '', gstin: '',
  biz: 'other', logoDataUrl: '', createdAt: '',
}

const ease = [0.22, 1, 0.36, 1] as const
const panel = 'rounded-2xl bg-[#141414] border border-white/[0.08]'
const panelSoft = 'rounded-2xl bg-[#111111] border border-white/[0.07]'
const inputCls = 'w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFD600]/60 transition-colors'

function money(n: number) { return formatMoney(n) }

export function DashboardPage() {
  const c: DashboardCopy = useMemo(() => appCopyForLanguage(getSelectedLanguage()).dashboard, [])
  const o = useMemo(() => optionsForLanguage(getSelectedLanguage()), [])
  const lang = useMemo(() => getSelectedLanguage(), [])

  const [profile, setProfile] = useState<BusinessProfile>(() => getBusinessProfile() || fallbackProfile)
  const [data, setData] = useState<WorkspaceData>(() => getWorkspaceData())
  const [tab, setTab] = useState<Tab>('overview')
  const [range, setRange] = useState<RangeKey>('7d')
  const [search, setSearch] = useState('')
  const [billFilter, setBillFilter] = useState<'all' | 'paid' | 'pending'>('all')
  const [showBillModal, setShowBillModal] = useState(false)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [showAddCustomer, setShowAddCustomer] = useState(false)
  const [editingProfile, setEditingProfile] = useState(false)
  const [toast, setToast] = useState('')

  const bizType = businessLabel(profile.biz)
  const nouns = useMemo(() => businessNouns(profile.biz), [profile.biz])
  const initial = profile.businessName.trim().charAt(0).toUpperCase() || 'N'

  const updateData = (next: WorkspaceData) => { setData(next); saveWorkspaceData(next) }
  const flash = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600) }

  const now = new Date()
  const rangeBills = useMemo(() => data.bills.filter((b) => inRange(b, range, now)), [data.bills, range])
  const todayBills = useMemo(() => data.bills.filter((b) => inRange(b, 'today', now)), [data.bills])
  const todaySales = useMemo(() => sumSales(todayBills), [todayBills])
  const yesterdaySales = useMemo(() => previousRangeTotal(data.bills, 'today', now), [data.bills])
  const periodSales = useMemo(() => sumSales(rangeBills), [rangeBills])
  const prevPeriodSales = useMemo(() => previousRangeTotal(data.bills, range, now), [data.bills, range])
  const salesDelta = percentDelta(periodSales, prevPeriodSales)
  const todayDelta = percentDelta(todaySales, yesterdaySales)
  const totalOrders = rangeBills.length
  const prevOrders = (() => {
    if (range === 'today') {
      const y = new Date(now); y.setDate(y.getDate() - 1)
      return data.bills.filter((b) => { const d = new Date(b.createdAt || ''); return d.toDateString() === y.toDateString() }).length
    }
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 365
    const curFrom = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)); curFrom.setHours(0,0,0,0)
    const prevFrom = new Date(curFrom); prevFrom.setDate(prevFrom.getDate() - days)
    const prevTo = new Date(curFrom.getTime() - 1)
    return data.bills.filter((b) => { const d = new Date(b.createdAt || ''); return d >= prevFrom && d <= prevTo }).length
  })()
  const ordersDelta = percentDelta(totalOrders, prevOrders)
  const aov = averageOrderValue(rangeBills)
  const prevAov = (() => {
    if (range === 'today') {
      const y = new Date(now); y.setDate(y.getDate() - 1)
      const yBills = data.bills.filter((b) => { const d = new Date(b.createdAt || ''); return d.toDateString() === y.toDateString() })
      return averageOrderValue(yBills)
    }
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 365
    const curFrom = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1)); curFrom.setHours(0,0,0,0)
    const prevFrom = new Date(curFrom); prevFrom.setDate(prevFrom.getDate() - days)
    const prevTo = new Date(curFrom.getTime() - 1)
    const pBills = data.bills.filter((b) => { const d = new Date(b.createdAt || ''); return d >= prevFrom && d <= prevTo })
    return averageOrderValue(pBills)
  })()
  const aovDelta = percentDelta(aov, prevAov)
  const pendingBills = useMemo(() => data.bills.filter((b) => !b.paid), [data.bills])
  const pendingAmount = pendingBills.reduce((s, b) => s + b.total, 0)
  const profit = useMemo(() => estimateProfit(rangeBills, data.products), [rangeBills, data.products])

  const lowStock = useMemo(() => data.products.filter((p) => p.stock > 0 && p.stock < 10), [data.products])
  const outOfStock = useMemo(() => data.products.filter((p) => p.stock <= 0), [data.products])
  const stockValue = useMemo(() => data.products.reduce((s, p) => s + p.price * p.stock, 0), [data.products])

  const chart = useMemo(() => buildChart(rangeBills, range, now), [rangeBills, range])
  const maxSales = Math.max(1, ...chart.map((p) => p.sales))
  const perf = useMemo(() => productPerformance(data.bills, data.products, range, now), [data.bills, data.products, range])
  const topProducts = perf.filter((p) => p.units > 0).slice(0, 5)
  const insights = useMemo(() => buildInsights(data, range, now), [data, range])
  const forecastPack = useMemo(() => buildForecasts(data, now), [data])
  const activity = useMemo(() => buildActivity(data), [data])

  const totalCustomers = useMemo(() => {
    const names = new Set<string>(data.customers)
    data.bills.forEach((b) => { if (b.customer && b.customer !== 'Walk-in') names.add(b.customer) })
    return names.size
  }, [data])

  const visibleBills = useMemo(() => {
    const q = search.trim().toLowerCase()
    return data.bills.filter((b) => {
      if (billFilter === 'paid' && !b.paid) return false
      if (billFilter === 'pending' && b.paid) return false
      if (!q) return true
      return b.customer.toLowerCase().includes(q) || b.id.toLowerCase().includes(q) || (b.paymentMethod || '').toLowerCase().includes(q)
    })
  }, [data.bills, search, billFilter])

  const visibleProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return data.products
    return data.products.filter((p) => p.name.toLowerCase().includes(q))
  }, [data.products, search])

  const visibleCustomers = useMemo(() => {
    const q = search.trim().toLowerCase()
    const names = Array.from(new Set([...data.customers, ...data.bills.map((b) => b.customer).filter((n) => n && n !== 'Walk-in')]))
    const list = q ? names.filter((n) => n.toLowerCase().includes(q)) : names
    return list.map((name) => {
      const custBills = data.bills.filter((b) => b.customer === name)
      return { name, count: custBills.length, spend: custBills.reduce((s, b) => s + b.total, 0), last: custBills[0]?.createdAt }
    }).sort((a, b) => b.spend - a.spend)
  }, [data, search])

  useEffect(() => { window.scrollTo({ top: 0 }) }, [tab])

  const navItems: { key: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { key: 'overview', label: c.overview, icon: LayoutDashboard },
    { key: 'billing', label: c.billing, icon: Receipt, badge: pendingBills.length },
    { key: 'inventory', label: c.inventory, icon: Package, badge: lowStock.length + outOfStock.length },
    { key: 'customers', label: c.customers, icon: Users },
    { key: 'settings', label: c.settings, icon: Settings },
  ]

  const markPaid = (id: string) => {
    updateData({ ...data, bills: data.bills.map((b) => (b.id === id ? { ...b, paid: true } : b)) })
    flash('Payment marked as paid')
  }

  const saveBill = (bill: DemoBill, newCustomer: string) => {
    const nextProducts = data.products.map((p) => {
      const line = bill.items.find((it) => it.name === p.name)
      return line ? { ...p, stock: Math.max(0, p.stock - line.qty) } : p
    })
    const customers = newCustomer && !data.customers.includes(newCustomer) ? [newCustomer, ...data.customers] : data.customers
    updateData({ products: nextProducts, bills: [bill, ...data.bills], customers })
    setShowBillModal(false)
    flash('Bill created successfully')
  }

  const addProduct = (p: DemoProduct) => { updateData({ ...data, products: [p, ...data.products] }); setShowAddProduct(false); flash('Product added') }
  const addCustomer = (name: string) => { if (!data.customers.includes(name)) updateData({ ...data, customers: [name, ...data.customers] }); setShowAddCustomer(false); flash('Customer added') }
  const saveProfile = (next: BusinessProfile) => { setProfile(next); saveBusinessProfile(next); setEditingProfile(false); flash('Business profile saved') }

  const greeting = () => {
    const h = new Date().getHours()
    if (lang === 'hi') return h < 12 ? 'सुप्रभात' : h < 17 ? 'नमस्कार' : 'शुभ संध्या'
    if (lang === 'te') return h < 12 ? 'శుభోదయం' : h < 17 ? 'నమస్కారం' : 'శుభ సాయంత్రం'
    if (lang === 'ta') return h < 12 ? 'காலை வணக்கம்' : h < 17 ? 'வணக்கம்' : 'மாலை வணக்கம்'
    if (lang === 'kn') return h < 12 ? 'ಶುಭೋದಯ' : h < 17 ? 'ನಮಸ್ಕಾರ' : 'ಶುಭ ಸಂಜೆ'
    if (lang === 'ml') return h < 12 ? 'സുപ്രഭാതം' : h < 17 ? 'നമസ്കാരം' : 'ശുഭ സായാഹ്നം'
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  }
  const todayLabel = (() => {
    try { return new Intl.DateTimeFormat(lang === 'en' ? 'en-IN' : lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now) }
    catch { return now.toDateString() }
  })()

  return (
    <div className="nn-shell bg-[#080808] text-white font-body flex relative overflow-x-hidden">
      <div className="pointer-events-none fixed top-[-12%] right-[-6%] h-[420px] w-[420px] rounded-full bg-[#FFD600]/[0.05] blur-[130px]" />
      <div className="pointer-events-none fixed bottom-[-10%] left-[12%] h-[260px] w-[260px] rounded-full bg-[#FFD600]/[0.03] blur-[110px]" />

      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-[252px] shrink-0 bg-[#0B0B0B] border-r border-white/[0.06] flex-col sticky top-0 h-[100svh] z-20">
        <div className="px-6 py-6 border-b border-white/[0.07]">
          <Logo className="h-9" />
        </div>
        <div className="px-4 py-5 border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden font-display text-[17px] font-bold text-[#080808] bg-[#FFD600]">
              {profile.logoDataUrl ? <img src={profile.logoDataUrl} alt="logo" className="h-full w-full object-cover" /> : initial}
            </div>
            <div className="min-w-0">
              <p className="font-display text-[14px] font-bold truncate">{profile.businessName}</p>
              <p className="text-[11px] text-white/45 truncate">{bizType}</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1.5">
          {navItems.map((it) => {
            const Icon = it.icon
            const active = tab === it.key
            return (
              <button key={it.key} onClick={() => { setTab(it.key); setSearch('') }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-display text-[13px] transition-all ${active ? 'font-bold bg-[#FFD600] text-[#080808] shadow-[0_8px_24px_rgba(255,214,0,0.12)]' : 'text-white/55 hover:text-white hover:bg-white/[0.05]'}`}>
                <Icon size={18} />
                <span className="flex-1 text-left">{it.label}</span>
                {!!it.badge && it.badge > 0 && (
                  <span className={`text-[10px] font-bold h-5 min-w-5 px-1.5 rounded-full flex items-center justify-center ${active ? 'bg-[#080808]/15 text-[#080808]' : 'bg-white/10 text-white/70'}`}>{it.badge}</span>
                )}
              </button>
            )
          })}
        </nav>
        <div className="p-4 border-t border-white/[0.07] space-y-3">
          <div className="rounded-xl bg-gradient-to-br from-[#FFD600]/[0.12] to-transparent border border-[#FFD600]/15 p-3.5">
            <div className="flex items-center gap-2 text-[#FFD600]">
              <Sparkles size={14} />
              <p className="font-display text-[9px] tracking-[0.16em] uppercase font-bold">NN BILL</p>
            </div>
            <p className="mt-1.5 text-[12px] text-white/65 leading-relaxed">{nouns.hint}</p>
          </div>
          <button onClick={() => goTo('/app/language', { replace: true })} className="w-full flex items-center gap-2 px-3 py-2 text-[12px] text-white/45 hover:text-white transition-colors">
            <Globe size={14} /> {c.language}: <span className="uppercase font-display">{lang}</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col pb-[82px] lg:pb-0 relative z-10">
        {/* HEADER */}
        <header className="sticky top-0 z-30 bg-[#0B0B0B]/88 backdrop-blur-xl border-b border-white/[0.07] px-4 sm:px-7 lg:px-9 py-3.5">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setTab('overview')} aria-label="Home"><Logo className="h-7" /></button>
            <div className="hidden md:flex items-center gap-2.5 min-w-0 mr-2">
              <div className="h-8 w-8 rounded-lg bg-[#FFD600]/12 border border-[#FFD600]/20 flex items-center justify-center text-[#FFD600] shrink-0"><Store size={15} /></div>
              <div className="min-w-0">
                <p className="font-display text-[13px] font-bold truncate leading-tight">{profile.businessName}</p>
                <p className="text-[10px] text-white/40 truncate">{bizType}</p>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-3 flex-1 max-w-[420px] bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 focus-within:border-[#FFD600]/35 transition-colors">
              <Search size={15} className="text-white/35 shrink-0" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${nouns.sales.toLowerCase()}, ${nouns.items.toLowerCase()}, customers...`}
                className="w-full bg-transparent text-[13px] text-white placeholder:text-white/35 focus:outline-none" />
            </div>
            <div className="flex-1" />
            <div className="hidden sm:flex items-center gap-2 text-white/45 mr-1">
              <CalendarDays size={14} />
              <span className="text-[11px] font-display tracking-[0.02em]">{todayLabel}</span>
            </div>
            <button onClick={() => setTab('inventory')} className="relative h-10 w-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-white/15 transition-colors" aria-label="Notifications">
              <Bell size={17} />
              {(lowStock.length + outOfStock.length) > 0 && <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#F5A623]" />}
            </button>
            <button onClick={() => setTab('settings')} className="h-10 w-10 rounded-xl bg-[#FFD600]/10 border border-[#FFD600]/20 flex items-center justify-center text-[#FFD600] font-display text-[14px] font-bold overflow-hidden" aria-label="Profile">
              {profile.logoDataUrl ? <img src={profile.logoDataUrl} alt="logo" className="h-full w-full object-cover" /> : initial}
            </button>
            <button onClick={() => setShowBillModal(true)} className="hidden sm:inline-flex items-center gap-2 rounded-xl px-4 py-3 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] bg-[#FFD600] hover:-translate-y-0.5 transition-transform shadow-[0_8px_24px_rgba(255,214,0,0.16)]">
              <Plus size={15} /> {c.newBill}
            </button>
          </div>
          <div className="mt-3 lg:hidden flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2.5">
            <Search size={15} className="text-white/35 shrink-0" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${nouns.sales.toLowerCase()}, ${nouns.items.toLowerCase()}...`}
              className="w-full bg-transparent text-[13px] text-white placeholder:text-white/35 focus:outline-none" />
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-7 lg:px-9 py-6 sm:py-7 max-w-[1520px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 1, y: 0 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28, ease }}>

              {tab === 'overview' && (
                <div className="space-y-6">
                  {/* GREETING / HERO */}
                  <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5">
                    <div>
                      <p className="font-display text-[11px] tracking-[0.18em] uppercase text-[#FFD600]">{greeting()}</p>
                      <h1 className="mt-2 font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.04em] leading-[1.05]">
                        Welcome back, <span className="text-white/90">{profile.ownerName || 'there'}</span>
                      </h1>
                      <p className="mt-2.5 text-[14px] text-white/50 max-w-[640px] leading-relaxed">
                        Here’s what’s happening at <span className="text-white/75 font-medium">{profile.businessName}</span> today. {nouns.hint}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 self-start">
                      {(['today', '7d', '30d', '12m'] as RangeKey[]).map((r) => (
                        <button key={r} onClick={() => setRange(r)}
                          className={`px-3.5 py-2.5 rounded-xl font-display text-[10px] font-bold tracking-[0.08em] transition-all ${range === r ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.04] border border-white/[0.08] text-white/55 hover:text-white hover:border-white/15'}`}>
                          {rangeLabel(r)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* METRICS */}
                  <div className="grid grid-cols-2 xl:grid-cols-5 gap-3 sm:gap-4">
                    <MetricCard icon={IndianRupee} label="Today's Sales" value={money(todaySales)} delta={todayDelta.label} tone={todayDelta.tone} note="vs yesterday" />
                    <MetricCard icon={Receipt} label={`Total ${nouns.sales}`} value={String(totalOrders)} delta={ordersDelta.label} tone={ordersDelta.tone} note={rangeLabel(range).toLowerCase()} />
                    <MetricCard icon={TrendingUp} label="Estimated Profit" value={money(profit.value)} delta={profit.basis} tone="neutral" note="estimate" subtle />
                    <MetricCard icon={Wallet} label="Pending Payments" value={money(pendingAmount)} delta={`${pendingBills.length} pending`} tone={pendingBills.length > 0 ? 'warn' : 'neutral'} note="to collect" />
                    <MetricCard icon={ShoppingBag} label="Avg. Order Value" value={money(aov)} delta={aovDelta.label} tone={aovDelta.tone} note={rangeLabel(range).toLowerCase()} />
                  </div>

                  {/* BEST SELLERS + INVENTORY INTELLIGENCE */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                    <div className="xl:col-span-7">
                      <div className={`${panel} p-5 sm:p-6 h-full`}>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Best-Selling {nouns.items}</p>
                            <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em]">Top performers this period</p>
                          </div>
                          <span className="text-[11px] text-white/40 font-display">{rangeLabel(range)}</span>
                        </div>
                        {topProducts.length ? (
                          <div className="space-y-3">
                            {topProducts.map((p, i) => (
                              <div key={p.id} className="flex items-center gap-3 sm:gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                                <div className="h-10 w-10 rounded-xl bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center font-display text-[13px] font-bold shrink-0">{i + 1}</div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-3">
                                    <p className="font-display text-[13px] sm:text-[14px] font-semibold truncate">{p.name}</p>
                                    <p className="font-display text-[13px] font-bold text-white/90 shrink-0">{money(p.revenue)}</p>
                                  </div>
                                  <div className="mt-2 flex items-center gap-3">
                                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.max(4, p.share)}%` }} transition={{ duration: 0.6, delay: i * 0.05, ease }} className="h-full rounded-full bg-[#FFD600]" />
                                    </div>
                                    <span className="text-[10px] text-white/40 w-10 text-right">{p.share.toFixed(0)}%</span>
                                  </div>
                                  <div className="mt-1.5 flex items-center gap-3 text-[11px] text-white/45">
                                    <span>{p.units} sold</span>
                                    <span className="text-white/15">•</span>
                                    <span className={p.trend === 'up' ? 'text-[#6EE7A8]' : p.trend === 'down' ? 'text-[#F87171]' : 'text-white/40'}>
                                      {p.trend === 'up' ? '▲ Trending up' : p.trend === 'down' ? '▼ Slower' : '● Steady'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <EmptyState title="No product sales yet" body={`Create a bill to see which ${nouns.items.toLowerCase()} perform best.`} action="Create New Bill" onAction={() => setShowBillModal(true)} />
                        )}
                      </div>
                    </div>

                    <div className="xl:col-span-5">
                      <div className={`${panel} p-5 sm:p-6 h-full`}>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Inventory Intelligence</p>
                            <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em]">Stock health at a glance</p>
                          </div>
                          <button onClick={() => setTab('inventory')} className="text-[11px] font-display text-white/45 hover:text-white inline-flex items-center gap-1">Manage <ChevronRight size={13} /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-5">
                          <MiniStat label={`Total ${nouns.items}`} value={String(data.products.length)} />
                          <MiniStat label="Stock Value" value={money(stockValue)} />
                          <MiniStat label="Low Stock" value={String(lowStock.length)} tone={lowStock.length ? 'warn' : 'good'} />
                          <MiniStat label="Out of Stock" value={String(outOfStock.length)} tone={outOfStock.length ? 'bad' : 'good'} />
                        </div>
                        <div className="space-y-3">
                          {(() => { const max = Math.max(1, ...data.products.map(x => x.stock)); return data.products.slice(0, 4).map((p) => {
                            const pct = Math.min(100, (p.stock / max) * 100)
                            const low = p.stock > 0 && p.stock < 10
                            const out = p.stock <= 0
                            return (
                              <div key={p.id}>
                                <div className="flex items-center justify-between gap-3 mb-1.5">
                                  <span className="text-[12px] text-white/80 truncate">{p.name}</span>
                                  <span className={`font-display text-[11px] font-bold ${out ? 'text-[#F87171]' : low ? 'text-[#F5A623]' : 'text-white/55'}`}>{p.stock} {p.unit}</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                                  <div className="h-full rounded-full transition-all" style={{ width: `${Math.max(3, pct)}%`, background: out ? '#F87171' : low ? '#F5A623' : '#FFD600' }} />
                                </div>
                              </div>
                            )
                          }) })()}
                        </div>
                        {(lowStock.length > 0 || outOfStock.length > 0) && (
                          <div className="mt-5 rounded-xl bg-[#F5A623]/[0.08] border border-[#F5A623]/20 p-3.5 flex gap-3">
                            <AlertTriangle size={16} className="text-[#F5A623] shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="text-[12px] font-semibold text-[#FFD7A0]">Attention needed</p>
                              <p className="mt-0.5 text-[11px] text-white/55 leading-relaxed">
                                {[...outOfStock.slice(0,1).map(p => `${p.name} is out of stock`), ...lowStock.slice(0,2).map(p => `${p.name} is running low (${p.stock} left)`)].join('. ')}.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* SMART INSIGHTS + FORECAST */}
                  <div id="nn-insights" className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                    <div className="xl:col-span-7">
                      <div className={`${panel} p-5 sm:p-6 h-full`}>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Smart Business Insights</p>
                              <span className="px-2 py-0.5 rounded-full bg-[#FFD600]/10 border border-[#FFD600]/20 text-[#FFD600] font-display text-[9px] tracking-[0.08em] font-bold">LIVE</span>
                            </div>
                            <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em]">What your data is telling you</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {insights.map((ins, i) => (
                            <div key={i} className={`rounded-xl border p-4 ${ins.tone === 'good' ? 'bg-[#6EE7A8]/[0.05] border-[#6EE7A8]/15' : ins.tone === 'warn' ? 'bg-[#F5A623]/[0.05] border-[#F5A623]/15' : 'bg-white/[0.03] border-white/[0.07]'}`}>
                              <div className="flex items-start gap-3">
                                <span className={`mt-0.5 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${ins.tone === 'good' ? 'bg-[#6EE7A8]/15 text-[#6EE7A8]' : ins.tone === 'warn' ? 'bg-[#F5A623]/15 text-[#F5A623]' : 'bg-[#FFD600]/10 text-[#FFD600]'}`}>
                                  {ins.tone === 'good' ? <TrendingUp size={14} /> : ins.tone === 'warn' ? <AlertTriangle size={14} /> : <Sparkles size={14} />}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-display text-[13px] font-semibold leading-snug">{ins.title}</p>
                                  <p className="mt-1.5 text-[11px] text-white/55 leading-relaxed">{ins.body}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="mt-4 text-[10px] text-white/30">Insights are based on your real sales and inventory data for the selected period.</p>
                      </div>
                    </div>

                    <div className="xl:col-span-5">
                      <div className={`${panel} p-5 sm:p-6 h-full`}>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Demand Forecast</p>
                            <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em]">What may need attention next</p>
                          </div>
                          <span className="px-2 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-[9px] font-display tracking-[0.08em] text-white/45 uppercase">Estimate</span>
                        </div>
                        {forecastPack.hasHistory ? (
                          <div className="space-y-3">
                            {forecastPack.forecasts.map((f) => (
                              <div key={f.name} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="font-display text-[12px] font-semibold truncate">{f.name}</p>
                                    <span className={`text-[9px] font-display font-bold tracking-[0.06em] uppercase px-2 py-0.5 rounded-full ${f.confidence === 'high' ? 'bg-[#6EE7A8]/10 text-[#6EE7A8]' : f.confidence === 'medium' ? 'bg-[#FFD600]/10 text-[#FFD600]' : 'bg-white/[0.06] text-white/45'}`}>{f.confidence}</span>
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-white/45">
                                    <span>~{f.avgDaily.toFixed(1)}/day</span>
                                    <span className="text-white/15">•</span>
                                    <span className={f.daysLeft !== null && f.daysLeft < 3 ? 'text-[#F5A623]' : ''}>{f.daysLeft === null ? 'No recent sales' : f.daysLeft <= 0 ? 'Stock out now' : `~${Math.ceil(f.daysLeft)} days left`}</span>
                                    {f.suggestedRestock > 0 && <><span className="text-white/15">•</span><span className="text-[#FFD600]">Restock +{f.suggestedRestock}</span></>}
                                  </div>
                                </div>
                              </div>
                            ))}
                            <p className="text-[10px] text-white/30 pt-1">Forecasts use recent 7-day sales velocity. They are estimates, not guarantees.</p>
                          </div>
                        ) : (
                          <div className="rounded-xl border border-dashed border-white/[0.12] bg-white/[0.02] p-6 text-center">
                            <div className="mx-auto h-11 w-11 rounded-xl bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center mb-3"><Sparkles size={18} /></div>
                            <p className="font-display text-[14px] font-semibold">Forecasts unlock as you sell</p>
                            <p className="mt-2 text-[12px] text-white/45 leading-relaxed max-w-[280px] mx-auto">Create a few more bills across different days and NN BILL will estimate demand, sell-out timing, and restock quantities here.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* RECENT TRANSACTIONS + ACTIVITY */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                    <div className="xl:col-span-8">
                      <div className={`${panel} overflow-hidden`}>
                        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/[0.07]">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Recent Transactions</p>
                            <p className="mt-0.5 font-display text-[18px] font-bold">Latest {nouns.sales.toLowerCase()}</p>
                          </div>
                          <button onClick={() => setTab('billing')} className="inline-flex items-center gap-1 text-[11px] font-display text-white/45 hover:text-white">View all <ChevronRight size={13} /></button>
                        </div>
                        <div className="hidden md:grid grid-cols-[100px_1fr_140px_110px_110px_100px] gap-3 px-6 py-3 border-b border-white/[0.06] text-[10px] font-display tracking-[0.12em] text-white/35 uppercase">
                          <span>Bill</span><span>{nouns.customer}</span><span>Date & time</span><span>Amount</span><span>Method</span><span>Status</span>
                        </div>
                        <div className="divide-y divide-white/[0.06]">
                          {data.bills.slice(0, 6).map((b) => (
                            <div key={b.id} className="grid grid-cols-1 md:grid-cols-[100px_1fr_140px_110px_110px_100px] gap-2 md:gap-3 items-start md:items-center px-5 sm:px-6 py-4 hover:bg-white/[0.015] transition-colors">
                              <div className="flex items-center justify-between md:block">
                                <span className="font-display text-[12px] text-white/50">{b.id}</span>
                                <span className={`md:hidden text-[10px] font-bold px-2.5 py-1 rounded-full ${b.paid ? 'bg-[#6EE7A8]/10 text-[#6EE7A8]' : 'bg-[#F5A623]/10 text-[#F5A623]'}`}>{b.paid ? 'Paid' : 'Pending'}</span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-[13px] font-medium truncate">{b.customer}</p>
                                <p className="text-[10px] text-white/35 md:hidden mt-0.5">{formatWhen(b.createdAt)} · {b.paymentMethod || 'Cash'}</p>
                              </div>
                              <span className="hidden md:block text-[12px] text-white/50">{formatWhen(b.createdAt)}</span>
                              <span className="font-display text-[13px] font-semibold">{money(b.total)}</span>
                              <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-white/55"><PayIcon method={b.paymentMethod} />{b.paymentMethod || 'Cash'}</span>
                              <div className="hidden md:block">
                                {b.paid ? (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6EE7A8]/10 text-[#6EE7A8]"><Check size={10} /> Paid</span>
                                ) : (
                                  <button onClick={() => markPaid(b.id)} className="text-[10px] font-bold px-2.5 py-1.5 rounded-full bg-[#F5A623]/10 text-[#F5A623] hover:bg-[#F5A623]/20 transition-colors">Mark paid</button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="xl:col-span-4">
                      <div className={`${panel} p-5 sm:p-6 h-full`}>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase">Business Activity</p>
                            <p className="mt-1 font-display text-[18px] font-bold tracking-[-0.02em]">Recent updates</p>
                          </div>
                          <span className="h-2 w-2 rounded-full bg-[#6EE7A8] mt-2 shadow-[0_0_0_4px_rgba(110,231,168,0.12)]" />
                        </div>
                        <div className="space-y-4">
                          {activity.map((a, i) => (
                            <div key={a.id} className="flex gap-3">
                              <div className="flex flex-col items-center">
                                <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${a.tone === 'good' ? 'bg-[#6EE7A8]/10 text-[#6EE7A8]' : a.tone === 'warn' ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'bg-white/[0.06] text-white/60'}`}>
                                  {a.kind === 'payment' ? <IndianRupee size={14} /> : a.kind === 'alert' ? <AlertTriangle size={14} /> : a.kind === 'stock' ? <Package size={14} /> : <Receipt size={14} />}
                                </span>
                                {i < activity.length - 1 && <span className="w-px flex-1 bg-white/[0.06] mt-2" />}
                              </div>
                              <div className="pb-4 min-w-0">
                                <p className="text-[12px] font-medium text-white/85 leading-snug">{a.title}</p>
                                <p className="mt-1 text-[10px] text-white/40 leading-relaxed">{a.meta}</p>
                                <p className="mt-1 text-[10px] text-white/30 font-display">{a.at}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'billing' && (
                <div className="space-y-5">
                  <SectionHead title={nouns.sales} subtitle={`Manage ${nouns.sales.toLowerCase()}, payments and receipts`} actionLabel={`+ ${c.newBill}`} onAction={() => setShowBillModal(true)} />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <MiniStat label={`Total ${nouns.sales}`} value={String(data.bills.length)} />
                    <MiniStat label="Paid" value={String(data.bills.filter(b=>b.paid).length)} tone="good" />
                    <MiniStat label="Pending" value={String(pendingBills.length)} tone={pendingBills.length ? 'warn' : 'good'} />
                    <MiniStat label="Collected" value={money(data.bills.filter(b=>b.paid).reduce((s,b)=>s+b.total,0))} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'paid', 'pending'] as const).map((f) => (
                      <button key={f} onClick={() => setBillFilter(f)}
                        className={`px-4 py-2 rounded-xl font-display text-[11px] font-bold tracking-[0.08em] capitalize transition-colors ${billFilter === f ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.04] border border-white/[0.08] text-white/55 hover:text-white'}`}>
                        {f === 'all' ? `All ${nouns.sales.toLowerCase()}` : f}
                      </button>
                    ))}
                  </div>
                  <div className={`${panel} overflow-hidden`}>
                    <div className="hidden md:grid grid-cols-[100px_1fr_140px_110px_110px_100px] gap-3 px-6 py-3 border-b border-white/[0.07] text-[10px] font-display tracking-[0.12em] text-white/35 uppercase">
                      <span>Bill</span><span>{nouns.customer}</span><span>Date & time</span><span>Amount</span><span>Method</span><span>Status</span>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      {visibleBills.length ? visibleBills.map((b) => (
                        <div key={b.id} className="grid grid-cols-1 md:grid-cols-[100px_1fr_140px_110px_110px_100px] gap-2 md:gap-3 items-start md:items-center px-5 sm:px-6 py-4">
                          <div className="flex items-center justify-between md:block">
                            <span className="font-display text-[12px] text-white/50">{b.id}</span>
                            <span className={`md:hidden text-[10px] font-bold px-2.5 py-1 rounded-full ${b.paid ? 'bg-[#6EE7A8]/10 text-[#6EE7A8]' : 'bg-[#F5A623]/10 text-[#F5A623]'}`}>{b.paid ? 'Paid' : 'Pending'}</span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium truncate">{b.customer}</p>
                            <p className="text-[10px] text-white/35 mt-0.5">{b.items.reduce((s,i)=>s+i.qty,0)} items · {formatWhen(b.createdAt)}</p>
                          </div>
                          <span className="hidden md:block text-[12px] text-white/50">{formatWhen(b.createdAt)}</span>
                          <span className="font-display text-[13px] font-semibold">{money(b.total)}</span>
                          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-white/55"><PayIcon method={b.paymentMethod} />{b.paymentMethod || 'Cash'}</span>
                          <div className="hidden md:block">
                            {b.paid ? <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#6EE7A8]/10 text-[#6EE7A8]"><Check size={10} /> Paid</span>
                              : <button onClick={() => markPaid(b.id)} className="text-[10px] font-bold px-2.5 py-1.5 rounded-full bg-[#F5A623]/10 text-[#F5A623] hover:bg-[#F5A623]/20 transition-colors">Mark paid</button>}
                          </div>
                        </div>
                      )) : <div className="p-10"><EmptyState title={`No ${nouns.sales.toLowerCase()} found`} body={search ? 'Try a different search or filter.' : `Create your first bill to start tracking ${nouns.sales.toLowerCase()}.`} action={search ? undefined : `Create ${nouns.sale}`} onAction={search ? undefined : () => setShowBillModal(true)} /></div>}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'inventory' && (
                <div className="space-y-5">
                  <SectionHead title={nouns.stock} subtitle={`Manage ${nouns.items.toLowerCase()}, prices and stock levels`} actionLabel={`+ Add ${nouns.item}`} onAction={() => setShowAddProduct(true)} />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <MiniStat label={`Total ${nouns.items}`} value={String(data.products.length)} />
                    <MiniStat label="In Stock" value={String(data.products.filter(p=>p.stock>=10).length)} tone="good" />
                    <MiniStat label="Low Stock" value={String(lowStock.length)} tone={lowStock.length ? 'warn' : 'good'} />
                    <MiniStat label="Out of Stock" value={String(outOfStock.length)} tone={outOfStock.length ? 'bad' : 'good'} />
                  </div>
                  <div className={`${panel} overflow-hidden`}>
                    <div className="hidden sm:grid grid-cols-[1fr_120px_120px_140px_110px] gap-4 px-6 py-3.5 border-b border-white/[0.07] font-display text-[10px] tracking-[0.14em] text-white/40 uppercase">
                      <span>{nouns.item}</span><span>Price</span><span>Stock</span><span>Level</span><span>Status</span>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      {visibleProducts.length ? visibleProducts.map((p) => {
                        const out = p.stock <= 0
                        const low = p.stock > 0 && p.stock < 10
                        return (
                          <div key={p.id} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_120px_120px_140px_110px] items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4">
                            <div className="min-w-0">
                              <p className="font-display text-[14px] font-semibold truncate">{p.name}</p>
                              <p className="text-[11px] text-white/40 sm:hidden mt-0.5">{money(p.price)} · {p.stock} {p.unit}</p>
                            </div>
                            <span className="hidden sm:block font-display text-[13px] text-white/80">{money(p.price)}</span>
                            <span className="hidden sm:block font-display text-[13px] font-semibold">{p.stock} <span className="text-white/40 font-normal text-[11px]">{p.unit}</span></span>
                            <div className="hidden sm:block">
                              <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${Math.min(100, p.stock)}%`, background: out ? '#F87171' : low ? '#F5A623' : '#FFD600' }} />
                              </div>
                            </div>
                            <span className={`justify-self-end sm:justify-self-start text-[10px] font-bold px-2.5 py-1 rounded-full ${out ? 'bg-[#F87171]/10 text-[#F87171]' : low ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'bg-[#6EE7A8]/10 text-[#6EE7A8]'}`}>
                              {out ? 'Out of stock' : low ? 'Low stock' : 'In stock'}
                            </span>
                          </div>
                        )
                      }) : <div className="p-10"><EmptyState title={`No ${nouns.items.toLowerCase()} found`} body={search ? 'Try a different search.' : `Add your first ${nouns.item.toLowerCase()} to start tracking stock.`} action={search ? undefined : `Add ${nouns.item}`} onAction={search ? undefined : () => setShowAddProduct(true)} /></div>}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'customers' && (
                <div className="space-y-5">
                  <SectionHead title={nouns.customer + 's'} subtitle="People who buy from your business" actionLabel={`+ Add ${nouns.customer}`} onAction={() => setShowAddCustomer(true)} />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <MiniStat label={`Total ${nouns.customer}s`} value={String(totalCustomers)} />
                    <MiniStat label="Repeat Customers" value={String(visibleCustomers.filter(cu=>cu.count>1).length)} tone="good" />
                    <MiniStat label="Top Spend" value={money(visibleCustomers[0]?.spend || 0)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {visibleCustomers.length ? visibleCustomers.map((cu) => (
                      <div key={cu.name} className={`${panel} p-5 flex items-center gap-4 hover:border-white/[0.14] transition-colors`}>
                        <div className="h-12 w-12 rounded-xl flex items-center justify-center font-display text-[17px] font-bold shrink-0 bg-[#FFD600]/10 text-[#FFD600] border border-[#FFD600]/15">{cu.name.charAt(0).toUpperCase()}</div>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-[15px] font-semibold truncate">{cu.name}</p>
                          <p className="text-[11px] text-white/45 mt-0.5">{cu.count} {cu.count === 1 ? nouns.sale.toLowerCase() : nouns.sales.toLowerCase()} · {money(cu.spend)}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-display text-[10px] text-white/30 uppercase tracking-[0.08em]">Total</p>
                          <p className="font-display text-[13px] font-bold text-white/80 mt-0.5">{money(cu.spend)}</p>
                        </div>
                      </div>
                    )) : <div className="sm:col-span-2 xl:col-span-3"><EmptyState title={`No ${nouns.customer.toLowerCase()}s found`} body="Customers appear here when you add them or create bills." action={`Add ${nouns.customer}`} onAction={() => setShowAddCustomer(true)} /></div>}
                  </div>
                </div>
              )}

              {tab === 'settings' && (
                <div className="space-y-5 max-w-[900px]">
                  <SectionHead title={c.profileTitle} subtitle={c.profileSub} actionLabel={editingProfile ? c.cancel : c.editBusiness} onAction={() => setEditingProfile((v) => !v)} />
                  <div className={`${panel} p-6 sm:p-7`}>
                    <div className="flex items-center gap-4 mb-7">
                      <div className="h-16 w-16 rounded-2xl flex items-center justify-center overflow-hidden font-display text-[26px] font-bold text-[#080808] shrink-0 bg-[#FFD600]">
                        {profile.logoDataUrl ? <img src={profile.logoDataUrl} alt="logo" className="h-full w-full object-cover" /> : initial}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[22px] font-bold truncate">{profile.businessName}</p>
                        <p className="text-[13px] text-white/50">{bizType}{profile.city ? ` · ${profile.city}` : ''}</p>
                      </div>
                    </div>
                    {editingProfile ? (
                      <ProfileForm profile={profile} c={c} onSave={saveProfile} onCancel={() => setEditingProfile(false)} />
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          { label: c.ownerName, value: profile.ownerName },
                          { label: c.phone, value: profile.phone || '—' },
                          { label: c.email, value: profile.email || '—' },
                          { label: c.city, value: profile.city || '—' },
                          { label: c.address, value: profile.address || '—' },
                          { label: c.gstin, value: profile.gstin || '—' },
                        ].map((row) => (
                          <div key={row.label} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
                            <p className="font-display text-[9px] tracking-[0.16em] text-white/40 uppercase">{row.label}</p>
                            <p className="mt-1.5 text-[14px] text-white/85 break-words">{row.value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                      <button onClick={() => goTo('/app/language', { replace: true })} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 font-display text-[11px] font-bold text-white/70 hover:text-white hover:border-white/20 transition-colors">
                        <Globe size={14} /> {c.language}: <span className="uppercase">{lang}</span>
                      </button>
                      <button onClick={() => goTo('/early-access', { replace: true })} className="font-display text-[11px] tracking-[0.1em] text-white/40 hover:text-white transition-colors">{c.signOut}</button>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* MOBILE NAV */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-xl border-t border-white/[0.08] px-2 pt-2 pb-[max(8px,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((it) => {
            const Icon = it.icon
            const active = tab === it.key
            return (
              <button key={it.key} onClick={() => { setTab(it.key); setSearch('') }} className="flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors">
                <span className="relative">
                  <Icon size={19} style={{ color: active ? '#FFD600' : 'rgba(255,255,255,0.42)' }} />
                  {!!it.badge && it.badge > 0 && <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-[#F5A623] text-[8px] text-[#111] font-bold flex items-center justify-center">{it.badge}</span>}
                </span>
                <span className={`font-display text-[9px] tracking-[0.03em] ${active ? 'font-bold text-[#FFD600]' : 'text-white/45'}`}>{it.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* MOBILE FAB */}
      <button onClick={() => setShowBillModal(true)} className="lg:hidden fixed right-4 bottom-[92px] z-40 h-14 w-14 rounded-2xl bg-[#FFD600] text-[#080808] shadow-[0_14px_34px_rgba(255,214,0,0.28)] flex items-center justify-center active:scale-95 transition-transform" aria-label="Create new bill">
        <Plus size={24} />
      </button>

      <AnimatePresence>
        {showBillModal && <BillModal c={c} data={data} nouns={nouns} onClose={() => setShowBillModal(false)} onSave={saveBill} />}
        {showAddProduct && <ProductModal c={c} nouns={nouns} onClose={() => setShowAddProduct(false)} onSave={addProduct} />}
        {showAddCustomer && <CustomerModal c={c} nouns={nouns} onClose={() => setShowAddCustomer(false)} onSave={addCustomer} />}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="fixed bottom-[92px] lg:bottom-7 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-2xl bg-[#1A1A1A] border border-white/10 text-white px-5 py-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
            <span className="h-6 w-6 rounded-full bg-[#6EE7A8]/15 text-[#6EE7A8] flex items-center justify-center"><Check size={13} /></span>
            <span className="font-display text-[12px] font-semibold">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, delta, tone, note, subtle }: { icon: typeof IndianRupee; label: string; value: string; delta: string; tone: 'up' | 'down' | 'neutral' | 'warn'; note: string; subtle?: boolean }) {
  const toneCls = tone === 'up' ? 'text-[#6EE7A8]' : tone === 'down' ? 'text-[#F87171]' : tone === 'warn' ? 'text-[#F5A623]' : 'text-white/45'
  return (
    <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className={`${panel} p-4 sm:p-5 hover:border-white/[0.14] transition-colors`}>
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[10px] tracking-[0.14em] text-white/40 uppercase leading-snug">{label}</p>
        <span className="h-9 w-9 rounded-xl bg-[#FFD600]/10 border border-[#FFD600]/15 flex items-center justify-center text-[#FFD600] shrink-0"><Icon size={16} /></span>
      </div>
      <p className="mt-3 font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] leading-none">{value}</p>
      <div className="mt-2.5 flex items-center gap-2 min-w-0">
        <span className={`text-[11px] font-semibold truncate ${toneCls}`}>{delta}</span>
        {!subtle && <span className="text-[10px] text-white/30 truncate">{note}</span>}
      </div>
      {subtle && <p className="mt-1 text-[10px] text-white/30 truncate">{note}</p>}
    </motion.div>
  )
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'warn' | 'bad' }) {
  const valueCls = tone === 'good' ? 'text-[#6EE7A8]' : tone === 'warn' ? 'text-[#F5A623]' : tone === 'bad' ? 'text-[#F87171]' : 'text-white'
  return (
    <div className={`${panelSoft} p-4`}>
      <p className="font-display text-[9px] tracking-[0.14em] text-white/38 uppercase">{label}</p>
      <p className={`mt-2 font-display text-[20px] font-bold tracking-[-0.02em] ${valueCls}`}>{value}</p>
    </div>
  )
}

function SectionHead({ title, subtitle, actionLabel, onAction }: { title: string; subtitle: string; actionLabel: string; onAction: () => void }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div>
        <p className="font-display text-[10px] tracking-[0.18em] text-white/40 uppercase">{subtitle}</p>
        <h2 className="mt-1 font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.035em]">{title}</h2>
      </div>
      <button onClick={onAction} className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] bg-[#FFD600] hover:-translate-y-0.5 transition-transform self-start sm:self-auto shadow-[0_8px_22px_rgba(255,214,0,0.14)]">
        <Plus size={14} /> {actionLabel.replace(/^\+\s*/, '')}
      </button>
    </div>
  )
}

function EmptyState({ title, body, action, onAction }: { title: string; body: string; action?: string; onAction?: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] px-6 py-10 text-center">
      <div className="mx-auto h-12 w-12 rounded-2xl bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center mb-4"><Sparkles size={20} /></div>
      <p className="font-display text-[16px] font-semibold">{title}</p>
      <p className="mt-2 text-[12px] text-white/45 leading-relaxed max-w-[340px] mx-auto">{body}</p>
      {action && onAction && <button onClick={onAction} className="mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 bg-[#FFD600] text-[#080808] font-display text-[11px] font-bold tracking-[0.08em]">{action}</button>}
    </div>
  )
}

function formatWhen(iso?: string) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const now = new Date()
  const same = d.toDateString() === now.toDateString()
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1)
  const isY = d.toDateString() === yesterday.toDateString()
  const time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
  if (same) return `Today, ${time}`
  if (isY) return `Yesterday, ${time}`
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + `, ${time}`
}

function PayIcon({ method }: { method?: string }) {
  const m = (method || '').toLowerCase()
  if (m.includes('upi')) return <IndianRupee size={12} className="text-[#FFD600]" />
  if (m.includes('card')) return <CreditCard size={12} className="text-white/45" />
  if (m.includes('bank')) return <Store size={12} className="text-white/45" />
  return <Wallet size={12} className="text-white/45" />
}

function ModalShell({ title, subtitle, onClose, children, wide }: { title: string; subtitle: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5" onClick={onClose}>
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} transition={{ duration: 0.28, ease }}
        onClick={(e) => e.stopPropagation()} className={`w-full ${wide ? 'sm:max-w-[760px]' : 'sm:max-w-[560px]'} max-h-[92svh] overflow-y-auto rounded-t-[24px] sm:rounded-[24px] bg-[#141414] border border-white/10 text-white shadow-[0_30px_90px_rgba(0,0,0,0.55)]`}>
        <div className="sticky top-0 bg-[#141414]/95 backdrop-blur z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.07]">
          <div>
            <p className="font-display text-[10px] tracking-[0.16em] text-[#FFD600] uppercase">NN BILL</p>
            <h3 className="mt-1 font-display text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
            <p className="mt-1 text-[12px] text-white/50">{subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="h-9 w-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white/50 hover:text-white shrink-0"><X size={17} /></button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </motion.div>
  )
}

function BillModal({ c, data, nouns, onClose, onSave }: { c: DashboardCopy; data: WorkspaceData; nouns: ReturnType<typeof businessNouns>; onClose: () => void; onSave: (bill: DemoBill, newCustomer: string) => void }) {
  const [qty, setQty] = useState<Record<string, number>>({})
  const [customer, setCustomer] = useState('Walk-in')
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'UPI' | 'Card' | 'Bank Transfer'>('UPI')
  const [paid, setPaid] = useState(true)
  const lines = data.products.filter((p) => (qty[p.id] || 0) > 0).map((p) => ({ name: p.name, qty: qty[p.id], price: p.price }))
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0)
  const gst = Math.round(subtotal * 0.05)
  const total = subtotal + gst
  const setLineQty = (id: string, delta: number, max: number) => setQty((prev) => ({ ...prev, [id]: Math.max(0, Math.min(max, (prev[id] || 0) + delta)) }))

  const submit = () => {
    if (!lines.length) return
    const now = new Date()
    const bill: DemoBill = { id: nextBillId(data.bills), customer: customer.trim() || 'Walk-in', items: lines, subtotal, gst, total, paid, date: 'Today', createdAt: now.toISOString(), paymentMethod }
    const newCustomer = customer.trim() && customer.trim() !== 'Walk-in' ? customer.trim() : ''
    onSave(bill, newCustomer)
  }

  return (
    <ModalShell title={c.billTitle} subtitle={`Select ${nouns.items.toLowerCase()}, choose payment, and save the bill.`} onClose={onClose} wide>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          <p className="font-display text-[10px] tracking-[0.16em] text-white/40 uppercase mb-3">{c.selectItems}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[46svh] overflow-y-auto pr-1">
            {data.products.map((p) => {
              const q = qty[p.id] || 0
              const out = p.stock <= 0
              return (
                <div key={p.id} className={`rounded-xl border p-3.5 transition-colors ${q > 0 ? 'border-[#FFD600]/45 bg-[#FFD600]/[0.06]' : 'border-white/[0.08] bg-white/[0.02]'} ${out ? 'opacity-50' : ''}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-[13px] font-semibold truncate">{p.name}</p>
                      <p className="text-[11px] text-white/45 mt-0.5">{money(p.price)} · {p.stock} {p.unit}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button type="button" onClick={() => setLineQty(p.id, -1, p.stock)} className="h-7 w-7 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/70 hover:text-white disabled:opacity-30" disabled={q <= 0}><Minus size={13} /></button>
                      <span className="font-display text-[12px] font-bold w-5 text-center text-white/80">{q}</span>
                      <button type="button" disabled={out || q >= p.stock} onClick={() => setLineQty(p.id, 1, p.stock)} className="h-7 w-7 rounded-lg bg-[#FFD600] text-[#080808] flex items-center justify-center disabled:opacity-30"><Plus size={13} /></button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block font-display text-[10px] tracking-[0.16em] text-white/40 uppercase mb-2">{c.customerName}</label>
            <input list="nn-customer-suggestions" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder={c.customerPh} className={inputCls} />
            <datalist id="nn-customer-suggestions">{data.customers.map((n) => <option key={n} value={n} />)}</datalist>
          </div>
          <div>
            <label className="block font-display text-[10px] tracking-[0.16em] text-white/40 uppercase mb-2">Payment method</label>
            <div className="grid grid-cols-2 gap-2">
              {(['UPI', 'Cash', 'Card', 'Bank Transfer'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setPaymentMethod(m)} className={`rounded-xl px-3 py-2.5 font-display text-[11px] font-semibold border transition-colors ${paymentMethod === m ? 'bg-[#FFD600] text-[#080808] border-[#FFD600]' : 'bg-white/[0.03] text-white/60 border-white/[0.08] hover:text-white'}`}>{m}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-display text-[10px] tracking-[0.16em] text-white/40 uppercase mb-2">Payment status</label>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setPaid(true)} className={`rounded-xl px-3 py-2.5 font-display text-[11px] font-semibold border transition-colors ${paid ? 'bg-[#6EE7A8]/12 text-[#6EE7A8] border-[#6EE7A8]/25' : 'bg-white/[0.03] text-white/55 border-white/[0.08]'}`}>Paid</button>
              <button type="button" onClick={() => setPaid(false)} className={`rounded-xl px-3 py-2.5 font-display text-[11px] font-semibold border transition-colors ${!paid ? 'bg-[#F5A623]/12 text-[#F5A623] border-[#F5A623]/25' : 'bg-white/[0.03] text-white/55 border-white/[0.08]'}`}>Pending</button>
            </div>
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/[0.07] p-4 space-y-2.5">
            <div className="flex justify-between text-[13px] text-white/55"><span>{c.subtotal}</span><span className="font-display text-white/85">{money(subtotal)}</span></div>
            <div className="flex justify-between text-[13px] text-white/55"><span>{c.gst}</span><span className="font-display text-white/85">{money(gst)}</span></div>
            <div className="flex justify-between items-center pt-2.5 border-t border-white/[0.08]">
              <span className="font-display text-[13px] font-bold">{c.total}</span>
              <span className="font-display text-[24px] font-bold tracking-[-0.03em] text-[#FFD600]">{money(total)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-5 py-3.5 font-display text-[11px] font-bold tracking-[0.08em] text-white/60 hover:text-white">{c.cancel}</button>
            <button type="button" disabled={!lines.length} onClick={submit} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] disabled:opacity-40 bg-[#FFD600] hover:-translate-y-0.5 transition-transform">
              <Printer size={15} /> {c.saveBill}
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}

function ProductModal({ c, nouns, onClose, onSave }: { c: DashboardCopy; nouns: ReturnType<typeof businessNouns>; onClose: () => void; onSave: (p: DemoProduct) => void }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [unit, setUnit] = useState('pcs')
  const [costPrice, setCostPrice] = useState('')
  const submit = () => {
    const n = Number(price); const s = Number(stock); const cp = Number(costPrice)
    if (name.trim().length < 2 || !Number.isFinite(n) || n <= 0) return
    onSave({ id: 'p' + Date.now(), name: name.trim(), price: n, stock: Math.max(0, Math.floor(s || 0)), unit: unit.trim() || 'pcs', costPrice: Number.isFinite(cp) && cp > 0 ? cp : undefined })
  }
  return (
    <ModalShell title={`Add ${nouns.item}`} subtitle={`Add a new ${nouns.item.toLowerCase()} to your catalog.`} onClose={onClose}>
      <div className="space-y-4">
        <Field label={c.productName}><input value={name} onChange={(e) => setName(e.target.value)} placeholder={nouns.item + ' name'} className={inputCls} /></Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label={c.price}><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="120" className={inputCls} /></Field>
          <Field label="Cost price (optional)"><input type="number" value={costPrice} onChange={(e) => setCostPrice(e.target.value)} placeholder="80" className={inputCls} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label={c.stock}><input type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="50" className={inputCls} /></Field>
          <Field label={c.unit}><input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="pcs / plate / kg" className={inputCls} /></Field>
        </div>
        <p className="text-[11px] text-white/35">Cost price helps NN BILL estimate profit more accurately.</p>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="rounded-xl border border-white/10 px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.08em] text-white/60 hover:text-white">{c.cancel}</button>
          <button onClick={submit} className="flex-1 rounded-xl px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] bg-[#FFD600]">{c.add}</button>
        </div>
      </div>
    </ModalShell>
  )
}

function CustomerModal({ c, nouns, onClose, onSave }: { c: DashboardCopy; nouns: ReturnType<typeof businessNouns>; onClose: () => void; onSave: (name: string) => void }) {
  const [name, setName] = useState('')
  return (
    <ModalShell title={`Add ${nouns.customer}`} subtitle={`Save a ${nouns.customer.toLowerCase()} for faster billing.`} onClose={onClose}>
      <Field label={c.customerName}><input value={name} onChange={(e) => setName(e.target.value)} placeholder={c.customerPh} autoFocus className={inputCls} /></Field>
      <div className="flex gap-3 mt-5">
        <button onClick={onClose} className="rounded-xl border border-white/10 px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.08em] text-white/60 hover:text-white">{c.cancel}</button>
        <button disabled={name.trim().length < 2} onClick={() => onSave(name.trim())} className="flex-1 rounded-xl px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] disabled:opacity-40 bg-[#FFD600]">{c.add}</button>
      </div>
    </ModalShell>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-display text-[10px] tracking-[0.14em] text-white/40 uppercase mb-2">{label}</label>
      {children}
    </div>
  )
}

function ProfileForm({ profile, c, onSave, onCancel }: { profile: BusinessProfile; c: DashboardCopy; onSave: (p: BusinessProfile) => void; onCancel: () => void }) {
  const [form, setForm] = useState(profile)
  const set = (k: keyof BusinessProfile, v: string) => setForm((f) => ({ ...f, [k]: v }))
  const fields: { key: keyof BusinessProfile; label: string; ph: string }[] = [
    { key: 'businessName', label: c.editBusiness, ph: profile.businessName },
    { key: 'ownerName', label: c.ownerName, ph: profile.ownerName },
    { key: 'phone', label: c.phone, ph: '+91 98765 43210' },
    { key: 'email', label: c.email, ph: 'hello@yourbusiness.com' },
    { key: 'city', label: c.city, ph: 'Hyderabad' },
    { key: 'address', label: c.address, ph: 'Street, area' },
    { key: 'gstin', label: c.gstin, ph: '36ABCDE1234F1Z5' },
  ]
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block font-display text-[10px] tracking-[0.14em] text-white/40 uppercase mb-2">{f.label}</label>
            <input value={String(form[f.key] || '')} onChange={(e) => set(f.key, e.target.value)} placeholder={f.ph} className={inputCls} />
          </div>
        ))}
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={onCancel} className="rounded-xl border border-white/10 px-6 py-3 font-display text-[11px] font-bold text-white/60 hover:text-white">{c.cancel}</button>
        <button disabled={form.businessName.trim().length < 2} onClick={() => onSave({ ...form, businessName: form.businessName.trim() })}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-[11px] font-bold tracking-[0.1em] text-[#080808] disabled:opacity-40 bg-[#FFD600]">
          <Pencil size={14} /> Save changes
        </button>
      </div>
    </div>
  )
}
