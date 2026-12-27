import { motion } from 'framer-motion'
import { WHY_WORK_ITEMS } from '../../data/portfolioData'

export function WhyWorkSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-y border-[#F3EFE7]/10 bg-[#111316] py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              06 — Working Standard
            </p>
            <h2
              id="why-heading"
              className="font-serif text-[clamp(2.4rem,4vw,3.8rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Why work <span className="italic">with me.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 border-t border-[#F3EFE7]/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_WORK_ITEMS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E]">
                {item.index}
              </span>
              <h3 className="mt-3 font-serif text-[1.8rem] font-light leading-tight text-[#F3EFE7]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] font-light leading-[1.7] text-[#ABA599]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
