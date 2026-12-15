import { skillGroups } from '../data/stack'
import { useUi } from '../i18n/useUi'
import { StaggerItem } from './MotionReveal'

export default function Skills() {
  const { ui, language } = useUi()

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {ui.skills}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {language === 'fil' ? 'Pangunahing Stack' : 'Core Stack'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillGroups.map((group, idx) => (
          <StaggerItem
            key={group.label}
            index={idx}
            className="rounded-2xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 p-5 space-y-3"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {ui.skillGroups[group.label] ?? group.label}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </StaggerItem>
        ))}
      </div>
    </section>
  )
}
