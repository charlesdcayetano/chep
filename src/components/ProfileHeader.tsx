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
import { MotionReveal, AnimatedName } from './MotionReveal'

export default function ProfileHeader() {
  const { language } = useUi()
  const isFil = language === 'fil'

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
          <div className="relative w-fit">
            <img
              src="/images/Portfolio.webp"
              alt={profile.name}
              width={80}
              height={80}
              loading="eager"
              fetchPriority="high"
              className="size-20 rounded-full object-cover border border-border shadow-sm"
            />
            <span
              title="Available for work"
              className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-background"
            />
          </div>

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
              {currentJob.org} · Roxas City, Capiz
            </p>
          </div>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.1}>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {isFil ? (
            <>
              Software developer na nakatuon sa paggawa ng mabilis, maaasahan, at malinis na web
              applications. Founder ng{' '}
              <strong className="text-foreground font-semibold">Chep Technologies</strong> mula
              noong September 20, 2021.
            </>
          ) : (
            <>
              Software developer focused on building fast, reliable web applications and clean user
              interfaces. Founder of{' '}
              <strong className="text-foreground font-semibold">Chep Technologies</strong> since
              September 20, 2021.
            </>
          )}
        </p>
      </MotionReveal>

      {/* Exact kroszborg.co Dashed Skill Pills with Colored Brand Icons */}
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

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Facebook ↗
            </a>
            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              X ↗
            </a>
          </div>
        </div>
      </MotionReveal>
    </header>
  )
}
