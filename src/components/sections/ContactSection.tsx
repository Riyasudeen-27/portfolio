import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

interface ContactSectionProps {
  preselectedType: string
}

const PROJECT_TYPES = [
  'Full-Time Role (MIS / Data Analyst)',
  'Executive Power BI Dashboards',
  'Centralized MIS Reporting',
  'SQL Analytics & Automation',
  'ERP & Procurement Reconciliation',
  'KPI Governance & Audit Readiness',
  'General Inquiry',
]

export function ContactSection({ preselectedType }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (preselectedType) {
      const match = PROJECT_TYPES.find((t) =>
        t.toLowerCase().includes(preselectedType.toLowerCase().split(' ')[0])
      )
      setProjectType(match ?? preselectedType)
      setSubmitted(false)
    }
  }, [preselectedType])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    // Compose real mailto fallback so no message is lost in static hosting
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInquiry Type: ${projectType}\n\n${message}`
    )
    window.open(`${PROFILE.emailHref}?subject=${subject}&body=${body}`, '_blank', 'noopener')
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#F3EFE7]/10 bg-[#111316] py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left direct info */}
          <div className="lg:col-span-5">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
              <span className="h-px w-8 bg-[#C8A97E]/70" />
              09 — Contact
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.6rem,4.6vw,4.3rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F3EFE7]"
            >
              Have an idea?{' '}
              <span className="italic text-[#C8A97E]">Let&apos;s build it.</span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[15px] font-light leading-[1.75] text-[#ABA599]">
              Whether you are hiring an MIS Coordinator or Data Analyst in Doha, automating executive Power BI dashboards, or cleaning up ERP reconciliation — let&apos;s talk.
            </p>

            {/* Real direct contact details */}
            <div className="mt-12 space-y-6 border-t border-[#F3EFE7]/10 pt-9">
              <div className="flex items-start justify-between gap-4">
                <a
                  href={PROFILE.emailHref}
                  className="group flex items-center gap-3 text-[15px] text-[#F3EFE7] transition-colors hover:text-[#C8A97E]"
                >
                  <Mail className="h-4 w-4 text-[#C8A97E]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#767168] transition-colors hover:text-[#C8A97E]"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8A97E]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 text-[15px] text-[#F3EFE7] transition-colors hover:text-[#C8A97E]"
              >
                <Phone className="h-4 w-4 text-[#C8A97E]" />
                <span>{PROFILE.phone}</span>
              </a>

              <p className="flex items-center gap-3 text-[14px] text-[#ABA599]">
                <MapPin className="h-4 w-4 text-[#C8A97E]" />
                <span>{PROFILE.location} · {PROFILE.visaStatus}</span>
              </p>

              <div className="flex flex-wrap gap-6 pt-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F3EFE7]"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A97E]" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F3EFE7]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A97E]" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Riyasudeen-R-Resume.pdf"
                  className="editorial-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A97E]"
                >
                  Resume PDF ↓
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 lg:pl-10">
            <form
              onSubmit={handleSubmit}
              className="border border-[#F3EFE7]/10 bg-[#0B0C0E] p-7 sm:p-10 md:p-12"
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#ABA599]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Al-Mansoor"
                    className="w-full border-b border-[#F3EFE7]/20 bg-transparent py-3 text-[15px] text-[#F3EFE7] placeholder-[#767168]/70 transition-colors focus:border-[#C8A97E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#ABA599]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border-b border-[#F3EFE7]/20 bg-transparent py-3 text-[15px] text-[#F3EFE7] placeholder-[#767168]/70 transition-colors focus:border-[#C8A97E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="contact-type"
                  className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#ABA599]"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full border-b border-[#F3EFE7]/20 bg-[#0B0C0E] py-3 text-[15px] text-[#F3EFE7] transition-colors focus:border-[#C8A97E] focus:outline-none"
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-[#0B0C0E] text-[#F3EFE7]">
                      {t}
                    </option>
                  ))}
                  {!PROJECT_TYPES.includes(projectType) && (
                    <option value={projectType} className="bg-[#0B0C0E] text-[#F3EFE7]">
                      {projectType}
                    </option>
                  )}
                </select>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="contact-message"
                  className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#ABA599]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your role, project scope, timeline, or reporting challenge..."
                  className="w-full resize-none border-b border-[#F3EFE7]/20 bg-transparent py-3 text-[15px] leading-[1.65] text-[#F3EFE7] placeholder-[#767168]/70 transition-colors focus:border-[#C8A97E] focus:outline-none"
                />
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <button
                  id="contact-submit"
                  type="submit"
                  className="group inline-flex items-center gap-3 border border-[#C8A97E] bg-[#C8A97E] px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.2em] text-[#0B0C0E] transition-all duration-300 hover:bg-[#F3EFE7] hover:border-[#F3EFE7]"
                >
                  <span>Let&apos;s Build</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {submitted && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C8A97E]">
                    Email draft opened — thank you, {name.split(' ')[0]}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
