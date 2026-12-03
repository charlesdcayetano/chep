import { useState } from 'react'
import { experience } from '../data/experience'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

interface JobEntry {
  id: string
  role: string
  org: string
  period: string
  location?: string
  description: string[]
  technologies: string[]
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

  const entries: JobEntry[] = [
    {
      id: 'pvdci-current',
      role: t(currentJob.role),
      org: currentJob.org,
      period: isFil ? 'Nob 2025 — Kasalukuyan' : 'Nov 2025 — Present',
      location: 'Roxas City, Capiz',
      description: currentJob.description.map((line) => t(line)),
      technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Tailwind CSS', 'JavaScript'],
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
    <section id="experience" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {ui.experience}
        </h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          2023 — {isFil ? 'Kasalukuyan' : 'Present'}
        </span>
      </div>

      <div className="divide-y divide-border">
        {entries.map((job) => {
          const isOpen = !!expandedIds[job.id]
          return (
            <div key={job.id} className="py-6 first:pt-2">
              <button
                type="button"
                onClick={() => toggleExpand(job.id)}
                className="w-full text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 group"
              >
                <div>
                  <h3 className="text-base font-semibold text-foreground group-hover:underline underline-offset-4">
                    {job.role}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {job.org} · {job.location}
                  </p>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                  <span>{job.period}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </div>
              </button>

              {isOpen && (
                <div className="mt-4 space-y-4">
                  <ul className="space-y-2.5 text-sm text-[color:var(--soft)] leading-[1.75]">
                    {job.description.map((line, i) => (
                      <li key={i} className="pl-4 relative">
                        <span className="absolute left-0 top-0 text-muted-foreground">–</span>
                        {formatOutcomeBullet(line)}
                      </li>
                    ))}
                  </ul>

                  <p className="font-mono text-xs text-muted-foreground">
                    {job.technologies.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
