import { ArrowRight } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

interface FooterSectionProps {
  onNavigate: (id: string) => void
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  return (
    <footer className="border-t border-[#F3EFE7]/10 bg-[#0B0C0E]">
      {/* Dramatic Minimal Final CTA */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-10 px-6 py-28 md:px-10 md:py-36 lg:flex-row lg:items-end lg:px-14">
        <div className="max-w-[780px]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
            Next Step
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.025em] text-[#F3EFE7]">
            Your operations could read this clearly.{' '}
            <span className="italic text-[#C8A97E]">Let&apos;s make it happen.</span>
          </h2>
        </div>

        <button
          id="final-cta-btn"
          type="button"
          onClick={() => onNavigate('contact')}
          className="group inline-flex shrink-0 items-center gap-4 border border-[#F3EFE7]/25 px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-[#F3EFE7] transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B0C0E]"
        >
          <span>Start a Project</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Minimal Hairline Footer */}
      <div className="border-t border-[#F3EFE7]/10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row md:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="font-serif text-[16px] tracking-[0.2em] text-[#F3EFE7]"
          >
            {PROFILE.fullName}
          </button>

          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#767168]">
            Built with precision + data
          </p>

          <div className="flex items-center gap-6 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#ABA599]">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#C8A97E]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#C8A97E]"
            >
              GitHub
            </a>
            <span className="text-[#767168]">© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
