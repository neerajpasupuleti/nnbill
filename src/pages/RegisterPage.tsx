import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, CheckCircle2 } from 'lucide-react'
import { Logo } from '../components/Logo'
import { goTo, goBack } from '../data/routes'

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirm?: string }>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 8) next.password = 'Use at least 8 characters.'
    if (confirm !== password) next.confirm = 'Passwords do not match.'
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus('loading')
    window.setTimeout(() => {
      sessionStorage.setItem('nn_onboard_name', name.trim().split(/\s+/)[0] || 'there')
      sessionStorage.setItem('nn_onboard_email', email.trim())
      goTo('/app/language', { replace: true })
    }, 700)
  }

  const form = (
    <>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/20 bg-[#FFD600]/[0.06] px-3 py-1.5 mb-6 lg:hidden">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
        <span className="font-display text-[10px] tracking-[0.18em] text-[#FFD600] uppercase">Join early access</span>
      </div>

      <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-4">GET STARTED</p>
      <h2 className="font-display text-[34px] sm:text-[42px] font-bold tracking-[-0.03em] text-white leading-[1.05] lg:leading-tight">Create your NN BILL account</h2>
      <p className="mt-3 text-[15px] leading-[1.8] text-[#A3A3A3]">A smarter way to run your business starts here.</p>

      <div className="mt-8 flex p-1 rounded-2xl bg-white/[0.04] border border-white/10 lg:hidden">
        <button type="button" onClick={() => goTo('/app/login', { replace: true })} className="flex-1 rounded-xl text-[#A3A3A3] hover:text-white py-3 font-display text-[11px] font-bold tracking-[0.14em] transition-colors">SIGN IN</button>
        <button type="button" className="flex-1 rounded-xl bg-[#FFD600] text-[#080808] py-3 font-display text-[11px] font-bold tracking-[0.14em]">CREATE ACCOUNT</button>
      </div>

      {status === 'done' ? (
        <div className="mt-8 bg-[#111] border border-white/10 rounded-2xl lg:rounded-none p-6 sm:p-8">
          <div className="h-12 w-12 rounded-full bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center mb-4"><CheckCircle2 size={24} /></div>
          <h3 className="font-display text-[24px] font-bold text-white">Account preview ready</h3>
          <p className="mt-3 text-[14px] leading-[1.8] text-[#A3A3A3]">
            This is a frontend preview. Account creation is not connected yet — no data was sent or stored.
          </p>
          <button onClick={() => goTo('/app/login', { replace: true })} className="mt-6 inline-flex items-center gap-2 font-display text-[12px] font-bold tracking-[0.14em] text-[#FFD600] hover:underline underline-offset-4">
            Continue to sign in <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7 lg:mt-10 space-y-4 lg:space-y-5" noValidate>
          <Field label="Full name" id="reg-name" error={errors.name}>
            <input id="reg-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Your full name" className={inputCls(!!errors.name)} />
          </Field>
          <Field label="Email address" id="reg-email" error={errors.email}>
            <input id="reg-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com" className={inputCls(!!errors.email)} />
          </Field>
          <Field label="Password" id="reg-password" error={errors.password}>
            <div className="relative">
              <input id="reg-password" type={showPw ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password" className={inputCls(!!errors.password) + ' pr-12'} />
              <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white/70" aria-label={showPw ? 'Hide password' : 'Show password'}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </Field>
          <Field label="Confirm password" id="reg-confirm" error={errors.confirm}>
            <input id="reg-confirm" type={showPw ? 'text' : 'password'} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm your password" className={inputCls(!!errors.confirm)} />
          </Field>

          <button type="submit" disabled={status === 'loading'}
            className="group w-full inline-flex items-center justify-center gap-3 bg-[#FFD600] px-6 py-4 rounded-xl lg:rounded-none font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-0.5 lg:hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 mt-2 shadow-[0_8px_30px_rgba(255,214,0,0.18)] lg:shadow-none">
            {status === 'loading' ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            {status !== 'loading' && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
          </button>
        </form>
      )}

      <p className="mt-7 lg:mt-8 text-[14px] text-[#A3A3A3] text-center lg:text-left">
        Already have an account?{' '}
        <button onClick={() => goTo('/app/login', { replace: true })} className="text-[#FFD600] hover:underline underline-offset-4 font-medium">Sign in</button>
      </p>
      <p className="mt-6 lg:mt-8 text-[11px] leading-[1.7] text-[#666] text-center lg:text-left">Frontend preview only. No account is created and no data is stored.</p>
    </>
  )

  return (
    <div className="min-h-screen bg-[#080808] text-white font-body">
      {/* Mobile */}
      <div className="lg:hidden min-h-screen">
        <div className="relative aspect-video overflow-hidden bg-[#111]">
          <img src="/assets/signupbanner.png" alt="NN BILL early access" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="px-5 sm:px-8 py-7 pb-12">
          <div className="w-full max-w-[460px] mx-auto">{form}</div>
        </div>
      </div>

      {/* Desktop (original) */}
      <div className="hidden lg:grid min-h-screen grid-cols-2">
        <div className="relative flex flex-col justify-between p-12 xl:p-16 border-r border-white/10 overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#FFD600]/[0.07] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-[#FFD600]/[0.05] blur-[100px]" />
          <button onClick={() => goTo('/')} className="relative self-start" aria-label="NN BILL home"><Logo className="h-14" /></button>
          <div className="relative max-w-[560px]">
            <p className="section-label text-[#A3A3A3] mb-8">EARLY ACCESS</p>
            <h1 className="font-display font-bold leading-[0.92] tracking-[-0.04em] text-[clamp(40px,4.6vw,76px)]">
              <span className="block text-white">YOUR NEXT</span>
              <span className="block text-white">BUSINESS</span>
              <span className="block text-[#FFD600]">PLATFORM.</span>
            </h1>
            <p className="mt-8 text-[17px] leading-[1.9] text-[#A3A3A3] max-w-[440px]">
              Create your NN BILL account and be ready for a smarter way to manage billing, customers, stock, and growth.
            </p>
            <div className="mt-10 space-y-3">
              {['Smart billing & invoices', 'Inventory and customer tracking', 'Business insights that matter'].map((t) => (
                <div key={t} className="flex items-center gap-3 text-[14px] text-white/75">
                  <span className="h-5 w-5 rounded-full bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center shrink-0"><CheckCircle2 size={12} /></span>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <p className="relative font-display text-[10px] tracking-[0.2em] text-white/30 uppercase">Built for every business</p>
        </div>

        <div className="flex flex-col min-h-screen">
          <div className="flex items-center justify-between p-10">
            <button onClick={() => goTo('/')} className="invisible" aria-label="NN BILL home"><Logo className="h-10" /></button>
            <button onClick={() => goBack('/early-access')} className="font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors">Back to preview</button>
          </div>
          <div className="flex-1 flex items-center justify-center px-8 pb-12">
            <div className="w-full max-w-[440px]">{form}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] mb-2 uppercase">{label}</label>
      {children}
      {error && <p className="mt-2 text-[12px] text-[#FF8A8A]">{error}</p>}
    </div>
  )
}

function inputCls(error: boolean) {
  return `w-full bg-[#121212] lg:bg-[#141414] border ${error ? 'border-[#FF8A8A]/60' : 'border-white/10'} rounded-xl lg:rounded-none px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 focus:border-[#FFD600] focus:outline-none transition-colors`
}
