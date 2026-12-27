import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HERO_FRAME_MANIFEST, HERO_HAS_FULL_360 } from './heroFrames'
import { PROFILE } from '../../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

interface HeroTurntableProps {
  onLoadProgress: (progress: number) => void
  onReady: () => void
  onScrollToSection: (id: string) => void
}

/** Sharp-hold studio curve: holds crisp keyframes cleanly and glides briskly through midpoint */
function studioHoldEase(t: number): number {
  if (t < 0.28) return 0
  if (t > 0.72) return 1
  const n = (t - 0.28) / 0.44
  return n * n * (3 - 2 * n)
}

export function HeroTurntable({
  onLoadProgress,
  onReady,
  onScrollToSection,
}: HeroTurntableProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const leftCopyRef = useRef<HTMLDivElement>(null)
  const rightCopyRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  const imagesRef = useRef<HTMLImageElement[]>([])
  const progressRef = useRef(0)
  const [fallbackVisible, setFallbackVisible] = useState(true)

  // Draw current portrait blend directly onto high-DPI canvas (constant scale, perfectly centered)
  const renderFrame = (scrollProgress: number) => {
    const canvas = canvasRef.current
    const imgs = imagesRef.current
    if (!canvas || imgs.length === 0 || !imgs[0]?.complete) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = canvas.width / dpr
    const height = canvas.height / dpr

    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Seamless obsidian background matching graded portrait edges
    ctx.fillStyle = '#0B0C0E'
    ctx.fillRect(0, 0, width, height)

    const p = Math.max(0, Math.min(1, scrollProgress))

    // Resolve adjacent keyframes & blend factor
    let imgA = imgs[0]
    let imgB = imgs[0]
    let blend = 0
    let shiftX = 0 // Subtle horizontal studio parallax (never zooming or scaling!)
    let lightSweep = 0 // -1 to +1 directional studio key light sheen

    if (HERO_HAS_FULL_360 && imgs.length >= 4) {
      // True linear circular 0° -> 360° frame scrubber when all rear/side frames are supplied
      const exactIdx = p * imgs.length
      const idxA = Math.floor(exactIdx) % imgs.length
      const idxB = (idxA + 1) % imgs.length
      imgA = imgs[idxA]
      imgB = imgs[idxB]
      blend = studioHoldEase(exactIdx - Math.floor(exactIdx))
      lightSweep = Math.sin(p * Math.PI * 2)
    } else if (imgs.length >= 3) {
      // Studio 3-angle photographic arc:
      // 0.00 (front) -> 0.25 (+45° right 3/4) -> 0.50 (front) -> 0.75 (-45° left 3/4) -> 1.00 (exact original front)
      const front = imgs[0]
      const right34 = imgs[1]
      const left34 = imgs[imgs.length - 1]

      if (p < 0.25) {
        const raw = p / 0.25
        const local = studioHoldEase(raw)
        imgA = front
        imgB = right34
        blend = local
        shiftX = -raw * 4
        lightSweep = local
      } else if (p < 0.5) {
        const raw = (p - 0.25) / 0.25
        const local = studioHoldEase(raw)
        imgA = right34
        imgB = front
        blend = local
        shiftX = -(1 - raw) * 4
        lightSweep = 1 - local
      } else if (p < 0.75) {
        const raw = (p - 0.5) / 0.25
        const local = studioHoldEase(raw)
        imgA = front
        imgB = left34
        blend = local
        shiftX = raw * 4
        lightSweep = -local
      } else {
        const raw = (p - 0.75) / 0.25
        const local = studioHoldEase(raw)
        imgA = left34
        imgB = front
        blend = local
        shiftX = (1 - raw) * 4
        lightSweep = -(1 - local)
      }
    }

    // Keep subject constant in scale, perfectly centered vertically & horizontally
    const imgRatio = imgA.naturalWidth / imgA.naturalHeight
    const drawH = height
    const drawW = drawH * imgRatio
    const drawX = (width - drawW) / 2
    const drawY = (height - drawH) / 2

    // Base frame
    ctx.globalAlpha = 1
    ctx.drawImage(imgA, drawX + shiftX * 0.35, drawY, drawW, drawH)

    // Blended adjacent angle for smooth studio turn without heavy double-exposure
    if (blend > 0.004 && imgB !== imgA && imgB.complete) {
      ctx.globalAlpha = blend
      ctx.drawImage(imgB, drawX - (1 - blend) * (shiftX * 0.2), drawY, drawW, drawH)
    }

    ctx.globalAlpha = 1

    // Subtle moving warm Rembrandt studio rim sheen synced strictly to scroll angle
    const gradX = width * (0.5 + lightSweep * 0.28)
    const sheen = ctx.createRadialGradient(
      gradX,
      height * 0.36,
      width * 0.04,
      gradX,
      height * 0.36,
      width * 0.52
    )
    sheen.addColorStop(0, 'rgba(200, 169, 126, 0.045)')
    sheen.addColorStop(0.5, 'rgba(200, 169, 126, 0.012)')
    sheen.addColorStop(1, 'rgba(11, 12, 14, 0)')
    ctx.globalCompositeOperation = 'screen'
    ctx.fillStyle = sheen
    ctx.fillRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'source-over'

    // Wide seamless perimeter melt directly into #0B0C0E so zero backdrop glow is visible
    const sideFadeLeft = ctx.createLinearGradient(0, 0, width * 0.22, 0)
    sideFadeLeft.addColorStop(0, '#0B0C0E')
    sideFadeLeft.addColorStop(0.45, 'rgba(11, 12, 14, 0.65)')
    sideFadeLeft.addColorStop(1, 'rgba(11, 12, 14, 0)')
    ctx.fillStyle = sideFadeLeft
    ctx.fillRect(0, 0, width * 0.22, height)

    const sideFadeRight = ctx.createLinearGradient(width * 0.78, 0, width, 0)
    sideFadeRight.addColorStop(0, 'rgba(11, 12, 14, 0)')
    sideFadeRight.addColorStop(0.55, 'rgba(11, 12, 14, 0.65)')
    sideFadeRight.addColorStop(1, '#0B0C0E')
    ctx.fillStyle = sideFadeRight
    ctx.fillRect(width * 0.78, 0, width * 0.22, height)

    const bottomFade = ctx.createLinearGradient(0, height * 0.82, 0, height)
    bottomFade.addColorStop(0, 'rgba(11, 12, 14, 0)')
    bottomFade.addColorStop(1, '#0B0C0E')
    ctx.fillStyle = bottomFade
    ctx.fillRect(0, height * 0.82, width, height * 0.18)

    const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.14)
    topFade.addColorStop(0, '#0B0C0E')
    topFade.addColorStop(1, 'rgba(11, 12, 14, 0)')
    ctx.fillStyle = topFade
    ctx.fillRect(0, 0, width, height * 0.14)

    ctx.restore()
  }

  // Size canvas cleanly to match portrait container at device pixel ratio
  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const nextW = Math.max(1, Math.round(rect.width * dpr))
    const nextH = Math.max(1, Math.round(rect.height * dpr))
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW
      canvas.height = nextH
    }
    renderFrame(progressRef.current)
  }

  // Preload critical hero frames
  useEffect(() => {
    let loaded = 0
    const total = HERO_FRAME_MANIFEST.length
    const imgs: HTMLImageElement[] = []

    const finishOne = () => {
      loaded += 1
      onLoadProgress(Math.round((loaded / total) * 100))
      if (loaded === 1 && imgs[0]?.complete) {
        resizeCanvas()
        setFallbackVisible(false)
      }
      if (loaded === total) {
        resizeCanvas()
        setFallbackVisible(false)
        onReady()
      }
    }

    HERO_FRAME_MANIFEST.forEach((entry, index) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = finishOne
      img.onerror = finishOne
      img.src = entry.src
      imgs[index] = img
    })

    imagesRef.current = imgs

    // Safety fallback so preloader never hangs on slow networks
    const safetyTimer = window.setTimeout(() => {
      onLoadProgress(100)
      onReady()
    }, 3200)

    const onResize = () => resizeCanvas()
    window.addEventListener('resize', onResize)

    return () => {
      window.clearTimeout(safetyTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // GSAP ScrollTrigger pinning + smooth linear scrubbing
  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        renderFrame(0)
        return
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=240%',
        pin: stage,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress
          progressRef.current = p
          renderFrame(p)

          // Fade bottom scroll indicator out immediately once scrolling begins
          if (scrollHintRef.current) {
            const hintOpacity = Math.max(0, 1 - p * 8.5)
            scrollHintRef.current.style.opacity = String(hintOpacity)
            scrollHintRef.current.style.transform = `translate3d(-50%, ${p * 24}px, 0)`
          }

          // Subtle edge hairline progress bar along bottom of hero stage
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`
          }

          // Gentle typographic breathing around the portrait (never overlapping face)
          if (leftCopyRef.current) {
            const shift = p * -18
            const fade = p > 0.86 ? 1 - (p - 0.86) / 0.14 : 1
            leftCopyRef.current.style.transform = `translate3d(0, ${shift}px, 0)`
            leftCopyRef.current.style.opacity = String(Math.max(0.25, fade))
          }
          if (rightCopyRef.current) {
            const shift = p * 18
            const fade = p > 0.86 ? 1 - (p - 0.86) / 0.14 : 1
            rightCopyRef.current.style.transform = `translate3d(0, ${shift}px, 0)`
            rightCopyRef.current.style.opacity = String(Math.max(0.25, fade))
          }
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Riyasudeen R — Interactive Hero Portrait"
      className="relative w-full bg-[#0B0C0E]"
    >
      <div
        ref={stageRef}
        className="relative flex h-screen min-h-[680px] w-full items-center justify-center overflow-hidden bg-[#0B0C0E]"
      >
        {/* Subtle studio radial ambient warmth deep behind the portrait (zero glare, zero purple) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 50% 48%, rgba(200, 169, 126, 0.06) 0%, rgba(17, 19, 22, 0.4) 48%, rgba(11, 12, 14, 1) 82%)',
          }}
        />

        {/* CENTERED HALF-BODY PORTRAIT VISUAL — zero text, logos, watermarks, or overlays on the subject */}
        <div
          data-cursor="explore"
          className="pointer-events-auto relative z-10 flex h-[78vh] max-h-[860px] min-h-[420px] w-auto items-center justify-center sm:h-[82vh] lg:h-[86vh] lg:translate-y-4 -translate-y-8"
          style={{ aspectRatio: '3 / 4' }}
        >
          {fallbackVisible && (
            <img
              src="/hero/frame_000.webp"
              alt="Portrait of Riyasudeen R, MIS Coordinator and Data Analyst"
              className="hero-portrait-mask h-full w-full object-cover object-top"
            />
          )}
          <canvas
            ref={canvasRef}
            aria-label="Interactive studio portrait of Riyasudeen R wearing a dark charcoal blazer and crisp white shirt"
            role="img"
            className={`hero-portrait-mask h-full w-full block ${fallbackVisible ? 'sr-only' : ''}`}
          />
        </div>

        {/* DESKTOP LEFT EDITORIAL COPY — framed cleanly outside the portrait */}
        <div
          ref={leftCopyRef}
          className="pointer-events-none absolute left-6 top-[56%] z-20 hidden -translate-y-1/2 lg:left-12 lg:block xl:left-16 max-w-[330px] xl:max-w-[380px] will-change-transform"
        >
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8A97E]">
            <span className="h-px w-8 bg-[#C8A97E]/70" />
            {PROFILE.roleLabel}
          </p>
          <h1 className="font-serif text-[clamp(2.8rem,4.5vw,4.9rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#F3EFE7]">
            {PROFILE.heroHeadlineTop}
            <span className="mt-1 block italic font-normal text-[#F3EFE7]">
              {PROFILE.heroHeadlineItalic}
            </span>
          </h1>
        </div>

        {/* DESKTOP RIGHT EDITORIAL COPY & CTAs — framed cleanly outside the portrait */}
        <div
          ref={rightCopyRef}
          className="pointer-events-auto absolute right-6 top-[58%] z-20 hidden -translate-y-1/2 lg:right-12 lg:flex lg:flex-col lg:items-end lg:text-right xl:right-16 max-w-[300px] xl:max-w-[340px] will-change-transform"
        >
          <p className="mb-8 text-[14.5px] leading-[1.7] font-light text-[#ABA599]">
            {PROFILE.heroSupport}
          </p>
          <div className="flex flex-col items-end gap-4">
            <button
              id="hero-cta-work"
              type="button"
              onClick={() => onScrollToSection('work')}
              className="group inline-flex items-center gap-3 border border-[#F3EFE7]/25 bg-[#F3EFE7] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[#0B0C0E] transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#C8A97E]"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              id="hero-cta-contact"
              type="button"
              onClick={() => onScrollToSection('contact')}
              className="editorial-link text-[12px] font-normal uppercase tracking-[0.2em] text-[#F3EFE7]/85 transition-colors hover:text-[#C8A97E]"
            >
              Let&apos;s Work Together
            </button>
          </div>
          <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#767168]">
            {PROFILE.location} · 5 Yrs Experience
          </p>
        </div>

        {/* MOBILE-SPECIFIC COMPOSITION — text cleanly below lower torso, NEVER covering the face */}
        <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-6 pb-14 pt-20 text-center lg:hidden bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/92 to-transparent">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8A97E]">
            {PROFILE.roleLabel}
          </p>
          <p className="font-serif text-[clamp(2.2rem,9.2vw,3.1rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#F3EFE7]">
            {PROFILE.heroHeadlineTop}{' '}
            <span className="italic">{PROFILE.heroHeadlineItalic}</span>
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onScrollToSection('work')}
              className="inline-flex items-center gap-2 bg-[#F3EFE7] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#0B0C0E]"
            >
              View Work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('contact')}
              className="inline-flex items-center gap-2 border border-[#F3EFE7]/25 px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#F3EFE7]"
            >
              Contact
            </button>
          </div>
        </div>

        {/* BOTTOM SCROLL INDICATOR — fades out cleanly as scroll begins */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex will-change-transform"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#ABA599]">
            Scroll to explore
          </span>
          <ArrowDown className="h-3.5 w-3.5 text-[#C8A97E] animate-bounce" />
        </div>

        {/* Ultra-thin hairline scroll progress bar at bottom edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-px bg-[#F3EFE7]/[0.06]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[#C8A97E]/75 will-change-transform"
          />
        </div>
      </div>
    </section>
  )
}
