import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { IMPACT_STATS, PROFILE } from '../../data/portfolioData'

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[#F3EFE7]/10 bg-[#0B0C0E] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left eyebrow + sticky heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              01 — About
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.8rem,5vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F3EFE7]"
            >
              More than a{' '}
              <span className="italic font-normal text-[#C8A97E]">data analyst.</span>
            </h2>
          </motion.div>

          {/* Right narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-6"
          >
            <p className="max-w-[680px] font-serif text-[clamp(1.55rem,2.4vw,2.15rem)] font-light leading-[1.35] text-[#F3EFE7]">
              I turn scattered operational records into reporting systems leadership can read, trust, and act on immediately.
            </p>
            <div className="mt-8 grid max-w-[680px] grid-cols-1 gap-6 text-[15px] leading-[1.78] font-light text-[#ABA599] sm:grid-cols-2">
              <p>
                Over five years spanning Cognizant Technology Solutions and Marmi Engineering in Doha, I have owned centralized MIS trackers across 4+ projects, designed 8 interactive Power BI dashboards, and reconciled purchase orders, supplier quotations, and invoices inside live ERP workflows.
              </p>
              <p>
                My craft sits at the intersection of analytical precision and operational accountability — combining advanced Excel, Power Query, DAX, and SQL with audit-ready governance, root cause analysis, and cross-functional stakeholder coordination.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#F3EFE7]/10 pt-8">
              <a
                id="about-download-resume"
                href={PROFILE.resumeUrl}
                download="Riyasudeen-R-Resume.pdf"
                className="group inline-flex items-center gap-3 border border-[#F3EFE7]/20 px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#F3EFE7] transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B0C0E]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Master Resume</span>
              </a>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#767168]">
                {PROFILE.visaStatus}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Hairline Editorial Impact Metrics Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[#F3EFE7]/10 pt-14 sm:grid-cols-3 lg:grid-cols-6"
        >
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="group flex flex-col">
              <p className="font-serif text-[clamp(2.4rem,3.6vw,3.5rem)] font-light leading-none tracking-[-0.02em] text-[#F3EFE7] tabular-nums transition-colors duration-300 group-hover:text-[#C8A97E]">
                {'prefix' in stat && stat.prefix ? (
                  <span className="text-[#C8A97E]">{stat.prefix}</span>
                ) : null}
                {stat.value}
                <span className="text-[#C8A97E]">{stat.suffix}</span>
              </p>
              <span className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#ABA599]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
