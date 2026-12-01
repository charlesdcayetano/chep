import { useState } from 'react'
import { certifications } from '../data/certifications'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

export default function Certifications() {
  const { ui, language } = useUi()
  const isFil = language === 'fil'
  const [showAll, setShowAll] = useState(false)

  const visibleCerts = showAll ? certifications : certifications.slice(0, 7)

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="scroll-mt-24 ponytail-sec"
    >
      {/* Left Sticky Rail: 07 Credentials */}
      <div className="ponytail-sh">
        <span className="no holo">07</span>
        <div id="certifications-title">{ui.certifications}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          14 Verified Records
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine (Strictly Non-Clickable) */}
      <div className="chep-sec-body space-y-7">
        <div>
          <h2 className="ponytail-h2 text-foreground">
            {isFil ? (
              <>
                Labing-apat na sertipikasyon.
                <br />
                <em>Beripikado ng DICT, TESDA, at iACADEMY.</em>
              </>
            ) : (
              <>
                Fourteen credentials.
                <br />
                <em>Verified by DICT, TESDA, and industry.</em>
              </>
            )}
          </h2>
          <p className="mt-3 text-base text-[color:var(--soft)] max-w-[58ch]">
            {isFil
              ? 'Mga pambansang pagsusulit at espesyalisadong sertipikasyon sa Python engineering, cybersecurity, at computer systems servicing.'
              : 'National diagnostic examinations and specialized residencies in Python engineering, cybersecurity defense, and computer systems servicing.'}
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {visibleCerts.map((cert, idx) => (
            <li
              key={cert.id}
              aria-label={`${cert.name}, ${cert.issuer} (${cert.year})`}
              className="py-4 grid grid-cols-1 sm:grid-cols-[48px_1fr_auto] gap-2 sm:gap-5 items-baseline cursor-default select-none"
            >
              <span
                className={`font-mono text-xs ${
                  cert.featured ? 'holo font-extrabold' : 'text-[color:var(--faint)]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="min-w-0">
                <p className="text-[15.5px] font-semibold text-foreground">{cert.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
              </div>

              <span className="font-mono text-xs text-muted-foreground tabular-nums sm:text-right">
                {cert.year} · {isFil ? 'Beripikado' : 'Verified'}
              </span>
            </li>
          ))}
        </ol>

        {certifications.length > 7 && (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => {
              playClick()
              setShowAll((prev) => !prev)
            }}
            className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {showAll
              ? isFil
                ? '− Ipakita lamang ang unang 7 sertipikasyon'
                : '− Show top 7 credentials only'
              : isFil
                ? `+ Ipakita ang lahat ng ${certifications.length} sertipikasyon (TESDA, SOC Defense & AMA)`
                : `+ Show all ${certifications.length} credentials (TESDA, SOC Defense & AMA)`}
          </button>
        )}
      </div>
    </section>
  )
}
