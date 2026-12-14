import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'

export default function Footer() {
  const { ui, language } = useUi()
  const year = new Date().getFullYear()
  const isFil = language === 'fil'

  const scrollToTop = () => {
    playClick()
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.25 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="mt-16 pt-10 border-t border-border space-y-8 pb-4">
      {/* Compact Centered Quote Card */}
      <div className="mx-auto max-w-2xl relative overflow-hidden rounded-xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 px-6 py-5 sm:px-8 sm:py-6">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 left-4 font-sans text-6xl leading-none text-foreground/[0.06]"
        >
          &ldquo;
        </span>
        <blockquote className="relative text-center text-sm italic text-muted-foreground">
          &ldquo;Don&apos;t expect, be yourself.&rdquo;
        </blockquote>
        <p className="relative mt-2 text-right font-mono text-[11px] text-muted-foreground">
          — {profile.name}
        </p>
      </div>

      {/* Balanced Single-Row Footer Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>
          {isFil ? 'Disenyo at Gawa ni' : 'Design & Developed by'}{' '}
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
            className="font-medium text-foreground hover:opacity-75 transition-opacity"
          >
            {isFil ? 'Itaas ↑' : 'Back to top ↑'}
          </button>
        </div>
      </div>
    </footer>
  )
}
