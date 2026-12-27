import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../../data/portfolioData'

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0B0C0E] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              05 — Services &amp; Roles
            </p>
            <h2
              id="services-heading"
              className="max-w-[740px] font-serif text-[clamp(2.6rem,4.7vw,4.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Let&apos;s build something worth{' '}
              <span className="italic text-[#C8A97E]">relying on.</span>
            </h2>
          </div>
          <p className="max-w-[330px] text-[14px] font-light leading-[1.7] text-[#ABA599]">
            Available for client analytics engagements as well as full-time MIS Coordinator, Data Analyst, and BI roles in Doha, Qatar.
          </p>
        </div>

        <div className="border-t border-[#F3EFE7]/10">
          {SERVICES.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onSelectService(service.title)}
              className="group grid w-full grid-cols-1 gap-4 border-b border-[#F3EFE7]/10 py-9 text-left transition-colors duration-300 hover:bg-[#111316]/60 md:grid-cols-12 md:items-center md:px-4 md:py-10"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E] md:col-span-1">
                {service.index}
              </span>
              <h3 className="font-serif text-[clamp(1.65rem,2.4vw,2.2rem)] font-light leading-tight text-[#F3EFE7] transition-transform duration-300 group-hover:translate-x-1.5 md:col-span-4">
                {service.title}
              </h3>
              <p className="text-[14px] font-light leading-[1.7] text-[#ABA599] md:col-span-4">
                {service.description}
              </p>
              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <div className="md:text-right">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#F3EFE7]/85">
                    {service.deliverable}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#767168]">
                    {service.stack}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C8A97E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
