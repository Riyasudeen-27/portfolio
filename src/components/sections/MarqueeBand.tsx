import { MARQUEE_ITEMS } from '../../data/portfolioData'

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-hidden="true"
      className="marquee-wrap relative w-full overflow-hidden border-y border-[#F3EFE7]/10 bg-[#111316] py-6 select-none"
    >
      <div className="marquee-track items-center gap-10 pr-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="whitespace-nowrap font-mono text-[12px] tracking-[0.28em] text-[#ABA599]/90">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#C8A97E]" />
          </div>
        ))}
      </div>
    </div>
  )
}
