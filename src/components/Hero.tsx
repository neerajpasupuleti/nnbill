import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { navigate } from '../data/navigate'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { HeroIllustration } from '../illustrations/HeroIllustration'

const headline1 = 'ONE PLATFORM.'
const headline2 = 'EVERY BUSINESS.'

function WordReveal({ text, className, delay = 0, accent }: { text: string; className?: string; delay?: number; accent?: boolean }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top mr-[0.28em] last:mr-0">
          <motion.span
            className={`inline-block ${accent ? 'text-[#FFD600]' : ''}`}
            initial={{ y: '110%', rotate: 2 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

const flags = [
  { src: '/indian-flag.png', alt: 'Flag of India' },
  { src: '/uk-flag.png', alt: 'Flag of the United Kingdom' },
  { src: '/us-flag.png', alt: 'Flag of the United States' },
  { src: '/japan-flag.png', alt: 'Flag of Japan' },
  { src: '/russia-flag.png', alt: 'Flag of Russia' },
]

function useISTClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return {
    day: new Intl.DateTimeFormat('en-IN', { weekday: 'short', timeZone: 'Asia/Kolkata' }).format(now).toUpperCase(),
    time: new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(now),
  }
}

function HeroClock() {
  const { day, time } = useISTClock()
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.3 }}
      className="hidden sm:flex absolute top-8 right-8 lg:top-10 lg:right-12 z-20 flex-col items-end text-right border-r-2 border-[#FFD600] pr-5"
      aria-label="NN BILL origin and live Indian Standard Time"
    >
      <p className="font-display text-[11px] font-bold tracking-[0.24em] text-white uppercase">INDIAN STARTUP</p>
      <p className="mt-1 font-display text-[10px] tracking-[0.26em] text-[#A3A3A3] uppercase">WORLDWIDE SERVICE</p>
      <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
        <div className="text-right">
          <p className="font-display text-[10px] tracking-[0.2em] text-[#FFD600]">{day}</p>
          <p className="font-display text-[18px] font-bold tracking-[0.06em] text-white tabular-nums leading-none mt-1">{time}</p>
        </div>
        <span className="flex flex-col items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#FFD600] pulse-soft" />
          <span className="font-display text-[8px] tracking-[0.18em] text-[#A3A3A3]">IST</span>
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        {flags.map((flag) => (
          <img
            key={flag.src}
            src={flag.src}
            alt={flag.alt}
            width={48}
            height={32}
            loading="eager"
            className="h-7 w-10 object-cover border border-white/15 shadow-[0_4px_16px_rgba(0,0,0,0.4)] lg:h-8 lg:w-12"
          />
        ))}
      </div>
      <p className="mt-3 font-display text-[8px] tracking-[0.22em] text-[#A3A3A3] uppercase">Inspiring countries to our platform</p>
    </motion.div>
  )
}

function MobileHeroClock() {
  const { day, time } = useISTClock()
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.1 }}
      className="sm:hidden mt-8 border-l-2 border-[#FFD600] pl-4"
      aria-label="NN BILL origin and live Indian Standard Time"
    >
      <p className="font-display text-[10px] font-bold tracking-[0.22em] text-white uppercase">INDIAN STARTUP</p>
      <p className="mt-0.5 font-display text-[9px] tracking-[0.24em] text-[#A3A3A3] uppercase">WORLDWIDE SERVICE</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="font-display text-[10px] tracking-[0.18em] text-[#FFD600]">{day}</span>
        <span className="font-display text-[15px] font-bold tracking-[0.06em] text-white tabular-nums">{time}</span>
        <span className="font-display text-[8px] tracking-[0.18em] text-[#A3A3A3]">IST</span>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {flags.map((flag) => (
          <img
            key={flag.src}
            src={flag.src}
            alt={flag.alt}
            width={40}
            height={26}
            loading="eager"
            className="h-6 w-9 object-cover border border-white/15"
          />
        ))}
      </div>
      <p className="mt-2 font-display text-[8px] tracking-[0.2em] text-[#A3A3A3] uppercase">Inspiring countries to our platform</p>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 })
  const sy = useSpring(my, { stiffness: 40, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6])

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    }
    const onLeave = () => { mx.set(0); my.set(0) }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [mx, my])

  const go = (href: string) => navigate(href)

  return (
    <section ref={ref} className="relative min-h-[100svh] lg:min-h-screen overflow-hidden bg-[#080808] pt-6 sm:pt-8 lg:pt-0 grain">
      <HeroClock />

      {/* ambient glow */}
      <div className="pointer-events-none absolute top-[-10%] right-[-5%] h-[60vw] w-[60vw] max-h-[800px] max-w-[800px] rounded-full bg-[#FFD600] opacity-[0.06] blur-[80px] md:blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[10%] left-[-10%] h-[30vw] w-[30vw] rounded-full bg-[#FFD600] opacity-[0.04] blur-[70px] md:blur-[120px]" />

      <div className="mx-auto grid min-h-[calc(100svh-24px)] lg:min-h-screen max-w-[1600px] grid-cols-1 items-end gap-8 px-5 pb-10 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pb-14">
        <div className="relative z-10 pt-10 sm:pt-14 lg:col-span-7 lg:pt-16 lg:pb-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-label mb-8 text-[#A3A3A3]"
          >
            The adaptive business platform
          </motion.p>

          <h1 className="font-display font-bold leading-[0.88] tracking-[-0.045em] text-[clamp(48px,10.5vw,148px)]">
            <span className="block text-white">
              <WordReveal text={headline1} delay={0.15} />
            </span>
            <span className="block text-[#FFD600]">
              <WordReveal text={headline2} delay={0.45} accent />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 max-w-[640px]"
          >
            <p className="font-display text-[clamp(20px,2.4vw,30px)] leading-[1.25] tracking-[-0.01em] text-white/90">
              Your business is unique.{' '}
              <span className="text-[#FFD600]">Your business software should be too.</span>
            </p>
            <p className="mt-5 max-w-[540px] text-[15px] leading-[1.8] text-[#A3A3A3] sm:text-[16px]">
              Meet the vision of a smarter business management platform designed to adapt to the way you work.
            </p>

            <div className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => go('#product')}
                className="group inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-[#080808] transition-transform duration-300 hover:-translate-y-1"
              >
                EXPLORE NN BILL
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => go('#vision')}
                className="group inline-flex items-center gap-3 border border-white/25 px-7 py-4 font-display text-[12px] font-bold tracking-[0.16em] text-white transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                DISCOVER OUR VISION
                <span className="inline-block h-px w-5 bg-current transition-all duration-300 group-hover:w-7" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-10 sm:mt-14 flex items-center gap-8 text-[11px] font-display tracking-[0.2em] text-[#A3A3A3]"
          >
            <span className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#FFD600]" />
              BUILT FOR EVERY BUSINESS
            </span>
            <span className="hidden sm:inline text-white/20">/</span>
            <span className="hidden sm:inline">IN DEVELOPMENT</span>
          </motion.div>

          <MobileHeroClock />
        </div>

        <motion.div
          className="relative lg:col-span-5 lg:pb-6"
          style={{ perspective: 1200 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative mx-auto w-full max-w-[680px]">
            <HeroIllustration />
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => go('#problem')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#A3A3A3] transition-colors hover:text-[#FFD600] md:flex"
        aria-label="Scroll to content"
      >
        <span className="font-display text-[10px] tracking-[0.35em]">SCROLL</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.button>
    </section>
  )
}
