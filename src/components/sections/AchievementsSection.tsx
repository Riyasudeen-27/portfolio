import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ACHIEVEMENTS, PROFILE } from '../../data/portfolioData'

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-[#0B0C0E] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              07 — Recognition &amp; Credentials
            </p>
            <h2
              id="achievements-heading"
              className="font-serif text-[clamp(2.5rem,4.4vw,4.1rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Milestones, training &amp;{' '}
              <span className="italic">academic foundation.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-[14.5px] font-light leading-[1.72] text-[#ABA599]">
              Every number and credential reflects verified delivery across enterprise operations, generative AI enablement, and formal computer technology education.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 border-t border-[#F3EFE7]/10 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-[#F3EFE7]/10 py-8 pr-6 sm:odd:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0 lg:px-7 lg:[&:nth-child(4n+1)]:pl-0"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8A97E]">
                {item.label}
              </p>
              <h3 className="mt-3 font-serif text-[1.5rem] font-light leading-[1.2] text-[#F3EFE7]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13px] font-light text-[#767168]">
                {item.meta}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Beyond Code / Mentorship & Community Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-1 items-center gap-8 border border-[#F3EFE7]/10 bg-[#111316] p-8 md:p-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#C8A97E]">
              Building beyond spreadsheets
            </p>
            <h3 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-light leading-[1.15] text-[#F3EFE7]">
              Mentoring <span className="italic">20 analysts</span> while bridging procurement, finance, and technology.
            </h3>
            <p className="mt-4 max-w-[640px] text-[14.5px] font-light leading-[1.72] text-[#ABA599]">
              Strong analytics grows when the whole team trusts the process. I regularly lead onboarding sessions on reporting standards, validation discipline, and clean documentation — helping colleagues move faster with fewer escalations.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border border-[#F3EFE7]/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3EFE7] transition-all duration-300 hover:border-[#C8A97E] hover:text-[#C8A97E]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border border-[#F3EFE7]/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3EFE7] transition-all duration-300 hover:border-[#C8A97E] hover:text-[#C8A97E]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
