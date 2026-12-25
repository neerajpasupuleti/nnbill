import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SideNav } from './components/SideNav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { PartnerMarquee } from './components/PartnerMarquee'
import { ProblemSection } from './components/ProblemSection'
import { BrandReveal } from './components/BrandReveal'
import { AdaptiveEngine } from './components/AdaptiveEngine'
import { ProductShowcase } from './components/ProductShowcase'
import { Features } from './components/Features'
import { Industries } from './components/Industries'
import { HowItWorks } from './components/HowItWorks'
import { Philosophy } from './components/Philosophy'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { sectionFromHash, type SectionKey } from './data/navigate'
import { goTo } from './data/routes'

const views: Record<SectionKey, React.ReactNode> = {
  top: <><Hero /><Marquee /><PartnerMarquee /></>,
  product: <><AdaptiveEngine /><ProductShowcase /></>,
  features: <><Features /><HowItWorks /></>,
  industries: <Industries />,
  vision: <><ProblemSection /><BrandReveal /><Philosophy /></>,
  pricing: <><Pricing /><FAQ /></>,
  contact: <FinalCTA />,
}

export default function App() {
  const [view, setView] = useState<SectionKey>(() => sectionFromHash(window.location.hash))

  useEffect(() => {
    const onNav = (e: Event) => {
      const key = (e as CustomEvent<SectionKey>).detail
      setView(key)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    const onRoutePath = (e: Event) => {
      const path = (e as CustomEvent<string>).detail
      if (path) goTo(path)
    }
    window.addEventListener('nn:navigate', onNav)
    window.addEventListener('nn:routepath', onRoutePath as EventListener)
    return () => {
      window.removeEventListener('nn:navigate', onNav)
      window.removeEventListener('nn:routepath', onRoutePath as EventListener)
    }
  }, [])

  return (
    <div id="top" className="bg-[#080808] text-white font-body">
      <SideNav active={view} />
      <div className="pl-[58px] lg:pl-[96px] xl:pl-[220px]">
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {views[view]}
            </motion.div>
          </AnimatePresence>
        </main>
        {view !== 'contact' && <Footer />}
      </div>
    </div>
  )
}
