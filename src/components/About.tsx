import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  return (
    <section id="about" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {isFil ? 'Tungkol sa Akin' : 'About'}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">Roxas City, Capiz</span>
      </div>

      <div className="space-y-4 text-sm sm:text-[15px] text-[color:var(--soft)] leading-[1.8]">
        {isFil ? (
          <>
            <p>
              Ako si <strong className="text-foreground font-medium">{profile.name}</strong>. Nagtatrabaho ako
              bilang IT Assistant at web developer sa{' '}
              <strong className="text-foreground font-medium">PVDCI Coop</strong>, kung saan
              pinamumunuan ko ang pagbuo at pagpapanatili ng{' '}
              <a
                href="https://linkcoop.site"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline underline-offset-4"
              >
                LinkCoop
              </a>
              , <strong className="text-foreground font-medium">Hulamverde</strong>, at mga internal
              network tool ng opisina.
            </p>
            <p>
              Nagtayo rin ako ng <strong className="text-foreground font-medium">Dahonari</strong>{' '}
              para sa Bongbongan Elementary School upang gawing paperless ang lingguhang lesson plan
              submission at pag-review ng Principal.
            </p>
          </>
        ) : (
          <>
            <p>
              I work as an IT Assistant and full-stack developer at{' '}
              <strong className="text-foreground font-medium">PVDCI Coop</strong>, where I build and
              maintain <a href="https://linkcoop.site" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium underline underline-offset-4">LinkCoop</a>,{' '}
              <strong className="text-foreground font-medium">Hulamverde</strong>, and internal
              branch network tools alongside monthly Credit Information Corporation (CIC) reporting.
            </p>
            <p>
              Outside cooperative software, I built{' '}
              <strong className="text-foreground font-medium">Dahonari</strong> for Bongbongan
              Elementary School so teachers can submit weekly Word lesson plans online instead of
              printing reams of paper every Friday.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
