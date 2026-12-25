import { motion } from 'framer-motion'
import { partners } from '../data/site'

export function PartnerMarquee() {
  const row = [...partners, ...partners]

  return (
    <section className="relative border-t border-white/10 bg-[#0B0B0B] py-16 sm:py-20 lg:py-24 overflow-hidden" aria-label="Inspiring company partners">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#0B0B0B] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#0B0B0B] to-transparent" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="section-label text-[#A3A3A3]">Inspiring company partners</p>
            <h2 className="mt-5 font-display font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(28px,4.2vw,56px)] text-white">
              BUILT FOR THE BRANDS
              <br />
              <span className="text-[#FFD600]">THAT FEED EVERY BUSINESS.</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#A3A3A3]">
            From grocery aisles to neighbourhood cafÃ©s and kitchens â€” retail, restaurant and delivery brands that inspire how NN Bill is being shaped.
          </p>
        </motion.div>
      </div>

      <div className="mt-12 sm:mt-14 overflow-hidden">
        <div className="marquee-track">
          {row.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="mx-2 flex h-[92px] w-[200px] sm:mx-3 sm:h-[104px] sm:w-[230px] shrink-0 items-center justify-center border border-white/10 bg-white/[0.03] px-5 transition-colors duration-300 hover:border-[#FFD600]/50 hover:bg-[#FFD600]/[0.06]"
            >
              <img src={partner.logo} alt={partner.name} className="max-h-12 w-auto max-w-full object-contain" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-[1600px] px-5 text-[11px] tracking-[0.08em] text-white/25 sm:px-8 lg:px-12">
        Illustrative showcase of brands that inspire our platform â€” not official partners or endorsements.
      </p>
    </section>
  )
}
