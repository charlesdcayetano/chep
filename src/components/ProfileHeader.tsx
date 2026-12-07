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
    { name: 'Laravel 11', icon: <SiLaravel className="size-3.5 text-[#FF2D20]" /> },
    { name: 'React', icon: <SiReact className="size-3.5 text-[#61DAFB]" /> },
    { name: 'Vue 3', icon: <SiVuedotjs className="size-3.5 text-[#4FC08D]" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="size-3.5" /> },
    { name: 'TypeScript', icon: <SiTypescript className="size-3.5 text-[#3178C6]" /> },
    { name: 'MySQL', icon: <SiMysql className="size-3.5 text-[#4479A1]" /> },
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
            <p className="text-muted-foreground text-base font-medium tracking-tight">
              {profile.title}
            </p>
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
              Gumagawa ako ng mga production web system para sa kooperatiba at paaralan —{' '}
              <a
                href="https://linkcoop.site"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-semibold underline underline-offset-4"
              >
                LinkCoop
              </a>{' '}
              at <strong className="text-foreground font-semibold">Dahonari</strong> (Bongbongan
              Elementary School).
            </>
          ) : (
            <>
              I build production web systems for cooperatives and schools —{' '}
              <a
                href="https://linkcoop.site"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-semibold underline underline-offset-4"
              >
                LinkCoop
              </a>{' '}
              and <strong className="text-foreground font-semibold">Dahonari</strong> (Bongbongan
              Elementary School).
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
              className="skill-inner-shadow inline-flex items-center gap-1.5 rounded-md border border-dashed border-black/20 bg-black/5 px-2 py-1 text-xs font-bold text-black dark:border-white/25 dark:bg-[#161616] dark:text-white"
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
              className="btn-inner-shadow inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card text-foreground px-4 text-sm font-medium hover:bg-muted active:scale-[0.98] transition-all"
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
