import { useEffect, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Sparkles, Receipt, Package, Users, BarChart3, ChevronRight, Download, CheckCircle2, Smartphone, Share, PlusSquare, MoreVertical, UserPlus, LogIn, ArrowLeft } from 'lucide-react'
import { Logo } from '../components/Logo'
import { PhoneAppPreview } from '../components/phone/PhoneAppPreview'
import { goTo } from '../data/routes'
import { partners } from '../data/site'
import { canPromptInstall, isIos, isSafari, isStandalone, requestInstall, subscribeInstallState } from '../data/pwa'

const easeOut = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: d, ease: easeOut } }),
}

function useInstallAvailable() {
  return useSyncExternalStore(subscribeInstallState, () => canPromptInstall(), () => false)
}

function PreviewNav({ isApp }: { isApp: boolean }) {
  if (isApp) return null
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0B]/92 backdrop-blur-md border-b border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <button onClick={() => goTo('/')} className="flex items-center gap-3 group" aria-label="Back to NN BILL home">
          <Logo className="h-10 sm:h-11" />
        </button>
        <div className="flex items-center gap-3 sm:gap-5">
          <button onClick={() => goTo('/')} className="hidden sm:inline font-display text-[11px] tracking-[0.16em] text-[#A3A3A3] hover:text-white transition-colors">HOME</button>
          <button
            onClick={() => { const el = document.getElementById('get-the-app'); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
            className="inline-flex items-center gap-2 bg-[#FFD600] px-4 sm:px-5 py-3 font-display text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[#080808] hover:-translate-y-0.5 transition-transform"
          >
            GET EARLY ACCESS
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </header>
  )
}

export function EarlyAccessPage() {
  const installAvailable = useInstallAvailable()
  const [installed, setInstalled] = useState(() => isStandalone())
  const [installMsg, setInstallMsg] = useState<{ kind: 'success' | 'info' | 'guide'; text: string } | null>(null)
  const [showGuide, setShowGuide] = useState(false)
  const [busy, setBusy] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const appView = installed

  useEffect(() => {
    const onInstalled = () => { setInstalled(true); setInstallMsg({ kind: 'success', text: 'NN BILL was installed successfully. You can launch it from your home screen or apps.' }) }
    const mq = window.matchMedia('(display-mode: standalone)')
    const onChange = () => { if (isStandalone()) setInstalled(true) }
    window.addEventListener('appinstalled', onInstalled)
    mq.addEventListener?.('change', onChange)
    return () => { window.removeEventListener('appinstalled', onInstalled); mq.removeEventListener?.('change', onChange) }
  }, [])

  const handleGetApp = async () => {
    if (busy) return
    setInstallMsg(null)
    if (isStandalone() || installed) {
      setInstallMsg({ kind: 'info', text: 'NN BILL is already installed on this device.' })
      goTo('/early-access')
      return
    }
    if (canPromptInstall()) {
      setBusy(true)
      try {
        const outcome = await requestInstall()
        if (outcome === 'accepted') {
          setInstalled(true)
          setInstallMsg({ kind: 'success', text: 'NN BILL was installed successfully. You can launch it from your home screen or apps.' })
        } else if (outcome === 'dismissed') {
          setInstallMsg({ kind: 'info', text: 'Installation was dismissed. You can install NN BILL anytime from this page.' })
        } else if (outcome === 'already-installed') {
          setInstalled(true)
          setInstallMsg({ kind: 'info', text: 'NN BILL is already installed on this device.' })
        } else {
          setShowGuide(true)
        }
      } finally {
        setBusy(false)
      }
      return
    }
    setShowGuide(true)
  }

  const ios = typeof window !== 'undefined' && isIos()
  const safari = typeof window !== 'undefined' && isSafari()

  return (
    <div className={`bg-[#080808] text-white font-body overflow-x-hidden ${appView ? 'h-[100svh] overflow-hidden' : 'min-h-screen'}`}>
      <PreviewNav isApp={appView} />

      {/* HERO */}
      <section className={`relative overflow-hidden grain ${appView ? 'h-[100svh] pt-[max(14px,env(safe-area-inset-top))] pb-[max(14px,env(safe-area-inset-bottom))]' : 'pt-[92px] sm:pt-[128px] lg:pt-[140px] pb-10 sm:pb-20 lg:pb-24'}`}>
        <div className="pointer-events-none absolute top-[-8%] right-[-10%] h-[55vw] w-[55vw] max-h-[760px] max-w-[760px] rounded-full bg-[#FFD600] opacity-[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[5%] left-[-10%] h-[30vw] w-[30vw] max-w-[420px] rounded-full bg-[#FFD600] opacity-[0.04] blur-[100px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD600]/30 to-transparent" />

        <div className={`mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 ${appView ? 'h-full' : ''}`}>
          {appView ? (
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[420px] flex-col items-center justify-between">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: easeOut }} className="pt-2 text-center">
                <p className="font-display text-[clamp(20px,5.8vw,30px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
                  <span className="block">Welcome to India&apos;s</span>
                  <span className="mt-1 flex items-center justify-center gap-2">
                    <span>Last Startup App</span>
                    <svg aria-label="love" viewBox="0 0 24 24" className="h-[1.05em] w-[1.05em] shrink-0 fill-[#E53935]" role="img">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </span>
                </p>
              </motion.div>

              <motion.div
                id="app-preview"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex min-h-0 w-full flex-1 items-center justify-center py-3"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[260px] w-[260px] rounded-full bg-[#FFD600]/[0.05] blur-2xl pointer-events-none" />
                <div className="origin-center scale-[0.8] min-[390px]:scale-[0.86] min-[430px]:scale-[0.92]">
                  <PhoneAppPreview compact autoDemo />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease: easeOut }} className="w-full pt-1">
                <button
                  onClick={() => setShowWelcome(true)}
                  className="group w-full inline-flex items-center justify-center gap-3 bg-[#FFD600] px-6 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 active:scale-[0.99]"
                >
                  GET STARTED
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              <AnimatePresence>
                {showWelcome && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center"
                  >
                    <button aria-label="Close" onClick={() => setShowWelcome(false)} className="absolute inset-0 bg-black/70 backdrop-blur-[6px]" />
                    <motion.div
                      initial={{ y: 40, opacity: 0, scale: 0.98 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 24, opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full sm:max-w-[440px] sm:mx-5 bg-[#111111] border border-white/10 rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-[0_24px_90px_rgba(0,0,0,0.65)]"
                    >
                      <div className="pointer-events-none absolute -top-24 right-[-40px] h-56 w-56 rounded-full bg-[#FFD600]/20 blur-3xl" />
                      <div className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-[#FFD600]/10 blur-3xl" />
                      <div className="relative p-6 sm:p-7">
                        <div className="flex items-center justify-between mb-5">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/25 bg-[#FFD600]/[0.08] px-3 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
                            <span className="font-display text-[9px] tracking-[0.18em] text-[#FFD600] uppercase">NN BILL</span>
                          </span>
                          <button onClick={() => setShowWelcome(false)} className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-white/[0.05] text-white/60 hover:text-white">
                            <ArrowLeft size={16} />
                          </button>
                        </div>

                        <p className="font-display text-[11px] tracking-[0.22em] text-[#A3A3A3] mb-3">LET&apos;S GET STARTED</p>
                        <h3 className="font-display text-[30px] sm:text-[34px] font-bold leading-[1.05] tracking-[-0.03em] text-white">
                          Welcome to
                          <span className="block text-[#FFD600]">NN BILL.</span>
                        </h3>
                        <p className="mt-3 text-[14px] leading-[1.8] text-[#A3A3A3] max-w-[320px]">
                          Choose how you want to continue. It only takes a moment.
                        </p>

                        <div className="mt-7 space-y-3">
                          <button
                            onClick={() => goTo('/app/register')}
                            className="group w-full flex items-center gap-4 rounded-2xl bg-[#FFD600] px-4 py-4 text-left text-[#080808] transition-transform duration-200 active:scale-[0.99]"
                          >
                            <span className="h-11 w-11 rounded-xl bg-[#080808]/10 flex items-center justify-center shrink-0">
                              <UserPlus size={20} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-[14px] font-bold tracking-[0.01em]">I&apos;m a new user</span>
                              <span className="block mt-0.5 text-[12px] text-[#080808]/70">Create an account and get started</span>
                            </span>
                            <ArrowRight size={18} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>

                          <button
                            onClick={() => goTo('/app/login')}
                            className="group w-full flex items-center gap-4 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-4 text-left text-white hover:border-[#FFD600]/35 hover:bg-white/[0.06] transition-all duration-200 active:scale-[0.99]"
                          >
                            <span className="h-11 w-11 rounded-xl bg-[#FFD600]/12 text-[#FFD600] flex items-center justify-center shrink-0">
                              <LogIn size={20} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-[14px] font-bold tracking-[0.01em]">I&apos;m an existing user</span>
                              <span className="block mt-0.5 text-[12px] text-[#A3A3A3]">Sign in to your account</span>
                            </span>
                            <ArrowRight size={18} className="shrink-0 text-white/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#FFD600]" />
                          </button>
                        </div>

                        <p className="mt-6 text-center text-[11px] leading-[1.7] text-[#777]">
                          By continuing, you agree to use NN BILL responsibly.
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            <div className="hidden lg:block lg:col-span-7 relative z-10">
              <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.05} className="section-label text-[#A3A3A3] mb-8">
                NN BILL Application Preview
              </motion.p>

              <div className="overflow-hidden">
                <motion.h1 initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(44px,8.5vw,132px)] text-white">
                  YOUR BUSINESS.
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1 initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(44px,8.5vw,132px)] text-[#FFD600]">
                  ONE SMARTER
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1 initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(44px,8.5vw,132px)] text-white">
                  PLATFORM.
                </motion.h1>
              </div>

              <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.55}
                className="mt-8 sm:mt-10 max-w-[640px] text-[16px] sm:text-[18px] leading-[1.9] text-[#A3A3A3]">
                Experience a smarter way to manage your business. Explore the NN Bill application, designed to bring
                <span className="text-white"> billing, inventory, customers and business insights</span> together.
              </motion.p>

              <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.7} className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => { const el = document.getElementById('app-preview'); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
                  className="group inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1"
                >
                  EXPLORE THE APP
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => { const el = document.getElementById('get-the-app'); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
                  className="group inline-flex items-center gap-3 border border-white/25 px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-white transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600]"
                >
                  GET EARLY ACCESS
                  <span className="inline-block h-px w-5 bg-current transition-all duration-300 group-hover:w-7" />
                </button>
              </motion.div>

              <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.9} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                <span className="inline-flex items-center gap-3 font-display text-[10px] tracking-[0.22em] text-[#A3A3A3]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFD600] opacity-60 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD600]" />
                  </span>
                  APPLICATION PREVIEW - IN DEVELOPMENT
                </span>
                <span className="hidden sm:inline text-white/15">|</span>
                <span className="font-display text-[10px] tracking-[0.2em] text-white/35">BUILT FOR EVERY BUSINESS</span>
              </motion.div>
            </div>

            <motion.div
              id="app-preview"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-white/[0.05] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] rounded-full bg-[#FFD600]/[0.05] blur-2xl pointer-events-none" />
              <div className="relative">
                <div className="absolute -left-4 sm:-left-10 top-16 hidden sm:flex items-center gap-2 bg-[#141414]/95 backdrop-blur border border-white/10 px-3 py-2 shadow-xl">
                  <span className="h-6 w-6 rounded-full bg-[#FFD600]/15 text-[#FFD600] flex items-center justify-center"><Sparkles size={12} /></span>
                  <span className="font-display text-[10px] tracking-[0.06em] text-white/80">Live dashboard</span>
                </div>
                <div className="absolute -right-2 sm:-right-8 bottom-28 hidden sm:flex items-center gap-2 bg-[#141414]/95 backdrop-blur border border-white/10 px-3 py-2 shadow-xl">
                  <span className="h-6 w-6 rounded-full bg-[#FFD600] text-[#080808] flex items-center justify-center"><ArrowRight size={12} /></span>
                  <span className="font-display text-[10px] tracking-[0.06em] text-white/80">Built for growth</span>
                </div>
                <PhoneAppPreview />
              </div>
            </motion.div>
          </div>
          )}
        </div>
      </section>

      {/* PRODUCT PRESENTATION */}
      <section className="hidden lg:block relative bg-[#0B0B0B] py-20 sm:py-28 lg:py-32 border-y border-white/[0.06]">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[900px]">
            <p className="section-label text-[#A3A3A3] mb-8">Built around real business needs</p>
            <h2 className="font-display font-bold leading-[0.92] tracking-[-0.04em] text-[clamp(36px,6.5vw,96px)]">
              <span className="block text-white">EVERYTHING YOUR</span>
              <span className="block text-white">BUSINESS NEEDS.</span>
              <span className="block text-[#FFD600]">IN ONE PLACE.</span>
            </h2>
            <p className="mt-7 max-w-[640px] text-[16px] sm:text-[17px] leading-[1.9] text-[#A3A3A3]">
              NN Bill brings the essentials of running a business into one adaptive platform - designed to feel clear, fast, and built for the way you work.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            <FeatureCard num="01" title="SMART BILLING" desc="Create and manage professional invoices with clarity and speed. From checkout to records, billing stays effortless." icon={<Receipt size={20} />} visual={<BillingVisual />} />
            <FeatureCard num="02" title="INVENTORY MANAGEMENT" desc="Keep track of products and stock in real time. Know what's moving, what's low, and what needs attention." icon={<Package size={20} />} visual={<InventoryVisual />} />
            <FeatureCard num="03" title="CUSTOMER MANAGEMENT" desc="Organise customer information and activity in one place. Build better relationships with every interaction." icon={<Users size={20} />} visual={<CustomerVisual />} />
            <FeatureCard num="04" title="BUSINESS ANALYTICS" desc="Understand your business through meaningful insights. Turn everyday activity into confident decisions." icon={<BarChart3 size={20} />} visual={<AnalyticsVisual />} />
          </div>
        </div>
      </section>

      {/* GET THE APP CTA */}
      {!appView && (
      <section id="get-the-app" className="relative bg-[#080808] overflow-hidden py-10 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[900px] aspect-square rounded-full border border-white/[0.04]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] max-w-[560px] aspect-square rounded-full border border-[#FFD600]/[0.08]" />
          <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] bg-[#FFD600]/[0.05] blur-[120px] rounded-full" />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="hidden lg:block lg:col-span-8">
              <p className="section-label text-[#A3A3A3] mb-8">The next step</p>
              <h2 className="font-display font-bold leading-[0.9] tracking-[-0.045em] text-[clamp(40px,7vw,112px)]">
                <span className="block text-white">READY TO RUN</span>
                <span className="block text-white">YOUR BUSINESS</span>
                <span className="block text-[#FFD600]">SMARTER?</span>
              </h2>
              <p className="mt-8 max-w-[640px] text-[16px] sm:text-[18px] leading-[1.9] text-[#A3A3A3]">
                Your business deserves software that adapts to the way you work. Experience the next generation of business management with NN BILL.
              </p>
            </div>
            <div className="lg:col-span-4 lg:pb-4">
              <div className={`${appView ? 'bg-transparent border-0 p-0' : 'bg-[#111111] border border-white/10 p-4 sm:p-8'}`}>
                <p className="hidden lg:block font-display text-[10px] tracking-[0.24em] text-[#FFD600] mb-4">EARLY ACCESS</p>
                <p className="hidden lg:block font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-white leading-tight">Be among the first to experience NN BILL.</p>
                <p className="hidden lg:block mt-3 text-[14px] leading-[1.8] text-[#A3A3A3]">Join the NN BILL early access experience.</p>
                <button
                  onClick={() => { if (appView) { goTo('/app/register'); return } handleGetApp() }}
                  disabled={busy}
                  className="group mt-0 lg:mt-7 w-full inline-flex items-center justify-center gap-3 bg-[#FFD600] px-6 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {!appView && <Download size={16} className="shrink-0" />}
                  {appView ? 'GET STARTED' : busy ? 'OPENING INSTALL...' : installed ? 'OPEN APP' : 'GET THE APP'}
                  {!busy && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
                </button>
                {!appView && (
                  <p className="hidden lg:block mt-4 text-[11px] text-[#777] text-center">
                    {installed ? 'NN BILL is installed on this device.' : installAvailable ? 'Install NN BILL for a faster, app-like experience.' : 'Install NN BILL on your device in seconds.'}
                  </p>
                )}

                {installMsg && (
                  <div className={`mt-4 rounded-lg border px-4 py-3 text-[13px] leading-[1.7] ${installMsg.kind === 'success' ? 'border-[#FFD600]/30 bg-[#FFD600]/[0.06] text-[#F5F5F0]' : 'border-white/10 bg-white/[0.03] text-[#D4D4D4]'}`}>
                    <div className="flex items-start gap-2.5">
                      {installMsg.kind === 'success' ? <CheckCircle2 size={16} className="text-[#FFD600] mt-0.5 shrink-0" /> : <Smartphone size={16} className="text-[#FFD600] mt-0.5 shrink-0" />}
                      <span>{installMsg.text}</span>
                    </div>
                  </div>
                )}

                {!appView && showGuide && !installed && (
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#0C0C0C] p-4 sm:p-5">
                    <p className="font-display text-[10px] tracking-[0.2em] text-[#FFD600] mb-3">INSTALL NN BILL</p>
                    {ios ? (
                      <div className="space-y-3 text-[13px] leading-[1.75] text-[#D4D4D4]">
                        <p className="text-[#A3A3A3]">Install NN BILL on your iPhone or iPad using Safari:</p>
                        <div className="flex gap-3"><span className="mt-0.5 h-6 w-6 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Share size={12} /></span><span><span className="text-white font-medium">1.</span> Open this page in Safari, then tap <span className="text-white">Share</span>.</span></div>
                        <div className="flex gap-3"><span className="mt-0.5 h-6 w-6 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><PlusSquare size={12} /></span><span><span className="text-white font-medium">2.</span> Scroll and choose <span className="text-white">Add to Home Screen</span>.</span></div>
                        <div className="flex gap-3"><span className="mt-0.5 h-6 w-6 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><CheckCircle2 size={12} /></span><span><span className="text-white font-medium">3.</span> Tap <span className="text-white">Add</span> to install NN BILL.</span></div>
                        {!safari && <p className="text-[12px] text-[#A3A3A3] pt-1">Note: On iOS, installation is available from Safari.</p>}
                      </div>
                    ) : (
                      <div className="space-y-3 text-[13px] leading-[1.75] text-[#D4D4D4]">
                        <p className="text-[#A3A3A3]">Install NN BILL from your browser menu:</p>
                        <div className="flex gap-3"><span className="mt-0.5 h-6 w-6 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><MoreVertical size={12} /></span><span><span className="text-white font-medium">Android Chrome:</span> Open the browser menu and tap <span className="text-white">Install app</span> or <span className="text-white">Add to Home screen</span>.</span></div>
                        <div className="flex gap-3"><span className="mt-0.5 h-6 w-6 rounded-full bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center shrink-0"><Download size={12} /></span><span><span className="text-white font-medium">Desktop Chrome/Edge:</span> Use the install icon in the address bar, or open the browser menu and choose <span className="text-white">Install NN BILL</span>.</span></div>
                      </div>
                    )}
                  </div>
                )}

                {!appView && (
                  <button onClick={() => goTo('/app/login')} className="mt-4 w-full text-center font-display text-[11px] tracking-[0.12em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors">
                    Continue to sign in
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {!appView && (
        <footer className="bg-[#080808] border-t border-white/10 py-8">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Logo className="h-9" />
              <span className="hidden sm:inline text-white/15">|</span>
              <p className="font-display text-[10px] tracking-[0.18em] text-[#666]"><span className="text-[#FFD600]">ONE PLATFORM.</span> EVERY BUSINESS.</p>
            </div>
            <button onClick={() => goTo('/')} className="font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] transition-colors inline-flex items-center gap-2">
              Back to home <ChevronRight size={14} />
            </button>
          </div>
        </footer>
      )}
    </div>
  )
}
function FeatureCard({ num, title, desc, icon, visual }: { num: string; title: string; desc: string; icon: React.ReactNode; visual: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-[#111111] border border-white/10 hover:border-[#FFD600]/30 transition-colors duration-300 overflow-hidden">
      <div className="absolute top-0 left-0 h-[2px] w-0 bg-[#FFD600] group-hover:w-full transition-all duration-500" />
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-lg bg-[#FFD600]/10 text-[#FFD600] flex items-center justify-center">{icon}</span>
            <span className="font-display text-[11px] tracking-[0.2em] text-[#FFD600]">{num}</span>
          </div>
        </div>
        <h3 className="font-display text-[20px] sm:text-[24px] font-bold tracking-[-0.01em] text-white">{title}</h3>
        <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.85] text-[#A3A3A3] max-w-[420px]">{desc}</p>
      </div>
      <div className="px-6 sm:px-7 pb-6 sm:pb-7">
        <div className="rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-4 sm:p-5 overflow-hidden">{visual}</div>
      </div>
    </motion.div>
  )
}

function BillingVisual() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] tracking-[0.14em] text-white/35 font-display">INVOICE</p>
          <p className="text-[13px] text-white font-semibold mt-0.5">#INV-2048</p>
        </div>
        <span className="text-[9px] px-2 py-1 rounded-full bg-[#FFD600]/15 text-[#FFD600] font-medium">PAID</span>
      </div>
      <div className="space-y-2 pt-1">
        {[['Premium plan', '₹4,500'], ['Add-on users', '₹1,200'], ['Tax (GST)', '₹1,026']].map(([k,v]) => (
          <div key={k} className="flex items-center justify-between text-[11px]"><span className="text-white/45">{k}</span><span className="text-white/80">{v}</span></div>
        ))}
      </div>
      <div className="border-t border-white/10 pt-2 flex items-center justify-between">
        <span className="text-[11px] text-white/60">Total</span>
        <span className="font-display text-[18px] font-bold text-[#FFD600]">₹6,726</span>
      </div>
    </div>
  )
}

function InventoryVisual() {
  const rows = [
    { name: 'Coffee Beans', stock: 72, color: '#FFD600' },
    { name: 'Paper Cups', stock: 34, color: '#FFD600' },
    { name: 'Syrup Bottles', stock: 18, color: '#fff' },
  ]
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.name}>
          <div className="flex items-center justify-between text-[10px] mb-1.5"><span className="text-white/70">{r.name}</span><span className="text-white/40">{r.stock} in stock</span></div>
          <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${r.stock}%`, background: r.color, opacity: r.color === '#fff' ? 0.35 : 1 }} /></div>
        </div>
      ))}
      <div className="flex items-center gap-2 pt-1 text-[9px] text-[#FFD600]"><span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" /> Stock levels healthy</div>
    </div>
  )
}

function CustomerVisual() {
  const people = [
    { n: 'Anita Sharma', s: 'Regular · 12 orders', a: 'AS' },
    { n: 'Rahul Mehta', s: 'New · 2 orders', a: 'RM' },
    { n: 'GreenLeaf Co.', s: 'VIP · 28 orders', a: 'GL' },
  ]
  return (
    <div className="space-y-2.5">
      {people.map((p, i) => (
        <div key={p.n} className="flex items-center gap-3">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${i === 2 ? 'bg-[#FFD600] text-[#080808]' : 'bg-white/10 text-white/70'}`}>{p.a}</div>
          <div className="min-w-0 flex-1"><p className="text-[11px] text-white truncate">{p.n}</p><p className="text-[9px] text-white/35">{p.s}</p></div>
          <span className="text-[9px] text-white/25">View</span>
        </div>
      ))}
    </div>
  )
}

function AnalyticsVisual() {
  const vals = [30, 45, 38, 60, 52, 74, 92]
  return (
    <div>
      <div className="flex items-end justify-between mb-3">
        <div><p className="text-[9px] tracking-[0.14em] text-white/35 font-display">WEEKLY REVENUE</p><p className="font-display text-[22px] font-bold text-white mt-1">₹84,200</p></div>
        <span className="text-[10px] text-[#FFD600] font-medium">+24%</span>
      </div>
      <div className="flex items-end gap-2 h-[72px]">
        {vals.map((v, i) => (<div key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${v}%`, background: i === vals.length - 1 ? '#FFD600' : 'rgba(255,255,255,0.12)' }} />))}
      </div>
      <div className="mt-2 flex justify-between text-[7px] text-white/25"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
    </div>
  )
}
