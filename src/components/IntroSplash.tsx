import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { CHEP_EASE } from './MotionReveal'

interface IntroSplashProps {
  show: boolean
}

const SPLASH_SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 28,
  mass: 0.9,
}

export default function IntroSplash({ show }: IntroSplashProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: CHEP_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background pointer-events-none"
        >
          <div className="flex flex-col items-center gap-5 text-center px-6">
            <motion.img
              layoutId="chep-intro-avatar"
              src="/images/Portfolio.webp"
              alt={profile.name}
              width={112}
              height={112}
              transition={SPLASH_SPRING}
              className="size-24 sm:size-28 rounded-3xl object-cover border border-border shadow-2xl will-change-transform"
            />

            <motion.span
              layoutId="chep-intro-brand"
              transition={SPLASH_SPRING}
              className="inline-block text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground will-change-transform"
            >
              {profile.handle}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
