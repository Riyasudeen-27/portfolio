import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SKILL_GROUPS } from '../../data/portfolioData'

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(SKILL_GROUPS[1].id)
  const active = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0]

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-[#F3EFE7]/10 bg-[#111316] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-16">
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
            <span className="h-px w-8 bg-[#C8A97E]/70" />
            04 — Capabilities
          </p>
          <h2
            id="skills-heading"
            className="font-serif text-[clamp(2.6rem,4.6vw,4.3rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#F3EFE7]"
          >
            Tools shaped by <span className="italic">practice.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Editorial Typography List — ZERO percentage bars */}
          <div className="lg:col-span-7 border-t border-[#F3EFE7]/10">
            {SKILL_GROUPS.map((group) => {
              const isActive = group.id === activeId
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActiveId(group.id)}
                  onFocus={() => setActiveId(group.id)}
                  onClick={() => setActiveId(group.id)}
                  className="group flex w-full items-baseline justify-between border-b border-[#F3EFE7]/10 py-6 text-left transition-colors duration-300"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-[11px] tracking-[0.18em] transition-colors duration-300 ${
                        isActive ? 'text-[#C8A97E]' : 'text-[#767168]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <span
                      className={`font-serif text-[clamp(1.75rem,3vw,2.7rem)] leading-none transition-all duration-300 ${
                        isActive
                          ? 'translate-x-2 italic text-[#F3EFE7]'
                          : 'font-light text-[#ABA599]/80 group-hover:text-[#F3EFE7]'
                      }`}
                    >
                      {group.category}
                    </span>
                  </div>
                  <span
                    className={`hidden font-mono text-[10.5px] uppercase tracking-[0.18em] transition-opacity duration-300 sm:block ${
                      isActive ? 'text-[#C8A97E] opacity-100' : 'text-[#767168] opacity-55'
                    }`}
                  >
                    {group.skills.length} skills
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Live Context Panel */}
          <div className="lg:col-span-5 lg:pl-6">
            <div className="lg:sticky lg:top-28 border border-[#F3EFE7]/10 bg-[#0B0C0E] p-8 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#C8A97E]">
                    {active.index} — {active.category}
                  </p>
                  <p className="mt-4 font-serif text-[1.65rem] font-light leading-[1.25] text-[#F3EFE7]">
                    {active.tagline}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2.5 border-y border-[#F3EFE7]/10 py-6">
                    {active.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#F3EFE7]/12 px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] text-[#F3EFE7]/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="mt-6 text-[14px] font-light leading-[1.72] text-[#ABA599]">
                    {active.context}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
