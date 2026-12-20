import { useState } from 'react'
import { FaGithub, FaLinkedin, FaFacebook, FaXTwitter } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'
import { playClick, playSuccess } from '../utils/sound'

export default function Contact() {
  const { ui, language } = useUi()
  const isFil = language === 'fil'
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    playSuccess()
    navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {ui.contactHeading}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {isFil ? 'Bukas para sa Proyekto' : 'Available'}
        </span>
      </div>

      {/* Contact CTA Box */}
      <div className="rounded-xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {isFil
                ? 'Nakarating ka na hanggang dito, mag-usap tayo.'
                : "Hey, you scrolled this far, let's talk."}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {isFil
                ? 'Direktang email para sa software developer roles, cooperative systems, o custom web apps.'
                : 'Direct email for software developer roles, cooperative systems, or custom web platforms.'}
            </p>
          </div>

          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent('Discovery Call / Project Inquiry — Charles D. Cayetano')}`}
            onClick={playClick}
            className="btn-inner-shadow inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-white/70 dark:bg-[#1e293b]/70 backdrop-blur-xl px-4 text-xs sm:text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors shrink-0"
          >
            <img
              src="/images/Portfolio.webp"
              alt=""
              aria-hidden="true"
              className="size-5 rounded-full object-cover"
            />
            <span>{isFil ? 'Mag-book ng tawag →' : 'Book a call →'}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border text-xs">
          <button
            type="button"
            onClick={copyEmail}
            className="font-mono text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            {copied ? (isFil ? 'Nakopya ang email ✓' : 'Email copied ✓') : profile.email}
          </button>

          <div className="flex flex-wrap items-center gap-2.5 text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaGithub aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaLinkedin aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaFacebook aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              title="X"
              onClick={playClick}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all"
            >
              <FaXTwitter aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
