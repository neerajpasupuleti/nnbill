import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, ArrowLeft, Store, UtensilsCrossed, ShoppingBasket, Scissors, Briefcase, Building2,
  Receipt, Package, Users, BarChart3, Sparkles, Check, CheckCircle2, Zap, Clock, Shield
} from 'lucide-react'
import { Logo } from '../components/Logo'
import { goTo } from '../data/routes'
import { saveOnboardingProfile } from '../data/appStore'
import { copyForLanguage, type OnboardingCopy } from '../data/i18n'
import { optionsForLanguage, type OptionLabels } from '../data/i18nOptions'
import { getSelectedLanguage } from './LanguageSelectPage'

type BizKey = 'restaurant' | 'retail' | 'grocery' | 'salon' | 'services' | 'other'
type GoalKey = 'billing' | 'inventory' | 'customers' | 'insights'
type SizeKey = 'solo' | 'small' | 'growing' | 'multi'

const businessTypes: { key: BizKey; label: string; desc: string; icon: typeof Store; example: string }[] = [
  { key: 'restaurant', label: 'Restaurant / Cafe', desc: 'Tables, orders & menus', icon: UtensilsCrossed, example: 'a busy cafe' },
  { key: 'retail', label: 'Retail store', desc: 'Products, checkout & sales', icon: Store, example: 'a retail counter' },
  { key: 'grocery', label: 'Grocery / Supermarket', desc: 'Fast billing & stock', icon: ShoppingBasket, example: 'a neighborhood supermarket' },
  { key: 'salon', label: 'Salon / Wellness', desc: 'Appointments & services', icon: Scissors, example: 'a modern salon' },
  { key: 'services', label: 'Services', desc: 'Clients, jobs & invoices', icon: Briefcase, example: 'a service business' },
  { key: 'other', label: 'Something else', desc: 'We will adapt to you', icon: Building2, example: 'your business' },
]

const goals: { key: GoalKey; label: string; desc: string; icon: typeof Receipt }[] = [
  { key: 'billing', label: 'Faster billing', desc: 'Clean invoices and quick checkout', icon: Receipt },
  { key: 'inventory', label: 'Stock control', desc: 'Know what is in, low, or moving', icon: Package },
  { key: 'customers', label: 'Customer relationships', desc: 'Remember the people behind every sale', icon: Users },
  { key: 'insights', label: 'Business insights', desc: 'See what is working at a glance', icon: BarChart3 },
]

const sizes: { key: SizeKey; label: string; desc: string }[] = [
  { key: 'solo', label: 'Just me', desc: 'I run it myself' },
  { key: 'small', label: '2 - 5 people', desc: 'A small, tight team' },
  { key: 'growing', label: '6 - 20 people', desc: 'Growing and moving fast' },
  { key: 'multi', label: '20+ / multiple locations', desc: 'Built to scale' },
]

const workflowByBiz: Record<BizKey, { title: string; steps: { icon: typeof Receipt; label: string; note: string }[]; summary: string }> = {
  restaurant: {
    title: 'A smoother shift for your restaurant',
    summary: 'From the first order to the end-of-day total, everything stays in one flow.',
    steps: [
      { icon: UtensilsCrossed, label: 'Take the order', note: 'Table 4 - 2x Masala Dosa, 1x Filter Coffee' },
      { icon: Receipt, label: 'Bill in seconds', note: 'GST-ready invoice, sent or printed instantly' },
      { icon: Package, label: 'Stock updates itself', note: 'Ingredients auto-adjust after every order' },
      { icon: BarChart3, label: 'See the day clearly', note: 'Peak hours, best sellers, real revenue' },
    ],
  },
  retail: {
    title: 'A cleaner day at the counter',
    summary: 'Scan, bill, and track every sale without juggling tools.',
    steps: [
      { icon: Store, label: 'Add products to bill', note: 'Scan or search items in a tap' },
      { icon: Receipt, label: 'Checkout, your way', note: 'Cash, UPI, card - one smooth flow' },
      { icon: Package, label: 'Inventory stays accurate', note: 'Every sale updates stock in real time' },
      { icon: BarChart3, label: 'Know what sells', note: 'Top products and daily totals, always ready' },
    ],
  },
  grocery: {
    title: 'Built for the rush hour',
    summary: 'Fast billing and clear stock for a store that never slows down.',
    steps: [
      { icon: ShoppingBasket, label: 'Quick-scan billing', note: 'Handle queues with speedy, accurate checkout' },
      { icon: Receipt, label: 'Professional receipts', note: 'Clear bills your customers trust' },
      { icon: Package, label: 'Track fast-moving stock', note: 'Get low-stock signals before shelves go empty' },
      { icon: BarChart3, label: 'Margins at a glance', note: 'See what brings profit, day by day' },
    ],
  },
  salon: {
    title: 'A calmer day at your salon',
    summary: 'Services, clients, and billing - beautifully in sync.',
    steps: [
      { icon: Scissors, label: 'Book the appointment', note: 'Slots, stylists, and services in one view' },
      { icon: Users, label: 'Know your client', note: 'Preferences and visit history, ready at hello' },
      { icon: Receipt, label: 'Bill with ease', note: 'Services + products on one clean invoice' },
      { icon: BarChart3, label: 'Grow with insight', note: 'Top services, repeat clients, real growth' },
    ],
  },
  services: {
    title: 'Professional, from quote to paid',
    summary: 'Manage clients and invoices without the messy back-and-forth.',
    steps: [
      { icon: Briefcase, label: 'Capture the job', note: 'Client details and scope, neatly organized' },
      { icon: Receipt, label: 'Send a sharp invoice', note: 'Branded, clear, and easy to get paid' },
      { icon: Users, label: 'Track every client', note: 'History, notes, and balances in one place' },
      { icon: BarChart3, label: 'See your momentum', note: 'Revenue, pending payments, and trends' },
    ],
  },
  other: {
    title: 'A workflow that fits you',
    summary: 'NN BILL adapts to the way your business actually runs.',
    steps: [
      { icon: Sparkles, label: 'Set up your way', note: 'Shape the workspace around your workflow' },
      { icon: Receipt, label: 'Bill with confidence', note: 'Professional invoices, every time' },
      { icon: Package, label: 'Track what matters', note: 'Products, services, or stock - your call' },
      { icon: BarChart3, label: 'Decide with clarity', note: 'Simple insights that help you steer' },
    ],
  },
}

const ease = [0.22, 1, 0.36, 1] as const

export function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [biz, setBiz] = useState<BizKey | null>(null)
  const [pickedGoals, setPickedGoals] = useState<GoalKey[]>([])
  const [size, setSize] = useState<SizeKey | null>(null)
  const [dir, setDir] = useState(1)

  const name = useMemo(() => {
    try { return sessionStorage.getItem('nn_onboard_name') || 'there' } catch { return 'there' }
  }, [])
  const t = useMemo(() => copyForLanguage(getSelectedLanguage()), [])
  const o = useMemo(() => optionsForLanguage(getSelectedLanguage()), [])

  const total = 6
  const bizMeta = businessTypes.find((b) => b.key === biz) ?? businessTypes[5]
  const flow = workflowByBiz[biz ?? 'other']

  const canNext = () => {
    if (step === 1) return !!biz
    if (step === 2) return pickedGoals.length > 0
    if (step === 4) return !!size
    return true
  }

  const go = (next: number) => {
    setDir(next > step ? 1 : -1)
    setStep(Math.max(0, Math.min(total - 1, next)))
  }

  const toggleGoal = (k: GoalKey) => {
    setPickedGoals((g) => (g.includes(k) ? g.filter((x) => x !== k) : g.length < 3 ? [...g, k] : g))
  }

  const finish = () => {
    try { sessionStorage.setItem('nn_onboard_done', '1') } catch {}
    saveOnboardingProfile({ biz, goals: pickedGoals, size })
    goTo('/app/business-setup', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white font-body relative overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] right-[-5%] h-[40vw] w-[40vw] max-w-[560px] rounded-full bg-[#FFD600]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[30vw] w-[30vw] max-w-[420px] rounded-full bg-[#FFD600]/[0.04] blur-[100px]" />

      <header className="relative z-10 flex items-center justify-between px-5 sm:px-8 lg:px-12 h-[72px] border-b border-white/[0.06]">
        <button onClick={() => goTo('/')} aria-label="NN BILL home"><Logo className="h-9 sm:h-10" /></button>
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden sm:inline font-display text-[10px] tracking-[0.2em] text-white/35">{t.personalize}</span>
          <button onClick={finish} className="font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors">{t.skip}</button>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10">
        <div className="flex items-center justify-between gap-4 mb-3">
          <p className="font-display text-[10px] tracking-[0.22em] text-[#A3A3A3]">{t.step} <span className="text-[#FFD600]">{step + 1}</span> / {total}</p>
          <p className="font-display text-[10px] tracking-[0.18em] text-white/30">{Math.round(((step + 1) / total) * 100)}%</p>
        </div>
        <div className="h-[3px] w-full bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div className="h-full bg-[#FFD600] rounded-full" initial={false} animate={{ width: `${((step + 1) / total) * 100}%` }} transition={{ duration: 0.5, ease }} />
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 min-h-[calc(100vh-160px)] flex flex-col">
        <div className="flex-1">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.45, ease }}
            >
              {step === 0 && <StepWelcome name={name} onNext={() => go(1)} t={t} o={o} />}
              {step === 1 && <StepBusiness value={biz} onChange={setBiz} t={t} o={o} />}
              {step === 2 && <StepGoals value={pickedGoals} onToggle={toggleGoal} t={t} o={o} />}
              {step === 3 && <StepWorkflow flow={flow} bizKey={biz ?? 'other'} bizLabel={o.business[biz ?? 'other'].label} t={t} o={o} />}
              {step === 4 && <StepSize value={size} onChange={setSize} t={t} o={o} />}
              {step === 5 && <StepReady name={name} bizKey={biz ?? 'other'} goals={pickedGoals} size={size} onFinish={finish} t={t} o={o} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {step > 0 && (
          <div className="mt-10 sm:mt-14 flex items-center justify-between gap-4 pt-6 border-t border-white/[0.06]">
            <button onClick={() => go(step - 1)} className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-white transition-colors">
              <ArrowLeft size={14} /> {t.back}
            </button>
            {step < 5 ? (
              <button
                onClick={() => canNext() && go(step + 1)}
                disabled={!canNext()}
                className="group inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-35 disabled:hover:translate-y-0"
              >
                {t.continue} <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            ) : (
              <button onClick={finish} className="group inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-all duration-300 hover:-translate-y-0.5">
                {t.enterApp} <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
function StepWelcome({ name, onNext, t, o }: { name: string; onNext: () => void; t: OnboardingCopy; o: OptionLabels }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[60vh]">
      <div className="lg:col-span-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/20 bg-[#FFD600]/[0.06] px-3 py-1.5 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
          <span className="font-display text-[10px] tracking-[0.18em] text-[#FFD600] uppercase">{t.welcomeBadge}</span>
        </div>
        <h1 className="font-display font-bold leading-[0.9] tracking-[-0.045em] text-[clamp(40px,7vw,96px)]">
          <span className="block text-white">{t.welcomeTitle}</span>
          <span className="block text-[#FFD600]">{name.toUpperCase()}.</span>
        </h1>
        <p className="mt-7 max-w-[560px] text-[17px] sm:text-[19px] leading-[1.9] text-[#A3A3A3]">
          {t.welcomeDesc}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button onClick={onNext} className="group inline-flex items-center gap-3 bg-[#FFD600] px-8 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1">
            {t.letsPersonalize}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <span className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.16em] text-white/35"><Clock size={13} /> {t.takesUnderMinute}</span>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {t.perks.map((perk) => (
            <span key={perk} className="inline-flex items-center gap-2 text-[13px] text-white/55">
              <span className="h-4 w-4 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center"><Check size={9} /></span>{perk}
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="relative mx-auto max-w-[420px]">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#FFD600]/10 to-transparent blur-2xl" />
          <div className="relative rounded-2xl border border-white/10 bg-[#111] p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-display text-[9px] tracking-[0.18em] text-white/35">{t.yourWorkspace}</p>
                <p className="font-display text-[18px] font-bold text-white mt-1">{t.goodMorning} {name}</p>
              </div>
              <span className="h-10 w-10 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center font-display text-[13px] font-bold">{name.charAt(0).toUpperCase()}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[{ l: t.todaysSales, v: '₹12,480', c: true }, { l: t.billsMade, v: '24', c: false }].map((s) => (
                <div key={s.l} className="rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-4">
                  <p className="text-[9px] tracking-[0.12em] text-white/35 font-display uppercase">{s.l}</p>
                  <p className={`mt-2 font-display text-[22px] font-bold ${s.c ? 'text-[#FFD600]' : 'text-white'}`}>{s.v}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[9px] tracking-[0.12em] text-white/35 font-display uppercase">{t.thisWeek}</p>
                <span className="text-[10px] text-[#FFD600]">+24%</span>
              </div>
              <div className="flex items-end gap-2 h-[56px]">
                {[30, 45, 38, 60, 52, 74, 92].map((v, i) => (
                  <div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${v}%`, background: i === 6 ? '#FFD600' : 'rgba(255,255,255,0.1)' }} />
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-white/45">
              <Sparkles size={13} className="text-[#FFD600]" />
              <span>{t.previewLine}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
function StepBusiness({ value, onChange, t, o }: { value: BizKey | null; onChange: (v: BizKey) => void; t: OnboardingCopy; o: OptionLabels }) {
  return (
    <div>
      <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-4">{t.yourBusiness}</p>
      <h2 className="font-display font-bold leading-[0.95] tracking-[-0.035em] text-[clamp(32px,5.5vw,68px)] text-white max-w-[820px]">
        {t.businessTitle}
      </h2>
      <p className="mt-5 max-w-[620px] text-[16px] sm:text-[17px] leading-[1.9] text-[#A3A3A3]">
        {t.businessDesc}
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {businessTypes.map((b) => {
          const Icon = b.icon
          const active = value === b.key
          return (
            <button
              key={b.key}
              onClick={() => onChange(b.key)}
              className={`group relative text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${active ? 'border-[#FFD600] bg-[#FFD600]/[0.06] shadow-[0_0_0_1px_#FFD600]' : 'border-white/10 bg-[#111] hover:border-white/25 hover:-translate-y-0.5'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`h-11 w-11 rounded-xl flex items-center justify-center transition-colors ${active ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.06] text-[#FFD600]'}`}>
                  <Icon size={20} />
                </span>
                <span className={`h-5 w-5 rounded-full border flex items-center justify-center transition-all ${active ? 'border-[#FFD600] bg-[#FFD600] text-[#080808]' : 'border-white/20'}`}>
                  {active && <Check size={11} strokeWidth={3} />}
                </span>
              </div>
              <p className="mt-5 font-display text-[18px] font-bold tracking-[-0.01em] text-white">{o.business[b.key].label}</p>
              <p className="mt-1.5 text-[13px] leading-[1.7] text-[#A3A3A3]">{o.business[b.key].desc}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function StepGoals({ value, onToggle, t, o }: { value: GoalKey[]; onToggle: (k: GoalKey) => void; t: OnboardingCopy; o: OptionLabels }) {
  return (
    <div>
      <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-4">{t.yourPriorities}</p>
      <h2 className="font-display font-bold leading-[0.95] tracking-[-0.035em] text-[clamp(32px,5.5vw,68px)] text-white max-w-[860px]">
        {t.goalsTitle}
      </h2>
      <p className="mt-5 max-w-[620px] text-[16px] sm:text-[17px] leading-[1.9] text-[#A3A3A3]">
        {t.goalsDesc}
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[900px]">
        {goals.map((g) => {
          const Icon = g.icon
          const active = value.includes(g.key)
          return (
            <button
              key={g.key}
              onClick={() => onToggle(g.key)}
              className={`group flex items-start gap-4 text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${active ? 'border-[#FFD600] bg-[#FFD600]/[0.06] shadow-[0_0_0_1px_#FFD600]' : 'border-white/10 bg-[#111] hover:border-white/25'}`}
            >
              <span className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${active ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/[0.06] text-[#FFD600]'}`}>
                <Icon size={20} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display text-[18px] font-bold tracking-[-0.01em] text-white">{o.goals[g.key].label}</p>
                  <span className={`mt-1 h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${active ? 'border-[#FFD600] bg-[#FFD600] text-[#080808]' : 'border-white/20'}`}>
                    {active && <Check size={11} strokeWidth={3} />}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.7] text-[#A3A3A3]">{o.goals[g.key].desc}</p>
              </div>
            </button>
          )
        })}
      </div>
      <p className="mt-5 font-display text-[10px] tracking-[0.16em] text-white/30">{value.length}/3 {t.selected}</p>
    </div>
  )
}
function StepWorkflow({ flow, bizKey, bizLabel, t, o }: { flow: { title: string; steps: { icon: typeof Receipt; label: string; note: string }[]; summary: string }; bizKey: BizKey; bizLabel: string; t: OnboardingCopy; o: OptionLabels }) {
  const bizKeyForFlow = bizKey
  const stepLabels = o.workflowStepLabels[bizKeyForFlow]
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-5">
        <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-4">{t.yourWorkflow}</p>
        <h2 className="font-display font-bold leading-[0.95] tracking-[-0.035em] text-[clamp(32px,5vw,62px)] text-white">
          {o.workflowTitles[bizKeyForFlow]}
        </h2>
        <p className="mt-5 max-w-[480px] text-[16px] sm:text-[17px] leading-[1.9] text-[#A3A3A3]">
          {o.workflowSummaries[bizKeyForFlow]}
        </p>
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
          <span className="font-display text-[10px] tracking-[0.16em] text-white/60 uppercase">{t.tailoredFor} {bizLabel}</span>
        </div>

        <div className="mt-10 space-y-4 hidden lg:block">
          {[
            { icon: Zap, text: 'Fast to learn, effortless to use' },
            { icon: Shield, text: 'Clear records, every step of the way' },
            { icon: Sparkles, text: 'Adapts as your business grows' },
          ].map((p) => {
            const Icon = p.icon
            return (
              <div key={p.text} className="flex items-center gap-3 text-[14px] text-white/65">
                <span className="h-8 w-8 rounded-lg bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Icon size={15} /></span>
                {p.text}
              </div>
            )
          })}
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-7">
          <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/[0.06]">
            <div>
              <p className="font-display text-[9px] tracking-[0.18em] text-white/35 uppercase">{t.howItFlows}</p>
              <p className="font-display text-[16px] font-bold text-white mt-1">{t.aDayOn}</p>
            </div>
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#FFD600]/10 text-[#FFD600] font-display tracking-[0.1em]">{t.livePreview}</span>
          </div>

          <div className="space-y-0">
            {flow.steps.map((s, i) => {
              const Icon = s.icon
              const last = i === flow.steps.length - 1
              return (
                <div key={s.label} className="flex gap-4 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${last ? 'bg-[#FFD600] text-[#080808]' : 'bg-[#FFD600]/10 text-[#FFD600]'}`}>
                      <Icon size={18} />
                    </span>
                    {!last && <span className="w-px flex-1 bg-gradient-to-b from-[#FFD600]/30 to-white/10 my-1" />}
                  </div>
                  <div className={`pb-6 ${last ? 'pb-0' : ''} pt-1 min-w-0`}>
                    <div className="flex items-center gap-3">
                      <p className="font-display text-[15px] sm:text-[16px] font-bold text-white">{stepLabels[i] || s.label}</p>
                      <span className="font-display text-[9px] tracking-[0.14em] text-white/25">0{i + 1}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.75] text-[#A3A3A3]">{s.note}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[12px] text-white/50">
              <CheckCircle2 size={14} className="text-[#FFD600]" />
              <span>{t.allConnected}</span>
            </div>
            <span className="font-display text-[10px] tracking-[0.14em] text-[#FFD600]">NN BILL</span>
          </div>
        </div>
      </div>
    </div>
  )
}
function StepSize({ value, onChange, t, o }: { value: SizeKey | null; onChange: (v: SizeKey) => void; t: OnboardingCopy; o: OptionLabels }) {
  return (
    <div className="max-w-[900px]">
      <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-4">{t.yourTeam}</p>
      <h2 className="font-display font-bold leading-[0.95] tracking-[-0.035em] text-[clamp(32px,5.5vw,68px)] text-white">
        {t.sizeTitle}
      </h2>
      <p className="mt-5 max-w-[620px] text-[16px] sm:text-[17px] leading-[1.9] text-[#A3A3A3]">
        {t.sizeDesc}
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sizes.map((s) => {
          const active = value === s.key
          return (
            <button
              key={s.key}
              onClick={() => onChange(s.key)}
              className={`group flex items-center justify-between gap-4 text-left rounded-2xl border p-6 transition-all duration-300 ${active ? 'border-[#FFD600] bg-[#FFD600]/[0.06] shadow-[0_0_0_1px_#FFD600]' : 'border-white/10 bg-[#111] hover:border-white/25 hover:-translate-y-0.5'}`}
            >
              <div>
                <p className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.01em] text-white">{o.sizes[s.key].label}</p>
                <p className="mt-1.5 text-[13px] leading-[1.7] text-[#A3A3A3]">{o.sizes[s.key].desc}</p>
              </div>
              <span className={`h-6 w-6 rounded-full border flex items-center justify-center shrink-0 transition-all ${active ? 'border-[#FFD600] bg-[#FFD600] text-[#080808]' : 'border-white/20'}`}>
                {active && <Check size={12} strokeWidth={3} />}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6 flex items-start gap-4">
        <span className="h-10 w-10 rounded-xl bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Sparkles size={18} /></span>
        <div>
          <p className="font-display text-[14px] font-bold text-white">{t.builtToGrow}</p>
          <p className="mt-1 text-[13px] leading-[1.8] text-[#A3A3A3]">{t.builtToGrowDesc}</p>
        </div>
      </div>
    </div>
  )
}

function StepReady({ name, bizKey, goals, size, onFinish, t, o }: { name: string; bizKey: BizKey; goals: GoalKey[]; size: SizeKey | null; onFinish: () => void; t: OnboardingCopy; o: OptionLabels }) {
  const goalLabels = o.goalSummary
  const sizeLabels = o.sizeSummary
  const picks = goals.length ? goals.map((g) => goalLabels[g]) : [t.adaptsToYou]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[55vh]">
      <div className="lg:col-span-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/20 bg-[#FFD600]/[0.06] px-3 py-1.5 mb-8">
          <CheckCircle2 size={14} className="text-[#FFD600]" />
          <span className="font-display text-[10px] tracking-[0.18em] text-[#FFD600] uppercase">{t.readyBadge}</span>
        </div>
        <h2 className="font-display font-bold leading-[0.9] tracking-[-0.045em] text-[clamp(38px,6.5vw,90px)]">
          <span className="block text-white">{t.allSet}</span>
          <span className="block text-[#FFD600]">{name.toUpperCase()}.</span>
        </h2>
        <p className="mt-7 max-w-[560px] text-[17px] sm:text-[18px] leading-[1.9] text-[#A3A3A3]">
          {t.readyDesc}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/30 bg-[#FFD600]/[0.08] px-4 py-2 font-display text-[11px] tracking-[0.06em] text-[#FFD600]">
            <Store size={13} /> {o.business[bizKey].label}
          </span>
          {picks.map((p) => (
            <span key={p} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-display text-[11px] tracking-[0.04em] text-white/80">
              <Check size={12} className="text-[#FFD600]" /> {p}
            </span>
          ))}
          {size && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-display text-[11px] tracking-[0.04em] text-white/80">
              <Users size={12} className="text-[#FFD600]" /> {sizeLabels[size]}
            </span>
          )}
        </div>

        <div className="mt-10">
          <button onClick={onFinish} className="group inline-flex items-center gap-3 bg-[#FFD600] px-8 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1">
            {t.goToWorkspace}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p className="mt-4 text-[12px] text-[#777]">{t.previewNote}</p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-white/10 bg-[#111] p-6 sm:p-7">
          <p className="font-display text-[9px] tracking-[0.18em] text-white/35 uppercase mb-5">{t.yourSetup}</p>
          <div className="space-y-4">
            {[
              { label: t.businessType, value: o.business[bizKey].label, done: true },
              { label: t.focusAreas, value: picks.join(', '), done: true },
              { label: t.teamSize, value: size ? sizeLabels[size] : t.setLater, done: !!size },
              { label: t.workspace, value: t.readyToExplore, done: true },
            ].map((row) => (
              <div key={row.label} className="flex items-start justify-between gap-4 py-3 border-b border-white/[0.05] last:border-0 last:pb-0">
                <div>
                  <p className="text-[12px] text-white/40">{row.label}</p>
                  <p className="mt-1 text-[14px] text-white font-medium">{row.value}</p>
                </div>
                <span className={`mt-1 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${row.done ? 'bg-[#FFD600]/15 text-[#FFD600]' : 'bg-white/[0.06] text-white/30'}`}>
                  <Check size={11} />
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-[#0A0A0A] border border-[#FFD600]/15 p-4 flex items-center gap-3">
            <span className="h-9 w-9 rounded-lg bg-[#FFD600] text-[#080808] flex items-center justify-center shrink-0"><Sparkles size={16} /></span>
            <p className="text-[13px] leading-[1.7] text-[#D4D4D4]"><span className="text-white font-medium">NN BILL adapts to you.</span> Change any of this anytime.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
