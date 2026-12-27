import { ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-[#F3EFE7]/10 bg-[#0B0C0E] py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              08 — Endorsements
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-light leading-tight text-[#F3EFE7]"
            >
              Verified <span className="italic">references.</span>
            </h2>
          </div>

          <div className="border-l border-[#C8A97E]/30 pl-6 md:col-span-8 md:pl-10">
            <p className="max-w-[660px] font-serif text-[clamp(1.25rem,2vw,1.6rem)] font-light italic leading-[1.45] text-[#ABA599]">
              Only authentic, colleague-approved endorsements are published here — direct references from managers and stakeholders at Cognizant Technology Solutions and Marmi Engineering Co. W.L.L. are available upon request.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F3EFE7]"
              >
                <span>View LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A97E]" />
              </a>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#767168]">
                Direct references available on request
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
