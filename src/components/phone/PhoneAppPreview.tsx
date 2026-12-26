import { useMemo, useState } from 'react'
import {
  ArrowUpRight, Bell, Plus, ShoppingBag, Users, FileText, BarChart3,
  Home, Receipt, Package, UserCircle2, ChevronRight, TrendingUp, Clock, CheckCircle2
} from 'lucide-react'
import { phoneDashboard as d } from '../../data/phoneMock'

type Tab = 'home' | 'invoices' | 'products' | 'customers'
type HomeView = 'main' | 'create' | 'addCustomer' | 'addProduct' | 'reports' | 'tx'

export function PhoneAppPreview({ compact = false }: { compact?: boolean }) {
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
          <div className="flex-1 overflow-y-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tab === 'home' && homeView === 'main' && <HomeMain d={d} maxRev={maxRev} onAction={(v) => setHomeView(v)} onTx={() => setHomeView('tx')} />}
            {tab === 'home' && homeView === 'create' && <MiniForm title="Create invoice" fields={[{label:'Client name', value:form.name, onChange:(v:string)=>setForm({...form,name:v}), placeholder:'Client name'}, {label:'Amount (₹)', value:form.amount, onChange:(v:string)=>setForm({...form,amount:v}), placeholder:'2500'}]} onBack={()=>setHomeView('main')} onSubmit={submitInvoice} submit="Create invoice" />}
            {tab === 'home' && homeView === 'addCustomer' && <MiniForm title="Add customer" fields={[{label:'Full name', value:customerForm.name, onChange:(v:string)=>setCustomerForm({...customerForm,name:v}), placeholder:'Customer name'}, {label:'Phone (optional)', value:customerForm.phone, onChange:(v:string)=>setCustomerForm({...customerForm,phone:v}), placeholder:'+91 98765 43210'}]} onBack={()=>setHomeView('main')} onSubmit={submitCustomer} submit="Add customer" />}
            {tab === 'home' && homeView === 'addProduct' && <MiniForm title="Add product" fields={[{label:'Product name', value:productForm.name, onChange:(v:string)=>setProductForm({...productForm,name:v}), placeholder:'Product name'}, {label:'Price (₹)', value:productForm.price, onChange:(v:string)=>setProductForm({...productForm,price:v}), placeholder:'499'}]} onBack={()=>setHomeView('main')} onSubmit={submitProduct} submit="Add product" />}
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
