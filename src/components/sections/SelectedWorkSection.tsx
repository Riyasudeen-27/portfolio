import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../../data/portfolioData'

export function SelectedWorkSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-[#0B0C0E] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-20 flex flex-col justify-between gap-6 border-b border-[#F3EFE7]/10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              03 — Selected Work
            </p>
            <h2
              id="work-heading"
              className="font-serif text-[clamp(2.8rem,5vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Systems built for <span className="italic">real decisions.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-[14px] font-light leading-[1.7] text-[#ABA599]">
            Enterprise reporting suites, aviation analytics, and operational platforms — select any showcase to explore the full case brief.
          </p>
        </div>

        {/* Large Dominant Editorial Showcases — NO tiny cards */}
        <div className="space-y-28 md:space-y-36">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Monumental Visual */}
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setSelected(project)}
                  aria-label={`View project case study: ${project.title}`}
                  className={`relative block overflow-hidden bg-[#111316] lg:col-span-7 focus:outline-none ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 border border-[#F3EFE7]/8 transition-colors duration-500 group-hover:border-[#C8A97E]/30" />
                </button>

                {/* Editorial Details */}
                <div
                  className={`flex flex-col lg:col-span-5 ${
                    reversed ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between border-b border-[#F3EFE7]/10 pb-4 font-mono text-[11px] uppercase tracking-[0.22em]">
                    <span className="text-[#C8A97E]">
                      {project.index} / {project.category}
                    </span>
                    <span className="text-[#767168] tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="font-serif text-[clamp(2rem,3.3vw,3.1rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#F3EFE7] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                    {project.title}
                  </h3>

                  <p className="mt-5 text-[15px] font-light leading-[1.75] text-[#ABA599]">
                    {project.summary}
                  </p>

                  {/* Minimal Tech Line */}
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#767168]">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="group/btn inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#F3EFE7] transition-colors duration-300 hover:text-[#C8A97E]"
                    >
                      <span className="border-b border-[#F3EFE7]/30 pb-1 transition-colors duration-300 group-hover/btn:border-[#C8A97E]">
                        View Project
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A97E] transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Case Study Slide-Over Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-end bg-[#050608]/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-[680px] overflow-y-auto border-l border-[#F3EFE7]/12 bg-[#0F1114] px-7 py-10 sm:px-11 sm:py-12"
            >
              <div className="mb-8 flex items-center justify-between border-b border-[#F3EFE7]/10 pb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C8A97E]">
                  Case Brief — {selected.index} · {selected.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="flex h-10 w-10 items-center justify-center border border-[#F3EFE7]/15 text-[#F3EFE7] transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-8 aspect-[16/9] w-full overflow-hidden bg-[#16191E]">
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#767168]">
                {selected.category}
              </p>
              <h3
                id="case-study-title"
                className="mt-2 font-serif text-[clamp(2rem,4vw,2.9rem)] font-light leading-[1.06] text-[#F3EFE7]"
              >
                {selected.title}
              </h3>
              <p className="mt-3 text-[15px] font-light text-[#ABA599]">
                {selected.subtitle}
              </p>

              {/* Key metrics strip */}
              <div className="my-8 grid grid-cols-3 gap-4 border-y border-[#F3EFE7]/10 py-6">
                {selected.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-2xl font-light text-[#C8A97E] sm:text-3xl">
                      {m.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#767168]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-8 text-[14.5px] font-light leading-[1.75] text-[#ABA599]">
                <div>
                  <h4 className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#F3EFE7]">
                    Challenge
                  </h4>
                  <p>{selected.challenge}</p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#F3EFE7]">
                    Approach
                  </h4>
                  <ul className="space-y-3 border-l border-[#C8A97E]/35 pl-5">
                    {selected.approach.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#F3EFE7]">
                    Outcome
                  </h4>
                  <p className="text-[#F3EFE7]/90">{selected.outcome}</p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#F3EFE7]">
                    Stack &amp; Methods
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#F3EFE7]/12 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#ABA599]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
