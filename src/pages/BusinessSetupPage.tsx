import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Camera, Check, Globe, ShieldCheck, Sparkles, Trash2, Upload } from 'lucide-react'
import { Logo } from '../components/Logo'
import { goTo } from '../data/routes'
import { getSelectedLanguage } from './LanguageSelectPage'
import { appCopyForLanguage } from '../data/i18nApp'
import { getOnboardingProfile, saveBusinessProfile, type BizKey, type BusinessProfile } from '../data/appStore'
import { optionsForLanguage } from '../data/i18nOptions'

function inputCls() {
  return 'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 focus:border-[#FFD600] focus:outline-none transition-colors'
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-display text-[10px] tracking-[0.16em] text-[#A3A3A3] mb-2 uppercase">{label}</label>
      {children}
    </div>
  )
}

export function BusinessSetupPage() {
  const c = useMemo(() => appCopyForLanguage(getSelectedLanguage()).setup, [])
  const dc = useMemo(() => appCopyForLanguage(getSelectedLanguage()).dashboard, [])
  const o = useMemo(() => optionsForLanguage(getSelectedLanguage()), [])
  const savedOnboard = useMemo(() => getOnboardingProfile(), [])
  const fileRef = useRef<HTMLInputElement>(null)

  const [businessName, setBusinessName] = useState('')
  const [ownerName, setOwnerName] = useState(() => {
    try { return sessionStorage.getItem('nn_onboard_name') || '' } catch { return '' }
  })
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState(() => {
    try { return sessionStorage.getItem('nn_onboard_email') || '' } catch { return '' }
  })
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [gstin, setGstin] = useState('')
  const [biz, setBiz] = useState<BizKey>(savedOnboard?.biz ?? 'other')
  const [logoDataUrl, setLogoDataUrl] = useState('')
  const [error, setError] = useState('')

  const displayName = businessName.trim() || 'Your Business'
  const initial = displayName.trim().charAt(0).toUpperCase() || 'N'
  const bizLabels = o.business

  const handleLogo = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => { if (typeof reader.result === 'string') setLogoDataUrl(reader.result) }
    reader.readAsDataURL(file)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (businessName.trim().length < 2) {
      setError(c.nameError)
      return
    }
    const profile: BusinessProfile = {
      businessName: businessName.trim(),
      ownerName: ownerName.trim() || 'there',
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      gstin: gstin.trim().toUpperCase(),
      biz,
      logoDataUrl,
      createdAt: new Date().toISOString(),
    }
    saveBusinessProfile(profile)
    goTo('/app/dashboard', { replace: true })
  }

  return (
    <div className="min-h-[100svh] bg-[#080808] text-white font-body relative overflow-x-hidden">
      <div className="pointer-events-none absolute top-[-12%] right-[-8%] h-[420px] w-[420px] rounded-full bg-[#FFD600]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-14%] left-[-10%] h-[360px] w-[360px] rounded-full bg-[#FFD600]/[0.04] blur-[110px]" />

      <header className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 h-[72px] border-b border-white/[0.06]">
        <button onClick={() => goTo('/app/onboarding', { replace: true })} className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors">
          <ArrowRight size={14} className="rotate-180" /> BACK
        </button>
        <Logo className="h-9" />
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
          <Globe size={12} className="text-[#FFD600]" />
          <span className="font-display text-[9px] tracking-[0.16em] text-white/60 uppercase">{getSelectedLanguage()}</span>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12 py-9 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/40 bg-[#FFD600]/10 px-3 py-1.5 mb-6">
                <Sparkles size={12} className="text-[#FFD600]" />
                <span className="font-display text-[10px] tracking-[0.18em] uppercase text-[#FFD600]">{c.badge}</span>
              </div>
              <p className="font-display text-[10px] tracking-[0.22em] text-white/35 mb-3">{c.step}</p>
              <h1 className="font-display font-bold leading-[0.95] tracking-[-0.04em] text-[clamp(36px,6vw,68px)] text-white mb-4">{c.title}</h1>
              <p className="text-[15px] leading-[1.85] text-[#A3A3A3] max-w-[540px]">{c.subtitle}</p>
            </motion.div>

            <form onSubmit={submit} className="mt-9 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label={c.businessName}>
                  <input value={businessName} onChange={(e) => { setBusinessName(e.target.value); setError('') }} placeholder={c.businessNamePh} className={inputCls()} autoFocus />
                </Field>
                <Field label={c.ownerName}>
                  <input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} placeholder={c.ownerNamePh} className={inputCls()} />
                </Field>
              </div>
              {error && <p className="text-[12px] text-[#FF8A8A] -mt-2">{error}</p>}

              <Field label={c.businessType}>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(bizLabels) as BizKey[]).map((k) => {
                    const active = biz === k
                    return (
                      <button key={k} type="button" onClick={() => setBiz(k)}
                        className={`px-4 py-2.5 rounded-xl border font-display text-[12px] font-medium transition-all ${active ? 'bg-[#FFD600] border-[#FFD600] text-[#080808]' : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25'}`}>
                        {bizLabels[k].label}
                      </button>
                    )
                  })}
                </div>
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label={c.phone}>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={c.phonePh} type="tel" className={inputCls()} />
                </Field>
                <Field label={c.email}>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.emailPh} type="email" className={inputCls()} />
                </Field>
                <Field label={c.city}>
                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={c.cityPh} className={inputCls()} />
                </Field>
                <Field label={c.gstin}>
                  <input value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder={c.gstinPh} className={inputCls()} />
                </Field>
              </div>

              <Field label={c.address}>
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={c.addressPh} className={inputCls()} />
              </Field>

              <Field label={c.logo}>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleLogo(e.target.files?.[0])} />
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-2xl border-2 border-dashed border-[#FFD600]/60 bg-[#FFD600]/[0.08] p-4 hover:bg-[#FFD600]/[0.13] transition-colors">
                  {logoDataUrl && (
                    <div className="h-14 w-14 rounded-xl overflow-hidden bg-[#FFD600] shrink-0 flex items-center justify-center font-display text-[22px] font-bold text-[#080808]">
                      <img src={logoDataUrl} alt="logo" className="h-full w-full object-cover" />
                    </div>
                  )}
                  <button type="button" onClick={() => fileRef.current?.click()} className="flex-1 flex items-center gap-3 text-left">
                    <span className="h-11 w-11 rounded-xl bg-[#FFD600] text-[#080808] flex items-center justify-center shrink-0">
                      {logoDataUrl ? <Camera size={19} /> : <Upload size={19} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[13px] font-bold tracking-[0.04em] text-white">{c.uploadLogo}</span>
                      <span className="block text-[11px] text-white/50 mt-0.5">PNG / JPG · {c.logo}</span>
                    </span>
                  </button>
                  {logoDataUrl && (
                    <button type="button" onClick={() => setLogoDataUrl('')} aria-label={c.remove} className="self-end sm:self-center inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-[11px] text-white/60 hover:text-white transition-colors">
                      <Trash2 size={14} /> {c.remove}
                    </button>
                  )}
                </div>
              </Field>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <button type="submit" className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl px-8 py-4 font-display text-[12px] font-bold tracking-[0.14em] text-[#080808] transition-transform duration-300 hover:-translate-y-0.5 shadow-[0_12px_36px_rgba(255,214,0,0.18)] bg-[#FFD600]">
                  {c.saveContinue}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button type="button" onClick={() => goTo('/app/dashboard', { replace: true })} className="font-display text-[11px] tracking-[0.12em] text-white/40 hover:text-white/70 transition-colors">
                  {c.skip}
                </button>
              </div>
              <p className="text-[11px] text-white/30 flex items-center gap-2"><ShieldCheck size={13} /> {c.localNote}</p>
            </form>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-10">
            <p className="font-display text-[10px] tracking-[0.22em] text-white/35 mb-4">{c.previewTag}</p>
            <div className="rounded-[24px] border border-white/10 bg-[#111] p-1.5 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              <div className="rounded-[18px] overflow-hidden bg-[#0D0D0D] text-white border border-white/[0.06]">
                <div className="bg-[#080808] text-white px-6 py-5 flex items-center justify-between border-b border-white/[0.07]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden font-display text-[18px] font-bold text-[#080808] bg-[#FFD600]">
                      {logoDataUrl ? <img src={logoDataUrl} alt="logo" className="h-full w-full object-cover" /> : initial}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-[16px] font-bold truncate">{displayName}</p>
                      <p className="text-[11px] text-white/50 truncate">{bizLabels[biz].label}</p>
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full shrink-0 bg-[#FFD600]" />
                </div>
                <div className="p-6">
                  <div className="rounded-2xl bg-[#141414] border border-white/[0.08] p-5">
                    <p className="font-display text-[9px] tracking-[0.18em] text-white/40 uppercase">{c.preview}</p>
                    <p className="mt-3 font-display text-[28px] font-bold tracking-[-0.03em]">₹12,480</p>
                    <p className="mt-1 text-[12px] text-[#5EE3A8] font-medium">+18.4% {dc.vsYesterday}</p>
                    <div className="mt-5 flex items-end gap-2 h-[70px]">
                      {[38, 52, 44, 78, 62, 90, 72].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-[4px]" style={{ height: `${h}%`, background: i === 5 ? '#FFD600' : 'rgba(255,255,255,0.14)' }} />
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-[#141414] border border-white/[0.08] px-4 py-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Building2 size={15} className="shrink-0 text-[#FFD600]" />
                      <span className="text-[12px] text-white/60 truncate">{city || ownerName || displayName}</span>
                    </div>
                    <span className="font-display text-[9px] tracking-[0.14em] text-white/35 shrink-0">NN BILL</span>
                  </div>
                  <div className="mt-4 rounded-2xl py-3.5 text-center font-display text-[11px] font-bold tracking-[0.14em] text-[#080808] bg-[#FFD600]">
                    + {dc.newBill}
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[12px] text-white/40"><Check size={14} className="text-[#FFD600]" /> {c.ready}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
