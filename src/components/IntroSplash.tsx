import { AnimatePresence, motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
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
          transition={{ duration: 0.5, ease: CHEP_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background px-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.4, ease: CHEP_EASE }}
            className="w-full max-w-md space-y-5"
          >
            {/* Header: Circular Avatar + Name + Role + Social Icons */}
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-4 sm:gap-5">
              <motion.img
                layoutId="chep-intro-avatar"
                src="/images/Portfolio.webp"
                alt={profile.name}
                width={88}
                height={88}
                transition={SPLASH_SPRING}
                className="size-20 sm:size-24 rounded-full object-cover border border-border shadow-md shrink-0 will-change-transform"
              />

              <div className="min-w-0 space-y-1">
                <motion.span
                  transition={SPLASH_SPRING}
                  className="block text-xl sm:text-2xl font-bold tracking-tight text-foreground will-change-transform"
                >
                  {profile.name}
                </motion.span>
                <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                  {profile.title} at <strong className="font-semibold text-foreground">PVDCI</strong>
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-3.5 pt-1 text-muted-foreground">
                  <FaXTwitter className="size-3.5" />
                  <FaLinkedin className="size-3.5" />
                  <FaGithub className="size-3.5" />
                  <Globe className="size-3.5" />
                </div>
              </div>
            </div>

            {/* Bio */}
            <p className="text-xs sm:text-sm text-center sm:text-left text-muted-foreground leading-relaxed">
              Software developer focused on building fast, reliable web applications and clean user
              interfaces. Founder of{' '}
              <strong className="font-semibold text-foreground">Chep Technologies</strong> since
              September 20, 2021.
            </p>

            {/* Real Stats Row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 border-y border-border py-4 text-center sm:text-left">
              <div>
                <div className="text-lg font-bold text-foreground tabular-nums">11</div>
                <div className="text-xs text-muted-foreground">Projects</div>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground tabular-nums">14</div>
                <div className="text-xs text-muted-foreground">Certifications</div>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground tabular-nums">2021</div>
                <div className="text-xs text-muted-foreground">Chep Tech</div>
              </div>
            </div>

            {/* Action Buttons Preview */}
            <div className="grid grid-cols-2 gap-3">
              <div className="inline-flex h-10 items-center justify-center rounded-lg bg-foreground text-background text-sm font-medium">
                View Portfolio
              </div>
              <div className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card text-foreground text-sm font-medium">
                Email me
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
