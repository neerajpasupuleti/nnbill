import { ArrowUpRight } from 'lucide-react'
import { navigate } from '../data/navigate'
import { brand, navLinks } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  const go = (href: string) => navigate(href)
  return (
    <footer id="contact" className="bg-[#080808] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo className="h-24 sm:h-28 lg:h-32" />
            <p className="mt-6 text-[16px] leading-[1.9] text-[#A3A3A3] max-w-[420px]">
              An adaptive business management platform designed to support different businesses through configurable tools, workflows and experiences.
            </p>
            <p className="mt-6 font-display text-[14px] text-white/80 italic">
              &ldquo;{brand.tagline}&rdquo;
            </p>
            <div className="mt-10 flex items-center gap-4">
              <a href={brand.instagram} target="_blank" rel="noreferrer noopener" className="group inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-display text-[11px] tracking-[0.14em] text-[#A3A3A3] hover:text-[#FFD600] hover:border-[#FFD600]/50 transition-colors">
                INSTAGRAM <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <p className="mt-3 text-[11px] text-[#666]">{brand.instagramNote}</p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3] mb-5">PRODUCT</p>
            <ul className="space-y-3">
              {navLinks.filter(l => ['#product','#features','#industries','#pricing'].includes(l.href)).map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="text-[15px] text-[#D4D4D4] hover:text-[#FFD600] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3] mb-5">COMPANY</p>
            <ul className="space-y-3">
              {[{ label: 'Vision', href: '#vision' }, { label: 'Early Access', href: '#early-access' }, { label: 'Contact', href: '#contact' }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="text-[15px] text-[#D4D4D4] hover:text-[#FFD600] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3] mb-5">CONTACT</p>
            <a href={`mailto:${brand.email}`} className="text-[15px] text-[#D4D4D4] hover:text-[#FFD600] transition-colors break-words">{brand.email}</a>
            <p className="mt-2 text-[11px] text-[#666]">{brand.emailNote}</p>
            <div className="mt-8 space-y-3">
              <p className="font-display text-[11px] tracking-[0.2em] text-[#A3A3A3] mb-3">LEGAL</p>
              <span className="block text-[14px] text-[#888]">Privacy policy <span className="text-[#555]">(coming soon)</span></span>
              <span className="block text-[14px] text-[#888]">Terms <span className="text-[#555]">(coming soon)</span></span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] text-[#888]">© 2027 NN BILL. All rights reserved.</p>
            <p className="font-display text-[11px] tracking-[0.18em] text-[#666]">
              <span className="text-[#FFD600]">ONE PLATFORM.</span> EVERY BUSINESS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#early-access"
              onClick={(e) => { e.preventDefault(); go('#early-access') }}
              title="Coming soon — join early access"
              aria-label="Get it on Google Play — coming soon"
              className="inline-flex transition-transform duration-300 hover:-translate-y-0.5"
            >
              <img src="/badges/google-play.svg" alt="Get it on Google Play" className="h-[46px] w-auto" loading="lazy" />
            </a>
            <a
              href="#early-access"
              onClick={(e) => { e.preventDefault(); go('#early-access') }}
              title="Coming soon — join early access"
              aria-label="Download on the App Store — coming soon"
              className="inline-flex transition-transform duration-300 hover:-translate-y-0.5"
            >
              <img src="/badges/app-store.svg" alt="Download on the App Store" className="h-[46px] w-auto" loading="lazy" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
