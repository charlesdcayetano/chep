import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { experience } from '../data/experience'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'
import { CHEP_EASE, MotionReveal, StaggerItem } from './MotionReveal'

interface JobEntry {
  id: string
  role: string
  org: string
  period: string
  location?: string
  description: string[]
  technologies: string[]
  current?: boolean
}

function formatOutcomeBullet(text: string) {
  const parts = text.split(/(\b\d+(?:[+/-]\d+)*(?:-hour|-oras|%|ms|h)?\b|linkcoop\.site)/gi)
  return parts.map((part, idx) => {
    if (/^(\d+(?:[+/-]\d+)*(?:-hour|-oras|%|ms|h)?|linkcoop\.site)$/i.test(part)) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part}
        </strong>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export default function Experience() {
  const { ui, t, language } = useUi()
  const isFil = language === 'fil'

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'pvdci-current': true,
    'exp-0': true,
  })

  const toggleExpand = (id: string) => {
    playClick()
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const monogram = (org: string) => {
    if (org.toLowerCase().includes('pvdci')) return 'PV'
    if (org.toLowerCase().includes('independent')) return 'IP'
    if (org.toLowerCase().includes('bailan')) return 'BH'
    if (org.toLowerCase().includes('digital business')) return 'DB'
    return org.slice(0, 2).toUpperCase()
  }

  const entries: JobEntry[] = [
    {
      id: 'pvdci-current',
      role: t(currentJob.role),
      org: currentJob.org,
      period: isFil ? 'Nob 2025 — Kasalukuyan' : 'Nov 2025 — Present',
      location: 'Roxas City, Capiz',
      description: currentJob.description.map((line) => t(line)),
      technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      current: true,
    },
    ...experience
      .filter((item) => !/pvdci/i.test(String(item.org)))
      .map((item, idx) => ({
        id: `exp-${idx}`,
        role: t(item.role),
        org: t(item.org),
        period: t(item.period),
        location: item.location ? t(item.location) : 'Philippines',
        description: item.description.map((line) => t(line)),
        technologies: item.role.toLowerCase().includes('python')
          ? ['Python 3', 'OOP', 'MySQL']
          : ['React', 'Vue 3', 'Inertia.js', 'Laravel', 'MySQL'],
      })),
  ]

  return (
    <MotionReveal>
      <section id="experience" className="scroll-mt-24 space-y-6">
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            {ui.experience}
          </h2>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            2023 — {isFil ? 'Kasalukuyan' : 'Present'}
          </span>
        </div>

        {/* Expandable Experience Cards */}
        <div className="space-y-3.5">
          {entries.map((job, idx) => {
            const isOpen = !!expandedIds[job.id]
            return (
              <StaggerItem key={job.id} index={idx}>
              <div
                className="rounded-2xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 overflow-hidden transition-colors hover:border-foreground/30"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(job.id)}
                  className="w-full text-left p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 active:scale-[0.992] transition-transform duration-150"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold border ${
                        job.current
                          ? 'bg-foreground text-background border-foreground'
                          : 'bg-muted text-foreground border-border'
                      }`}
                    >
                      {monogram(job.org)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm sm:text-base font-semibold text-foreground">
                          {job.role}
                        </h3>
                        {job.current && (
                          <span className="rounded-full bg-foreground text-background px-2 py-0.5 font-mono text-[10px]">
                            {isFil ? 'Aktibo' : 'Current'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {job.org} · {job.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                    <span>{job.period}</span>
                    <span className="text-foreground">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: CHEP_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-3.5 border-t border-border space-y-4">
                        <div className="space-y-2">
                          <p className="text-[11px] font-medium text-muted-foreground">
                            {isFil ? 'Mga Teknolohiya at Tool' : 'Technologies & Tools'}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {job.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="skill-inner-shadow rounded-md border border-dashed border-black/20 bg-black/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-black dark:border-[#1e293b] dark:bg-[#1e293b]/70 dark:text-[#f8fafc]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <ul className="space-y-2 text-sm text-[color:var(--soft)] leading-[1.75]">
                          {job.description.map((line, i) => (
                            <li key={i} className="pl-4 relative">
                              <span className="absolute left-0 top-0 text-muted-foreground">–</span>
                              {formatOutcomeBullet(line)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              </StaggerItem>
            )
          })}
        </div>
      </section>
    </MotionReveal>
  )
}
