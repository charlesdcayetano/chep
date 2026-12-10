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
    <footer className="mt-20 space-y-10 pb-6">
      {/* Exact kroszborg.co Full-Width Centered Quote Box with Faded Watermark */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-card px-6 py-7 sm:px-10 sm:py-8">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 left-5 font-serif text-7xl leading-none text-foreground/[0.06]"
        >
          &ldquo;
        </span>
        <blockquote className="relative text-center text-sm sm:text-base italic text-muted-foreground max-w-xl mx-auto">
          &ldquo;b u, b ur self — Don&apos;t expect, be yourself.&rdquo;
        </blockquote>
        <p className="relative mt-3 text-right font-mono text-xs text-muted-foreground">
          — {profile.name}
        </p>
      </div>

      {/* Exact kroszborg.co Minimal Centered Footer */}
      <div className="flex flex-col items-center gap-2 text-center text-xs text-muted-foreground">
        <p>
          Design &amp; Developed by{' '}
          <span className="font-semibold text-foreground">{profile.name}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="tabular-nums">
            © {year}. {isFil ? 'Reserbado ang lahat ng karapatan.' : 'All rights reserved.'} ·{' '}
            {ui.footerLocation}
          </span>
          <span>·</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-foreground transition-colors"
          >
            {isFil ? 'Balik sa itaas ↑' : 'Back to top ↑'}
          </button>
        </div>
      </div>
    </footer>
  )
}
