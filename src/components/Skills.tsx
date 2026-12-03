import { skillGroups } from '../data/stack'
import { useUi } from '../i18n/useUi'

export default function Skills() {
  const { ui } = useUi()

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {ui.skills}
        </h2>
      </div>

      <dl className="divide-y divide-border">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="py-4 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 items-baseline"
          >
            <dt className="text-xs font-medium text-muted-foreground">
              {ui.skillGroups[group.label] ?? group.label}
            </dt>
            <dd className="text-sm text-foreground leading-relaxed m-0">
              {group.skills.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
