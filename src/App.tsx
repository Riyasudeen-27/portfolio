import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroTurntable } from './components/hero/HeroTurntable'
import { Preloader } from './components/ui/Preloader'
import { CustomCursor } from './components/ui/CustomCursor'
import { Navbar } from './components/ui/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { MarqueeBand } from './components/sections/MarqueeBand'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { SelectedWorkSection } from './components/sections/SelectedWorkSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { WhyWorkSection } from './components/sections/WhyWorkSection'
import { AchievementsSection } from './components/sections/AchievementsSection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'
import { ContactSection } from './components/sections/ContactSection'
import { FooterSection } from './components/sections/FooterSection'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [loadProgress, setLoadProgress] = useState(0)
  const [preloaderVisible, setPreloaderVisible] = useState(true)
  const [preselectedService, setPreselectedService] = useState('')

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleReady = useCallback(() => {
    // Allow crisp progress tick to register visually before fading out
    window.setTimeout(() => {
      setPreloaderVisible(false)
      ScrollTrigger.refresh()
    }, 280)
  }, [])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle)
      scrollToSection('contact')
    },
    [scrollToSection]
  )

  return (
    <div className="relative min-h-screen bg-[#0B0C0E] text-[#F3EFE7]">
      {/* Subtle museum-print matte film grain */}
      <div aria-hidden="true" className="editorial-grain" />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Preloader */}
      <Preloader visible={preloaderVisible} progress={loadProgress} />

      {/* Sticky Minimal Navigation */}
      <Navbar onNavigate={scrollToSection} />

      <main>
        <HeroTurntable
          onLoadProgress={setLoadProgress}
          onReady={handleReady}
          onScrollToSection={scrollToSection}
        />
        <AboutSection />
        <MarqueeBand />
        <ExperienceSection />
        <SelectedWorkSection />
        <SkillsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyWorkSection />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection preselectedType={preselectedService} />
      </main>

      <FooterSection onNavigate={scrollToSection} />
    </div>
  )
}

export default App
