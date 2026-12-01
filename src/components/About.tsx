import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const principles = [
    {
      index: '01',
      question: isFil ? 'Kailangan ba ng hiwalay na microservice?' : 'Does it need a complex abstraction?',
      answer: isFil ? 'normalized SQL schema muna' : 'no: normalized SQL schema first',
    },
    {
      index: '02',
      question: isFil ? 'Paano ang financial at loan computations?' : 'Does it touch money, billing, or loans?',
      answer: isFil ? 'deterministic ACID ledger' : 'deterministic ACID ledger',
    },
    {
      index: '03',
      question: isFil ? 'Gagamitin ba ito ng mga staff araw-araw?' : 'Will non-technical staff run it daily?',
      answer: isFil ? 'malinaw na UI, zero manual' : 'zero-friction workflow',
      hit: true,
    },
  ]

  return (
    <section id="about" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 03 Profile */}
      <div className="ponytail-sh">
        <span className="no holo">03</span>
        <div>{isFil ? 'Tungkol' : 'Architecture'}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          Engineering Principles
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-6">
        <h2 className="ponytail-h2 text-foreground">
          {isFil ? (
            <>
              Software at pisikal na network.
              <br />
              <em>Pinagsama sa isang arkitektura.</em>
            </>
          ) : (
            <>
              Software and physical networks.
              <br />
              <em>Built under one roof.</em>
            </>
          )}
        </h2>

        <div className="space-y-4 text-base text-[color:var(--soft)] max-w-[60ch] leading-relaxed">
          {isFil ? (
            <>
              <p>
                Isa akong Full-Stack Developer sa{' '}
                <strong className="text-foreground">Roxas City, Capiz</strong>, at kasalukuyang IT
                Assistant sa <strong className="text-foreground">PVDCI Coop</strong>. Pinamumunuan ko
                ang pagbuo ng mga internal platform na ginagamit araw-araw—mula sa ISP subscriber
                billing sa{' '}
                <a
                  href="https://linkcoop.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4"
                >
                  LinkCoop (linkcoop.site)
                </a>
                , paperless school workflows sa <strong className="text-foreground">Dahonari</strong>,
                hanggang sa member loan accounting sa{' '}
                <strong className="text-foreground">Hulamverde</strong>.
              </p>
            </>
          ) : (
            <>
              <p>
                I&apos;m <strong className="text-foreground">{profile.name}</strong>, a Full-Stack
                Developer in <strong className="text-foreground">Roxas City, Capiz</strong>,
                currently serving as an IT Assistant at{' '}
                <strong className="text-foreground">PVDCI Coop</strong>. I build and maintain
                production platforms—from ISP subscriber billing in{' '}
                <a
                  href="https://linkcoop.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4"
                >
                  LinkCoop (linkcoop.site)
                </a>{' '}
                and paperless school workflows in <strong className="text-foreground">Dahonari</strong>{' '}
                to member loan accounting in <strong className="text-foreground">Hulamverde</strong>.
              </p>
            </>
          )}
        </div>

        {/* ponytail.dev Section 04 Decision Ladder Rows */}
        <ol className="divide-y divide-border border-y border-border">
          {principles.map((p) => (
            <li
              key={p.index}
              className="py-4 grid grid-cols-1 sm:grid-cols-[48px_1fr_auto] gap-2 sm:gap-4 items-baseline"
            >
              <span className={`font-mono text-sm ${p.hit ? 'holo font-extrabold' : 'text-[color:var(--faint)]'}`}>
                {p.index}
              </span>
              <span className="text-[15.5px] text-foreground">{p.question}</span>
              <span
                className={`font-mono text-xs sm:text-right ${
                  p.hit ? 'holo font-extrabold' : 'text-muted-foreground'
                }`}
              >
                {p.answer}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
