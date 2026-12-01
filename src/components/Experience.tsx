import { useState } from 'react'
import { experience } from '../data/experience'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

interface JobEntry {
  id: string
  index: string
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
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const entries: JobEntry[] = [
    {
      id: 'pvdci-current',
      index: '01',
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
        index: String(idx + 2).padStart(2, '0'),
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
    <section id="experience" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 01 Work */}
      <div className="ponytail-sh">
        <span className="no holo">01</span>
        <div>{ui.experience}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          2023 — Present · Capiz
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-8">
        <div>
          <h2 className="ponytail-h2 text-foreground">
            {isFil ? (
              <>
                Tunay na institusyon.
                <br />
                <em>Araw-araw na operasyon.</em>
              </>
            ) : (
              <>
                Real institutions.
                <br />
                <em>Daily operational load.</em>
              </>
            )}
          </h2>
          <p className="mt-3 text-base text-[color:var(--soft)] max-w-[58ch]">
            {isFil
              ? 'Mula sa core cooperative platforms at ISP subscriber billing sa PVDCI Coop hanggang sa public health IT operations at 486-oras na Python Level III residency.'
              : 'From core cooperative platforms and ISP subscriber billing at PVDCI Coop to public health IT operations and a 486-hour Python Level III residency.'}
          </p>
        </div>

        {/* ponytail.dev Hairline Ladder List */}
        <ol className="divide-y divide-border border-y border-border">
          {entries.map((job) => {
            const isOpen = !!expandedIds[job.id]

            return (
              <li key={job.id} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleExpand(job.id)}
                  className="w-full text-left grid grid-cols-1 sm:grid-cols-[48px_1fr_auto] gap-2 sm:gap-5 items-baseline group"
                >
                  <span
                    className={`font-mono text-sm ${
                      job.current ? 'holo font-extrabold' : 'text-[color:var(--faint)]'
                    }`}
                  >
                    {job.index}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="font-mono text-base sm:text-lg font-bold text-foreground group-hover:opacity-85 transition-opacity">
                        {job.role}
                      </h3>
                      <span className="text-sm text-muted-foreground">· {job.org}</span>
                      {job.current && (
                        <span className="font-mono text-xs holo font-bold">
                          [{isFil ? 'aktibo' : 'active'}]
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-muted-foreground sm:text-right flex items-center sm:justify-end gap-3">
                    <span>{job.period}</span>
                    <span className="text-[color:var(--faint)]">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-4 sm:pl-[68px] space-y-3.5">
                    <ul className="space-y-2 text-sm text-[color:var(--soft)] leading-relaxed max-w-[68ch]">
                      {job.description.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-[color:var(--faint)] mt-0.5 select-none">
                            ›
                          </span>
                          <span>{formatOutcomeBullet(line)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground pt-1">
                      {job.technologies.map((tech, idx) => (
                        <span key={tech}>
                          {tech}
                          {idx < job.technologies.length - 1 && (
                            <span className="ml-3 text-[color:var(--faint)]">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
