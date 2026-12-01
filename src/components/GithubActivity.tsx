import { useRef } from 'react'
import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'

function githubUsername(url: string): string {
  const last = url.split('/').filter(Boolean).pop()
  return last && !last.includes('.') ? last : 'charlesdcayetano'
}

export default function GithubActivity() {
  const { ui } = useUi()
  const scroller = useRef<HTMLDivElement>(null)
  const username = githubUsername(profile.github)

  function showLatest() {
    const el = scroller.current
    if (el) el.scrollLeft = el.scrollWidth
  }

  return (
    <section id="github" className="scroll-mt-24 ponytail-sec">
      <div className="ponytail-sh">
        <span className="no holo">06.1</span>
        <div>{ui.githubLabel}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          Commit Telemetry
        </div>
      </div>

      <div className="chep-sec-body space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-mono text-lg sm:text-xl font-extrabold text-foreground tracking-tight">
            github.com/{username}
          </h3>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            {ui.viewGithub} →
          </a>
        </div>

        <div
          ref={scroller}
          className="overflow-x-auto rounded-2xl border border-border bg-card p-5"
        >
          <img
            src={`https://ghchart.rshah.org/000000/${username}`}
            alt={ui.githubChartAlt(profile.name)}
            width={722}
            height={112}
            loading="lazy"
            decoding="async"
            onLoad={showLatest}
            className="h-auto w-full min-w-[540px] grayscale dark:invert transition-opacity duration-300"
          />
        </div>
      </div>
    </section>
  )
}
