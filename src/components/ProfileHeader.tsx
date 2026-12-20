import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { FaGithub, FaLinkedin, FaFacebook, FaXTwitter } from 'react-icons/fa6'
import {
  SiLaravel,
  SiReact,
  SiVuedotjs,
  SiNextdotjs,
  SiTypescript,
  SiMysql,
} from 'react-icons/si'
import { profile } from '../data/profile'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'
import { MotionReveal, AnimatedName, IOS_SPRING } from './MotionReveal'

export default function ProfileHeader() {
  const { language } = useUi()
  const isFil = language === 'fil'
  const [avatarOpen, setAvatarOpen] = useState(false)

  useEffect(() => {
    if (!avatarOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAvatarOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [avatarOpen])

  const coreStack = [
    { name: 'Laravel 11', icon: <SiLaravel aria-hidden="true" className="size-3.5 text-[#FF2D20]" /> },
    { name: 'React', icon: <SiReact aria-hidden="true" className="size-3.5 text-[#61DAFB]" /> },
    { name: 'Vue 3', icon: <SiVuedotjs aria-hidden="true" className="size-3.5 text-[#4FC08D]" /> },
    { name: 'Next.js', icon: <SiNextdotjs aria-hidden="true" className="size-3.5" /> },
    { name: 'TypeScript', icon: <SiTypescript aria-hidden="true" className="size-3.5 text-[#3178C6]" /> },
    { name: 'MySQL', icon: <SiMysql aria-hidden="true" className="size-3.5 text-[#4479A1]" /> },
  ]

  return (
    <header className="flex flex-col gap-6">
      <MotionReveal delay={0.04}>
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => {
              playClick()
              setAvatarOpen(true)
            }}
            aria-label={isFil ? 'Tingnan ang profile picture' : 'View profile picture'}
            title={isFil ? 'Tingnan ang profile picture' : 'View profile picture'}
            className="relative w-fit rounded-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            <img
              src="/images/Portfolio.webp"
              alt={profile.name}
              width={80}
              height={80}
              loading="eager"
              fetchPriority="high"
              className="size-20 rounded-full object-cover border border-border shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <span
              title="Available for work"
              className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-background"
            />
          </button>

          <div className="flex flex-col gap-1.5">
            <AnimatedName
              text={profile.name}
              className="text-foreground text-[2.25rem] sm:text-[2.45rem] leading-[1.05] font-extrabold tracking-[-0.03em]"
            />
            <AnimatedName
              as="p"
              text={profile.title}
              className="text-muted-foreground text-base font-medium tracking-tight"
            />
            <p className="font-mono text-xs text-muted-foreground">
              {currentJob.org} - Pontevedra, Capiz
            </p>
          </div>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.1}>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {isFil ? (
            <>
              Software developer na nakatuon sa pagbuo ng mabilis, maaasahan, at{' '}
              <strong className="text-foreground font-semibold">user-friendly systems</strong> na
              may malinis na interface.
            </>
          ) : (
            <>
              Software developer focused on developing fast, reliable, and{' '}
              <strong className="text-foreground font-semibold">user-friendly systems</strong> with
              clean interfaces.
            </>
          )}
        </p>
      </MotionReveal>

      {/* Dashed Skill Pills with Colored Brand Icons */}
      <MotionReveal delay={0.15}>
        <div className="inline-flex flex-wrap items-center gap-1.5">
          {coreStack.map((tech) => (
            <span
              key={tech.name}
              className="skill-inner-shadow inline-flex items-center gap-1.5 rounded-md border border-dashed border-black/20 bg-black/5 px-2 py-1 text-xs font-bold text-black dark:border-[#1e293b] dark:bg-[#1e293b]/70 dark:text-[#f8fafc]"
            >
              {tech.icon}
              <span>{tech.name}</span>
            </span>
          ))}
        </div>
      </MotionReveal>

      {/* Action Buttons + Social Links */}
      <MotionReveal delay={0.2}>
        <div className="flex flex-col gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#contact"
              onClick={playClick}
              className="btn-inner-shadow inline-flex h-10 items-center justify-center rounded-lg bg-foreground text-background px-4 text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
            >
              {isFil ? 'Mag-email sa akin' : 'Email me'}
            </a>

            <a
              href="#projects"
              onClick={playClick}
              className="btn-inner-shadow inline-flex h-10 items-center justify-center rounded-lg border border-border bg-white/70 dark:bg-[#060d1f]/75 backdrop-blur-xl text-foreground px-4 text-sm font-medium hover:bg-muted active:scale-[0.98] transition-all"
            >
              {isFil ? '10 Proyekto ↓' : 'View projects ↓'}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaGithub aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaLinkedin aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaFacebook aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              title="X"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaXTwitter aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </MotionReveal>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {avatarOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={profile.name}
                className="fixed inset-0 z-[90] flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setAvatarOpen(false)}
                  className="fixed inset-0 bg-black/75 backdrop-blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={IOS_SPRING}
                  className="relative z-10 max-w-sm w-full rounded-3xl border border-border bg-white/95 dark:bg-[#020817]/95 backdrop-blur-2xl p-3 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setAvatarOpen(false)}
                    aria-label="Close preview"
                    className="absolute top-4 right-4 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-md border border-border text-foreground hover:opacity-80 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                  <img
                    src="/images/Portfolio.webp"
                    alt={profile.name}
                    className="w-full aspect-square rounded-2xl object-cover"
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  )
}
