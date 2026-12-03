import { education } from '../data/experience'
import { useUi } from '../i18n/useUi'

export default function Education() {
  const { ui, t, language } = useUi()
  const isFil = language === 'fil'

  return (
    <section id="education" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {ui.background}
        </h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">{education.year}</span>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">{t(education.degree)}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t(education.school)} · {isFil ? `Batch ng ${education.year}` : `Class of ${education.year}`}
          </p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {education.additional.map((item) => t(item)).join(' · ')}
        </p>
      </div>
    </section>
  )
}
