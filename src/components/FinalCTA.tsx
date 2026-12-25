import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { brand } from '../data/site'
import { goTo } from '../data/routes'

export function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [business, setBusiness] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      setStatus('error')
      setMessage('Please add your name and a valid email address.')
      return
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!emailOk) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      if (brand.formEndpoint) {
        const res = await fetch(brand.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, business, source: 'nn-bill-website' }),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('success')
        setMessage("You're on the list. We'll be in touch as NN Bill takes shape.")
      } else {
        // No backend connected yet: simulate a safe local success and keep data in-memory only.
        await new Promise((r) => setTimeout(r, 700))
        console.info('[NN BILL early access]', { name, email, business, note: 'No backend connected. Wire brand.formEndpoint to store submissions.' })
        setStatus('success')
        setMessage("Thanks for your interest. This demo form isn't connected to a backend yet - wire brand.formEndpoint (e.g. Supabase) to store submissions.")
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again in a moment.')
    }
  }

  return (
    <section id="early-access" className="relative bg-[#FFD600] text-[#080808] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src="/assets/faviconlogo.jpeg" alt="" className="absolute -right-20 -top-20 w-[28vw] max-w-[420px] opacity-[0.05] select-none" />
        <div className="absolute left-0 bottom-0 w-full h-px bg-[#080808]/10" />
      </div>

      <div ref={ref} className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
              className="section-label text-[#080808]/70 mb-8 before:bg-[#080808]">
              The journey starts here
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-[0.86] tracking-[-0.05em] text-[clamp(46px,8.5vw,140px)]">
                YOUR BUSINESS.
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-[0.86] tracking-[-0.05em] text-[clamp(46px,8.5vw,140px)]">
                YOUR RULES.
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2 initial={{ y: '100%' }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold leading-[0.86] tracking-[-0.05em] text-[clamp(46px,8.5vw,140px)] text-[#080808]/25">
                YOUR NN BILL.
              </motion.h2>
            </div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 text-[18px] sm:text-[20px] leading-[1.8] text-[#080808]/80 max-w-[580px]">
              We&apos;re building a new way to manage businesses. <span className="font-semibold text-[#080808]">Be part of the journey.</span>
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="mt-10">
              <button
                onClick={() => goTo('/early-access')}
                className="group inline-flex items-center gap-3 bg-[#080808] px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#FFD600] transition-transform duration-300 hover:-translate-y-1"
              >
                PREVIEW THE APP
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <p className="mt-4 text-[12px] tracking-[0.04em] text-[#080808]/60">Explore the NN BILL application preview before launch.</p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.35 }}
            className="lg:col-span-5">
            <div className="bg-[#080808] text-white p-6 sm:p-8 lg:p-10">
              <p className="font-display text-[11px] tracking-[0.22em] text-[#FFD600] mb-3">EARLY ACCESS</p>
              <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-tight mb-2">Join the NN Bill journey.</h3>
              <p className="text-[14px] leading-[1.8] text-[#A3A3A3] mb-8">Get updates as we build. No spam, just the real story.</p>

              {status === 'success' ? (
                <div className="py-8">
                  <div className="flex items-center gap-3 text-[#FFD600] mb-4">
                    <CheckCircle2 size={28} />
                    <span className="font-display text-[20px] font-bold">You&apos;re in.</span>
                  </div>
                  <p className="text-[15px] leading-[1.8] text-[#D4D4D4]">{message}</p>
                  <button
                    onClick={() => { setStatus('idle'); setName(''); setEmail(''); setBusiness(''); setMessage('') }}
                    className="mt-8 font-display text-[12px] tracking-[0.12em] text-[#FFD600] underline underline-offset-4"
                  >
                    Register another email
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="ea-name" className="block font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] mb-2">YOUR NAME</label>
                    <input id="ea-name" name="name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 focus:border-[#FFD600] focus:outline-none transition-colors"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="ea-email" className="block font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] mb-2">EMAIL ADDRESS</label>
                    <input id="ea-email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 focus:border-[#FFD600] focus:outline-none transition-colors"
                      placeholder="you@company.com" />
                  </div>
                  <div>
                    <label htmlFor="ea-business" className="block font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] mb-2">BUSINESS TYPE <span className="text-white/30">(OPTIONAL)</span></label>
                    <select id="ea-business" name="business" value={business} onChange={(e) => setBusiness(e.target.value)}
                      className="w-full bg-[#141414] border border-white/10 px-4 py-3.5 text-[15px] text-white focus:border-[#FFD600] focus:outline-none transition-colors">
                      <option value="">Select your business</option>
                      <option value="restaurant">Restaurant / Cafe</option>
                      <option value="retail">Retail shop</option>
                      <option value="grocery">Grocery store</option>
                      <option value="salon">Salon / Wellness</option>
                      <option value="services">Service business</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {status === 'error' && <p className="text-[13px] text-[#FF8A8A]">{message}</p>}

                  <button type="submit" disabled={status === 'loading'}
                    className="group w-full inline-flex items-center justify-center gap-3 bg-[#FFD600] px-6 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 mt-2">
                    {status === 'loading' ? 'SENDING...' : 'JOIN THE NN BILL JOURNEY'}
                    {status !== 'loading' && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
                  </button>

                  <p className="text-[11px] leading-[1.7] text-[#777] pt-2">
                    By joining, you agree to be contacted about NN Bill. No backend is connected in this demo build - submissions are not stored until {`brand.formEndpoint`} is configured.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
