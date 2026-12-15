import { useLanguage } from '../i18n/LanguageContext'
import { playClick } from '../utils/sound'
import { StaggerItem } from './MotionReveal'

export default function InteractiveBento() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const milestones = [
    {
      year: isFil ? 'Nob 2025 — Kasalukuyan' : 'Nov 2025 — Present',
      title: 'PVDCI — IT Assistant & Core Systems Developer',
      desc: isFil
        ? 'LinkCoop (linkcoop.site), PVDCI IP Tracker, at CIC monthly credit reporting.'
        : 'LinkCoop (linkcoop.site), PVDCI IP Tracker, and CIC monthly credit reporting.',
    },
    {
      year: '2025',
      title: 'Filamer Christian University — BSIT & DICT Passer',
      desc: isFil
        ? 'Nagtapos ng BS in Information Technology at pumasa sa DICT ICT Proficiency Diagnostic Exam.'
        : 'Graduated with a BS in Information Technology and passed the DICT ICT Proficiency Diagnostic Exam.',
    },
    {
      year: '2025',
      title: 'DBTC & Bailan District Hospital — 486-Hour Residency & IT Intern',
      desc: isFil
        ? 'Natapos ang 486-oras na Python Level III Residency at nagsilbing IT Intern sa ilalim ng DOLE GIP.'
        : 'Completed the 486-hour Python Level III Residency and served as an IT Intern under DOLE GIP.',
    },
  ]

  return (
    <section id="journey" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {isFil ? 'Lakbay at Setup' : 'Timeline & Setup'}
        </h2>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <a href="#gear" onClick={playClick} className="hover:text-foreground">
            {isFil ? 'Mga Gamit (26) ↗' : 'Gears (26) ↗'}
          </a>
          <a href="#resources" onClick={playClick} className="hover:text-foreground">
            {isFil ? 'Mga Resource (35) ↗' : 'Resources (35) ↗'}
          </a>
        </div>
      </div>

      <div className="divide-y divide-border">
        {milestones.map((m, idx) => (
          <StaggerItem
            key={idx}
            index={idx}
            className="py-5 first:pt-2 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1.5 sm:gap-6 items-baseline"
          >
            <span className="font-mono text-xs text-muted-foreground tabular-nums">{m.year}</span>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">{m.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </div>
    </section>
  )
}
