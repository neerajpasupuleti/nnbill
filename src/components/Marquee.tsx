export function Marquee() {
  const items = [
    'ONE PLATFORM',
    'EVERY BUSINESS',
    'SMART BILLING',
    'INVENTORY',
    'ANALYTICS',
    'CUSTOM WORKFLOWS',
    'BUILT TO ADAPT',
  ]
  const content = [...items, ...items, ...items, ...items]
  return (
    <div className="relative border-y border-white/10 bg-[#FFD600] py-4 text-[#080808] overflow-hidden" aria-hidden="true">
      <div className="marquee-track">
        {content.map((item, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 font-display text-[13px] font-bold tracking-[0.22em] sm:text-[14px]">
            <span>{item}</span>
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#080808]" />
          </span>
        ))}
      </div>
    </div>
  )
}
