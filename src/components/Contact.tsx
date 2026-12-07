import { useState } from 'react'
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
    <section id="contact" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {ui.contactHeading}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {isFil ? 'Bukas para sa Proyekto' : 'Available'}
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/Portfolio.webp"
            alt={profile.name}
            width={44}
            height={44}
            loading="lazy"
            className="size-11 rounded-full object-cover border border-border shrink-0"
          />
          <div>
            <h3 className="text-base font-bold text-foreground">
              {isFil ? 'Mag-usap tayo tungkol sa proyekto mo.' : "Let's build something together."}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              {isFil
                ? 'Direktang email para sa full-stack roles o custom web systems.'
                : 'Direct email for full-stack roles, cooperative systems, or school platforms.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
          <span className="font-mono text-xs sm:text-sm text-foreground">{profile.email}</span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors"
            >
              {copied ? (isFil ? 'Nakopya' : 'Copied') : isFil ? 'Kopyahin' : 'Copy email'}
            </button>

            <a
              href={`mailto:${profile.email}`}
              onClick={playClick}
              className="inline-flex h-9 items-center justify-center rounded-full bg-foreground text-background px-4 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              {isFil ? 'Mag-email' : 'Email me'}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-border text-xs text-muted-foreground">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            LinkedIn ↗
          </a>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            Facebook ↗
          </a>
          <a href={profile.x} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            X ↗
          </a>
        </div>
      </div>
    </section>
  )
}
