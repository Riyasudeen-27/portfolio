import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { EXPERIENCES } from '../../data/portfolioData'

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string>(EXPERIENCES[0].id)

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#F3EFE7]/10 bg-[#0B0C0E] py-28 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              02 — Experience
            </p>
            <h2
              id="experience-heading"
              className="font-serif text-[clamp(2.5rem,4.4vw,4.1rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Five years of <span className="italic">operational rigor.</span>
            </h2>
          </div>
          <p className="max-w-[340px] text-[13.5px] font-light leading-[1.65] text-[#ABA599]">
            From high-volume QC operations to enterprise Power BI governance and live ERP procurement reconciliation in Doha.
          </p>
        </div>

        <div className="border-t border-[#F3EFE7]/10">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = openId === exp.id
            return (
              <div
                key={exp.id}
                className="border-b border-[#F3EFE7]/10 transition-colors duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : exp.id)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-1 gap-4 py-8 text-left md:grid-cols-12 md:items-center md:py-10"
                >
                  <div className="md:col-span-3">
                    <span className="font-mono text-[11.5px] tracking-[0.16em] text-[#C8A97E]">
                      {exp.period}
                    </span>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#767168]">
                      {exp.location}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-tight text-[#F3EFE7] transition-colors duration-300 group-hover:text-[#C8A97E]">
                      {exp.role}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-normal tracking-[0.04em] text-[#ABA599]">
                      {exp.company}
                      {exp.current && (
                        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A97E]">
                          · Current
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-6">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#767168]">
                      0{idx + 1}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center border border-[#F3EFE7]/15 text-[#F3EFE7] transition-all duration-300 group-hover:border-[#C8A97E] group-hover:text-[#C8A97E]">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-10 pt-1 md:grid-cols-12">
                        <div className="md:col-span-3" />
                        <div className="md:col-span-8">
                          <p className="mb-6 max-w-[650px] text-[15px] font-normal leading-[1.7] text-[#F3EFE7]/90">
                            {exp.summary}
                          </p>
                          <ul className="space-y-3.5 border-l border-[#C8A97E]/30 pl-5">
                            {exp.highlights.map((item) => (
                              <li
                                key={item}
                                className="text-[14px] font-light leading-[1.72] text-[#ABA599]"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
