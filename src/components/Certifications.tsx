import { useState } from 'react'
import { certifications } from '../data/certifications'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

export default function Certifications() {
  const { ui, language } = useUi()
  const isFil = language === 'fil'
  const [showAll, setShowAll] = useState(false)

  const visibleCerts = showAll ? certifications : certifications.slice(0, 6)

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="scroll-mt-24 space-y-5"
    >
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2
          id="certifications-title"
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          {ui.certifications}
        </h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {certifications.length}
        </span>
      </div>

      <ul className="divide-y divide-border">
        {visibleCerts.map((cert) => (
          <li
            key={cert.id}
            aria-label={`${cert.name}, ${cert.issuer} (${cert.year})`}
            className="py-3.5 first:pt-1 flex items-baseline justify-between gap-4 cursor-default select-none"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{cert.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
            </div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">
              {cert.year}
            </span>
          </li>
        ))}
      </ul>

      {certifications.length > 6 && (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => {
            playClick()
            setShowAll((prev) => !prev)
          }}
          className="text-xs font-medium text-muted-foreground hover:text-foreground underline underline-offset-4"
        >
          {showAll
            ? isFil
              ? 'Ipakita ang unang 6'
              : 'Show fewer'
            : isFil
              ? `Ipakita ang lahat ng ${certifications.length} sertipikasyon`
              : `Show all ${certifications.length} certifications`}
        </button>
      )}
    </section>
  )
}
