import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'
import { playClick } from '../utils/sound'
import { IOS_SPRING } from './MotionReveal'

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
    <footer className="mt-16 pt-10 border-t border-border space-y-8 pb-6">
      {/* Minimalist Centered Quote Block */}
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card/80 backdrop-blur-sm px-6 py-6 sm:px-8 sm:py-7 text-center">
        <blockquote className="text-base sm:text-lg font-medium tracking-tight text-foreground">
          &ldquo;Don&apos;t expect, be yourself.&rdquo;
        </blockquote>
        <p className="mt-2 text-xs text-muted-foreground">— {profile.name}</p>
      </div>

      {/* Bottom Bar */}
      <div className="pt-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p className="tabular-nums">
          © {year} <span className="font-medium text-foreground">{profile.name}</span> ·{' '}
          {ui.footerLocation}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="hover:text-foreground transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="hover:text-foreground transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.facebook}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="hover:text-foreground transition-colors"
          >
            Facebook ↗
          </a>
          <a
            href={profile.x}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="hover:text-foreground transition-colors"
          >
            X ↗
          </a>
        </div>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={IOS_SPRING}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/70 px-3 py-1.5 font-medium text-foreground hover:border-foreground/25 transition-colors will-change-transform"
        >
          {isFil ? 'Itaas ↑' : 'Back to top ↑'}
        </motion.button>
      </div>
    </footer>
  )
}
