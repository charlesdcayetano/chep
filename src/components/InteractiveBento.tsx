import { useLanguage } from '../i18n/LanguageContext'
import { playClick } from '../utils/sound'

export default function InteractiveBento() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const blocks = [
    {
      code: 'pvdci.deploy("linkcoop.site", "hulamverde", "noc")',
      title: isFil
        ? 'IT Assistant & Core Systems Developer (Nob 2025 — Kasalukuyan)'
        : 'IT Assistant & Core Systems Developer (Nov 2025 — Present)',
      desc: isFil
        ? 'Pinamumunuan ang LinkCoop (linkcoop.site), Hulamverde, at PVDCI IP Tracker kasabay ng CIC monthly credit reporting sa PVDCI Coop.'
        : 'Lead developer for LinkCoop (linkcoop.site), Hulamverde, and PVDCI IP Tracker alongside CIC monthly credit reporting at PVDCI Coop.',
    },
    {
      code: 'fcu.graduate("BSIT", 2025) && dict.pass("ICT_Proficiency")',
      title: isFil
        ? 'B.S. in Information Technology & DICT Passer (2025)'
        : 'B.S. in Information Technology & DICT Passer (2025)',
      desc: isFil
        ? 'Nagtapos ng BSIT sa Filamer Christian University at pumasa sa DICT ICT Proficiency Diagnostic Examination at iACADEMY AI Prompting Level III.'
        : 'Graduated with a BSIT from Filamer Christian University and passed the DICT ICT Proficiency Diagnostic Exam alongside iACADEMY AI Prompting Level III.',
    },
    {
      code: 'residency.complete({ hours: 486, level: "Python_III" })',
      title: isFil
        ? '486-Hour Python Level III Residency & Hospital IT Intern (2025)'
        : '486-Hour Python Level III Residency & Hospital IT Intern (2025)',
      desc: isFil
        ? 'Natapos ang 486-oras na Python Level III Developer Residency sa DBTC at nagsilbing IT Intern sa Bailan District Hospital (DOLE GIP).'
        : 'Completed a 486-hour intensive Python Level III Developer Residency at DBTC and served as an IT Intern at Bailan District Hospital (DOLE GIP).',
    },
    {
      code: 'workspace.inspect({ gears: 26, resources: 35, systems: 16 })',
      title: isFil
        ? 'Hardware Workstation (26 Gears) & Directory (35 Resources)'
        : 'Workstation (26 Gears) & Directory (35 Resources)',
      desc: isFil
        ? 'ASUS TUF Gaming A15, Xiaomi 180Hz IPS, 60% mechanical keyboard, Postman, Tailscale, ZeroTier, at 16 built software systems.'
        : 'ASUS TUF Gaming A15, Xiaomi 180Hz IPS, 60% mechanical keyboard, Postman, Tailscale, ZeroTier, and 16 built software systems.',
      links: [
        { label: isFil ? 'Buksan ang 26 Gears →' : 'Inspect 26 Gears →', href: '#gear' },
        { label: isFil ? 'Buksan ang 35 Resources →' : 'Browse 35 Resources →', href: '#resources' },
      ],
    },
  ]

  return (
    <section id="journey" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 05 Journey */}
      <div className="ponytail-sh">
        <span className="no holo">05</span>
        <div>{isFil ? 'Lakbay' : 'Journey'}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          Milestones &amp; Ecosystem
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-8">
        <h2 className="ponytail-h2 text-foreground">
          {isFil ? (
            <>
              Mula 486-oras na residency,
              <br />
              <em>hanggang production lead.</em>
            </>
          ) : (
            <>
              From 486-hour residency,
              <br />
              <em>to cooperative systems lead.</em>
            </>
          )}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-11 pt-2">
          {blocks.map((item) => (
            <div key={item.code} className="space-y-2.5">
              <code className="block font-mono text-xs sm:text-[13px] holo font-semibold truncate">
                {item.code}
              </code>
              <h3 className="font-mono font-extrabold text-lg sm:text-xl tracking-[-0.03em] text-foreground">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-[44ch]">
                {item.desc}
              </p>
              {item.links && (
                <div className="pt-1.5 flex flex-wrap items-center gap-5 font-mono text-xs">
                  {item.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={playClick}
                      className="text-foreground hover:underline font-bold"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
