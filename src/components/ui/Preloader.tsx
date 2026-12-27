import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../../data/portfolioData'

interface PreloaderProps {
  visible: boolean
  progress: number
}

export function Preloader({ visible, progress }: PreloaderProps) {
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0C0E] px-6"
          aria-live="polite"
          aria-label="Loading portfolio experience"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C8A97E]/60" />
              <span className="font-serif text-[clamp(1.8rem,4vw,2.7rem)] font-light tracking-[0.26em] text-[#F3EFE7]">
                {PROFILE.brandMark}
              </span>
              <span className="h-px w-8 bg-[#C8A97E]/60" />
            </div>

            <div className="w-[220px] sm:w-[260px]">
              <div className="h-px w-full overflow-hidden bg-[#F3EFE7]/12">
                <div
                  className="h-full bg-[#C8A97E] transition-transform duration-300 ease-out origin-left"
                  style={{ transform: `scaleX(${clamped / 100})` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#767168]">
                <span>Loading experience</span>
                <span className="tabular-nums text-[#C8A97E]">
                  {String(clamped).padStart(2, '0')}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
