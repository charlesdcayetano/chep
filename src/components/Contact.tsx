import { useState } from 'react'
import { profile } from '../data/profile'
import { useUi } from '../i18n/useUi'
import { playClick, playPop, playSuccess } from '../utils/sound'

type ContactChannelTab = 'email' | 'linkcoop' | 'github' | 'social'

export default function Contact() {
  const { ui, language } = useUi()
  const isFil = language === 'fil'
  const [activeTab, setActiveTab] = useState<ContactChannelTab>('email')
  const [copied, setCopied] = useState(false)

  const channelCommands: Record<ContactChannelTab, { cmd: string; copyValue: string }> = {
    email: {
      cmd: `mailto:${profile.email}\n# Roxas City, Capiz · PVDCI Coop Main Office`,
      copyValue: profile.email,
    },
    linkcoop: {
      cmd: `open https://linkcoop.site\n# PVDCI Coop Cable Internet & Billing Production Portal`,
      copyValue: 'https://linkcoop.site',
    },
    github: {
      cmd: `open ${profile.github}\n# 10 Case Studies · 16 Built Systems · Open Source`,
      copyValue: profile.github,
    },
    social: {
      cmd: `linkedin: ${profile.linkedin}\nfacebook: ${profile.facebook}`,
      copyValue: profile.linkedin,
    },
  }

  const handleCopy = () => {
    playSuccess()
    navigator.clipboard.writeText(channelCommands[activeTab].copyValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 08 Contact */}
      <div className="ponytail-sh">
        <span className="no holo">08</span>
        <div>{ui.contactHeading}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          Direct Dispatch
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-7">
        <h2 className="ponytail-h2 text-foreground">
          {isFil ? (
            <>
              Isang linya.
              <br />
              <em>Direktang komunikasyon.</em>
            </>
          ) : (
            <>
              One direct line.
              <br />
              <em>Let&apos;s build your system.</em>
            </>
          )}
        </h2>

        {/* ponytail.dev Text-Underline Switcher */}
        <div className="ponytail-switch" role="tablist" aria-label="Contact channels">
          {(
            [
              { id: 'email', label: 'Direct Email' },
              { id: 'linkcoop', label: 'linkcoop.site' },
              { id: 'github', label: 'GitHub' },
              { id: 'social', label: 'LinkedIn & Social' },
            ] as { id: ContactChannelTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => {
                playPop()
                setActiveTab(tab.id)
                setCopied(false)
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ponytail.dev Self-Contained Command Block + Copy Button */}
        <div className="flex items-start justify-between gap-6 border-y border-border py-5">
          <pre className="m-0 font-mono text-sm sm:text-base leading-loose whitespace-pre-wrap break-all text-foreground">
            <span className="text-[color:var(--faint)] select-none">$ </span>
            {channelCommands[activeTab].cmd}
          </pre>

          <button
            type="button"
            onClick={handleCopy}
            className="font-mono text-xs text-muted-foreground hover:text-foreground shrink-0 py-1.5"
          >
            {copied ? (isFil ? 'nakopya ✓' : 'copied ✓') : 'copy'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent('Project Inquiry — Charles D. Cayetano')}`}
            onClick={playClick}
            className="ponytail-pill"
          >
            <span>{isFil ? 'Magpadala ng Email' : 'Send direct email'}</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            GitHub →
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            LinkedIn →
          </a>
        </div>

        {/* ponytail.dev dl.cmds Reference Table */}
        <dl className="grid grid-cols-1 sm:grid-cols-[max-content_1fr] gap-x-10 gap-y-3 pt-6 border-t border-border text-sm">
          <dt className="font-mono text-xs sm:text-sm text-foreground">{profile.email}</dt>
          <dd className="text-muted-foreground m-0">
            {isFil ? 'pangunahing email — tugon sa loob ng 24 oras' : 'primary inbox — replies within 24 hours'}
          </dd>

          <dt className="font-mono text-xs sm:text-sm text-foreground">https://linkcoop.site</dt>
          <dd className="text-muted-foreground m-0">
            {isFil ? 'live production ISP & billing portal (PVDCI Coop)' : 'live production ISP & billing portal (PVDCI Coop)'}
          </dd>

          <dt className="font-mono text-xs sm:text-sm text-foreground">/gear · /resources · /ask</dt>
          <dd className="text-muted-foreground m-0">
            {isFil ? '26 hardware gears, 35 developer links, at AI assistant' : '26 hardware gears, 35 developer links, and AI assistant'}
          </dd>
        </dl>
      </div>
    </section>
  )
}
