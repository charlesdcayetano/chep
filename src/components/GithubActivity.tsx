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
    <section id="github" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {ui.githubLabel}
        </h2>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          @{username} ↗
        </a>
      </div>

      <div ref={scroller} className="overflow-x-auto rounded-xl border border-border bg-white/75 dark:bg-[#060d1f]/78 backdrop-blur-xl backdrop-saturate-150 p-4 sm:p-5">
        <img
          src={`https://ghchart.rshah.org/26a641/${username}`}
          alt={ui.githubChartAlt(profile.name)}
          width={722}
          height={112}
          loading="lazy"
          decoding="async"
          onLoad={showLatest}
          className="h-auto w-full min-w-[540px]"
        />
      </div>
    </section>
  )
}
