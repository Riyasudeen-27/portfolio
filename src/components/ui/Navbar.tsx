import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

interface NavbarProps {
  onNavigate: (id: string) => void
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLink = (id: string) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#F3EFE7]/10 bg-[#0B0C0E]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Left: Minimal wordmark */}
          <button
            id="nav-logo"
            type="button"
            onClick={() => handleLink('hero')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Scroll to top — Riyasudeen R"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#C8A97E]/45 font-serif text-[12px] tracking-[0.06em] text-[#C8A97E] transition-colors duration-300 group-hover:bg-[#C8A97E] group-hover:text-[#0B0C0E]">
              {PROFILE.shortMark}
            </span>
            <span className="font-serif text-[17px] font-normal tracking-[0.22em] text-[#F3EFE7]">
              RIYAS<span className="text-[#C8A97E]">.</span>
            </span>
          </button>

          {/* Right: Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                type="button"
                onClick={() => handleLink(link.id)}
                className="editorial-link text-[12px] font-normal uppercase tracking-[0.18em] text-[#ABA599] transition-colors duration-300 hover:text-[#F3EFE7]"
              >
                {link.label}
              </button>
            ))}

            <button
              id="nav-cta"
              type="button"
              onClick={() => handleLink('contact')}
              className="group ml-2 inline-flex items-center gap-2 border border-[#C8A97E]/50 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3EFE7] transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B0C0E]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            id="nav-mobile-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-[#F3EFE7]/15 text-[#F3EFE7] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Luxury Fullscreen Mobile Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0C0E] px-6 pb-10 pt-28 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <nav className="flex flex-col border-t border-[#F3EFE7]/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleLink(link.id)}
                  className="flex items-baseline justify-between border-b border-[#F3EFE7]/10 py-5 text-left"
                >
                  <span className="font-serif text-4xl font-light text-[#F3EFE7]">
                    {link.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#C8A97E]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col gap-4"
            >
              <a
                href={PROFILE.emailHref}
                className="font-mono text-[12px] tracking-[0.06em] text-[#ABA599]"
              >
                {PROFILE.email}
              </a>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#767168]">
                <span>{PROFILE.location}</span>
                <a
                  href={PROFILE.resumeUrl}
                  download="Riyasudeen-R-Resume.pdf"
                  className="text-[#C8A97E]"
                >
                  Download Resume ↓
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
