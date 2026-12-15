import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { CHEP_EASE, IOS_SPRING } from './MotionReveal'

interface IntroSplashProps {
  show: boolean
}

export default function IntroSplash({ show }: IntroSplashProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: CHEP_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background pointer-events-none"
        >
          <div className="flex flex-col items-center gap-4 text-center px-6">
            <motion.img
              layoutId="chep-intro-avatar"
              src="/images/Portfolio.webp"
              alt={profile.name}
              width={72}
              height={72}
              transition={IOS_SPRING}
              className="size-16 sm:size-20 rounded-2xl object-cover border border-border shadow-xl"
            />

            <div className="space-y-1">
              <motion.span
                layoutId="chep-intro-brand"
                transition={IOS_SPRING}
                className="inline-block text-2xl sm:text-3xl font-extrabold tracking-[0.18em] uppercase text-foreground"
              >
                CHEP
              </motion.span>
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, delay: 0.12, ease: CHEP_EASE }}
                className="text-xs sm:text-sm font-medium text-muted-foreground tracking-wide"
              >
                {profile.name}
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
