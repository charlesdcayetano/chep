import { education } from '../data/experience'
import { useUi } from '../i18n/useUi'

export default function Education() {
  const { ui, t, language } = useUi()
  const isFil = language === 'fil'

  return (
    <section id="education" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 06 Education */}
      <div className="ponytail-sh">
        <span className="no holo">06</span>
        <div>{ui.background}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          Filamer Christian Univ.
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-6">
        <h2 className="ponytail-h2 text-foreground">
          {t(education.degree)}
          <br />
          <em>
            {t(education.school)} · {isFil ? `Batch ng ${education.year}` : `Class of ${education.year}`}
          </em>
        </h2>

        <ol className="divide-y divide-border border-y border-border">
          {education.additional.map((item, idx) => (
            <li
              key={idx}
              className="py-3.5 grid grid-cols-[44px_1fr] gap-3 items-baseline text-sm"
            >
              <span className="font-mono text-xs text-[color:var(--faint)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-[color:var(--soft)]">{t(item)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
