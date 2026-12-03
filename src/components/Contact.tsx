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
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {ui.contactHeading}
        </h2>
      </div>

      <p className="text-sm sm:text-[15px] text-[color:var(--soft)] leading-[1.8] max-w-[58ch]">
        {isFil
          ? 'Kung may proyekto kang gustong pag-usapan o naghahanap ka ng full-stack developer, mag-email ka lang nang direkta.'
          : 'If you have a project in mind or need a full-stack developer for your team, send me an email directly.'}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          onClick={playClick}
          className="inline-flex h-10 items-center justify-center rounded-full bg-foreground text-background px-5 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          {isFil ? 'Mag-email sa akin' : 'Email me'}
        </a>

        <button
          type="button"
          onClick={copyEmail}
          className="font-mono text-xs text-muted-foreground hover:text-foreground underline underline-offset-4"
        >
          {copied ? (isFil ? 'Nakopya na ang email' : 'Email copied') : profile.email}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-muted-foreground">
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
    </section>
  )
}
