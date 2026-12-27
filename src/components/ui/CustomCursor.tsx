import { useEffect, useRef, useState } from 'react'

type CursorMode = 'default' | 'pointer' | 'view' | 'explore'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-active')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target as HTMLElement | null
      if (!target) {
        setMode('default')
        return
      }

      const explicitCursor = target.closest('[data-cursor]')?.getAttribute('data-cursor')
      if (explicitCursor === 'view') {
        setMode('view')
      } else if (explicitCursor === 'explore') {
        setMode('explore')
      } else if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        setMode('pointer')
      } else {
        setMode('default')
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  const label = mode === 'view' ? 'VIEW' : mode === 'explore' ? 'EXPLORE' : ''
  const expanded = mode === 'pointer' || mode === 'view' || mode === 'explore'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Inner precision dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#C8A97E] transition-opacity duration-200 will-change-transform"
        style={{ opacity: label ? 0 : 1 }}
      />

      {/* Outer trailing ring / contextual label */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-out will-change-transform ${
          label
            ? 'h-20 w-20 border-[#C8A97E]/70 bg-[#0B0C0E]/75 backdrop-blur-sm'
            : expanded
              ? 'h-11 w-11 border-[#C8A97E]/60 bg-[#C8A97E]/10'
              : 'h-7 w-7 border-[#F3EFE7]/30 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-mono text-[9.5px] font-medium tracking-[0.22em] text-[#F3EFE7]">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
