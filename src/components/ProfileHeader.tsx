import { profile } from '../data/profile'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

export default function ProfileHeader() {
  const { t, language } = useUi()
  const isFil = language === 'fil'

  return (
    <header className="pt-4 sm:pt-8 space-y-8">
      <div className="flex items-center gap-5">
        <img
          src="/images/Portfolio.webp"
          alt={profile.name}
          width={72}
          height={72}
          loading="eager"
          fetchPriority="high"
          className="size-16 sm:size-[72px] rounded-full object-cover grayscale border border-border shrink-0"
        />
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-foreground">
            {profile.name}
          </h1>
          <p className="text-sm sm:text-[15px] text-muted-foreground">
            {t(currentJob.role)} at {currentJob.org} · Roxas City, Capiz
          </p>
        </div>
      </div>

      <p className="text-base sm:text-[17px] text-[color:var(--soft)] leading-[1.8] max-w-[62ch]">
        {isFil ? (
          <>
            Full-stack developer ako sa Capiz. Gumagawa ako ng mga web system na ginagamit araw-araw
            ng mga kooperatiba at paaralan — kabilang ang{' '}
            <a
              href="https://linkcoop.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium underline underline-offset-4"
            >
              LinkCoop
            </a>{' '}
            para sa internet billing, <strong className="text-foreground font-medium">Dahonari</strong>{' '}
            para sa paperless lesson plans ng Bongbongan Elementary School, at{' '}
            <strong className="text-foreground font-medium">Hulamverde</strong> para sa loan
            accounting.
          </>
        ) : (
          <>
            I&apos;m a full-stack developer in Roxas City, Capiz. I build web software that teams
            rely on every day — including{' '}
            <a
              href="https://linkcoop.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium underline underline-offset-4"
            >
              LinkCoop
            </a>{' '}
            for ISP billing, <strong className="text-foreground font-medium">Dahonari</strong> for
            paperless lesson plans at Bongbongan Elementary School, and{' '}
            <strong className="text-foreground font-medium">Hulamverde</strong> for cooperative loan
            accounting.
          </>
        )}
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <a
          href="#contact"
          onClick={playClick}
          className="inline-flex h-10 items-center justify-center rounded-full bg-foreground text-background px-5 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          {isFil ? 'Mag-email sa akin' : 'Email me'}
        </a>

        <a
          href="#projects"
          onClick={playClick}
          className="text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-75 transition-opacity"
        >
          {isFil ? 'Tingnan ang mga proyekto ↓' : 'View projects ↓'}
        </a>

        <div className="flex items-center gap-4 sm:ml-auto text-sm text-muted-foreground">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </header>
  )
}
