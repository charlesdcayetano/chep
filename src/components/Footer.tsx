import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

export default function Footer() {
  const { ui, language } = useUi()
  const year = new Date().getFullYear()
  const isFil = language === 'fil'

  const scrollToTop = () => {
    playClick()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToHash = (hash: string) => {
    playClick()
    window.location.hash = hash
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="pt-20 pb-12 border-t border-border mt-20">
      <div className="space-y-4">
        {/* ponytail.dev Footer Mark: word + holographic blinking cursor */}
        <div
          aria-hidden="true"
          className="font-mono font-extrabold text-3xl sm:text-4xl tracking-[-0.045em] leading-none text-foreground"
        >
          <span>chep</span>
          <span className="ponytail-cur" />
        </div>

        {/* ponytail.dev Italic Monospace Epigraph */}
        <p className="font-mono italic text-base sm:text-xl text-muted-foreground m-0">
          {isFil
            ? '“b u, b ur self — Ang pinakamahusay na sistema ay ang madaling gamitin araw-araw.”'
            : '“b u, b ur self — The best system is the one staff can run without a manual.”'}
        </p>

        {/* ponytail.dev Horizontal Plain Links Row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-sm text-[color:var(--faint)]">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkcoop.site"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            linkcoop.site
          </a>
          <a
            href="#gear"
            onClick={(e) => {
              e.preventDefault()
              navigateToHash('#gear')
            }}
            className="hover:text-foreground transition-colors"
          >
            Gears (26)
          </a>
          <a
            href="#resources"
            onClick={(e) => {
              e.preventDefault()
              navigateToHash('#resources')
            }}
            className="hover:text-foreground transition-colors"
          >
            Resources (35)
          </a>
          <a
            href="#ask"
            onClick={(e) => {
              e.preventDefault()
              navigateToHash('#ask')
            }}
            className="hover:text-foreground transition-colors"
          >
            Ask AI
          </a>
          <a
            href="#chat"
            onClick={(e) => {
              e.preventDefault()
              navigateToHash('#chat')
            }}
            className="hover:text-foreground transition-colors"
          >
            Community Wall
          </a>
          <a
            href="#typing-test"
            onClick={(e) => {
              e.preventDefault()
              navigateToHash('#typing-test')
            }}
            className="hover:text-foreground transition-colors"
          >
            Typing Arena
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-foreground transition-colors"
          >
            {isFil ? 'Balik sa itaas ↑' : 'Top ↑'}
          </button>
          <span>
            © {year} {profile.name} · {ui.footerLocation}
          </span>
        </div>
      </div>
    </footer>
  )
}
