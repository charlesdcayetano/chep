import {
  SiLaravel,
  SiPhp,
  SiReact,
  SiVuedotjs,
  SiNextdotjs,
  SiTypescript,
  SiMysql,
  SiTailwindcss,
  SiPython,
  SiGit,
} from 'react-icons/si'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const techIcons = [
    { name: 'Laravel', icon: <SiLaravel className="size-5 text-[#FF2D20]" /> },
    { name: 'PHP', icon: <SiPhp className="size-5 text-[#777BB4]" /> },
    { name: 'React', icon: <SiReact className="size-5 text-[#61DAFB]" /> },
    { name: 'Vue 3', icon: <SiVuedotjs className="size-5 text-[#4FC08D]" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="size-5 text-foreground" /> },
    { name: 'TypeScript', icon: <SiTypescript className="size-5 text-[#3178C6]" /> },
    { name: 'MySQL', icon: <SiMysql className="size-5 text-[#4479A1]" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="size-5 text-[#06B6D4]" /> },
    { name: 'Python', icon: <SiPython className="size-5 text-[#3776AB]" /> },
    { name: 'Git', icon: <SiGit className="size-5 text-[#F05032]" /> },
  ]

  return (
    <section id="about" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {isFil ? 'Tungkol sa Akin' : 'About'}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">Roxas City, Capiz</span>
      </div>

      {/* Exact kroszborg.co About Layout: Rounded-xl Square Avatar + Name + Bio + Borderless Colored Tech Icons */}
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <img
          src="/images/Portfolio.webp"
          alt={profile.name}
          width={144}
          height={144}
          loading="lazy"
          className="size-28 sm:size-36 rounded-xl object-cover border border-border shrink-0"
        />

        <div className="space-y-4 min-w-0">
          <div>
            <h3 className="text-lg font-bold text-foreground">{profile.name}</h3>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">{profile.title}</p>
          </div>

          <div className="space-y-3 text-sm text-[color:var(--soft)] leading-[1.75]">
            {isFil ? (
              <>
                <p>
                  Nagtatrabaho ako bilang IT Assistant at web developer sa{' '}
                  <strong className="text-foreground font-semibold">PVDCI Coop</strong>, kung saan
                  pinamumunuan ko ang pagbuo at pagpapanatili ng{' '}
                  <a
                    href="https://linkcoop.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-semibold underline underline-offset-4"
                  >
                    LinkCoop
                  </a>{' '}
                  at mga internal network tool ng opisina.
                </p>
                <p>
                  Nagtayo rin ako ng{' '}
                  <strong className="text-foreground font-semibold">Dahonari</strong> para sa
                  Bongbongan Elementary School upang gawing paperless ang lingguhang lesson plan
                  submission at pag-review ng Principal.
                </p>
                <p>
                  Ako rin ang <strong className="text-foreground font-semibold">Founder ng Chep Technologies</strong>,
                  na nagsimula noong <strong className="text-foreground font-semibold">September 20, 2021</strong>.
                </p>
              </>
            ) : (
              <>
                <p>
                  I work as an IT Assistant and full-stack developer at{' '}
                  <strong className="text-foreground font-semibold">PVDCI Coop</strong>, where I
                  build and maintain{' '}
                  <a
                    href="https://linkcoop.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-semibold underline underline-offset-4"
                  >
                    LinkCoop
                  </a>{' '}
                  and internal branch network tools alongside monthly Credit Information Corporation
                  (CIC) reporting.
                </p>
                <p>
                  I also built <strong className="text-foreground font-semibold">Dahonari</strong>{' '}
                  for Bongbongan Elementary School so teachers can submit weekly Word lesson plans
                  online instead of printing reams of paper every Friday.
                </p>
                <p>
                  I am also the <strong className="text-foreground font-semibold">Founder of Chep Technologies</strong>,
                  which started on <strong className="text-foreground font-semibold">September 20, 2021</strong>.
                </p>
              </>
            )}
          </div>

          {/* Single Horizontal Row of Borderless Colored Tech Icons (exact kroszborg.co) */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {techIcons.map((t) => (
              <span
                key={t.name}
                title={t.name}
                className="transition-transform hover:scale-110"
              >
                {t.icon}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
