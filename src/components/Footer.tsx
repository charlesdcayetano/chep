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

  return (
    <footer className="border-t border-border pt-6 pb-2 text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
      <span>
        © {year} {profile.name} · {ui.footerLocation}
      </span>

      <button
        type="button"
        onClick={scrollToTop}
        className="hover:text-foreground transition-colors"
      >
        {isFil ? 'Balik sa itaas ↑' : 'Back to top ↑'}
      </button>
    </footer>
  )
}
