import { useState } from 'react'
import { ExternalLink, Mail, ArrowDownRight, MapPin, ShieldCheck } from 'lucide-react'
import { FaGithub, FaLinkedin, FaFacebook, FaXTwitter } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { currentJob } from '../data/currentJob'
import { useUi } from '../i18n/useUi'
import { playClick, playPop } from '../utils/sound'

type SystemFocusKey = 'linkcoop' | 'dahonari' | 'hulamverde' | 'noc'

export default function ProfileHeader() {
  const { t, language } = useUi()
  const isFil = language === 'fil'
  const [selectedSystem, setSelectedSystem] = useState<SystemFocusKey>('linkcoop')

  const systemProofMap: Record<
    SystemFocusKey,
    {
      code: string
      tabLabel: string
      metric: string
      metricLabel: string
      title: string
      org: string
      image: string
      summaryEn: string
      summaryFil: string
      stack: string[]
      url?: string
    }
  > = {
    linkcoop: {
      code: 'SYS-01',
      tabLabel: 'LinkCoop',
      metric: 'LIVE',
      metricLabel: 'linkcoop.site',
      title: 'LinkCoop Cable Internet & Subscriber Billing Portal',
      org: 'PVDCI Coop · Main Office',
      image: '/images/projects/linkcoop.png',
      summaryEn:
        'Multi-tenant cooperative ISP billing, automated SOA invoice generation, QR Ph payment reconciliation, and real-time subscriber provisioning.',
      summaryFil:
        'Multi-tenant cooperative ISP billing, automated SOA invoice generation, QR Ph payment reconciliation, at real-time subscriber provisioning.',
      stack: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Spatie RBAC', 'Tailwind CSS'],
      url: 'https://linkcoop.site',
    },
    dahonari: {
      code: 'SYS-02',
      tabLabel: 'Dahonari',
      metric: '100%',
      metricLabel: 'Paperless .docx',
      title: 'Dahonari Paperless Lesson Plan & Principal Review System',
      org: 'Bongbongan Elementary School · DepEd Capiz',
      image: '/images/projects/dahonari.jpg',
      summaryEn:
        'Eliminates coupon bond waste with 24/7 Word (.docx) lesson plan uploads, automated Friday 5:00 PM timeliness tagging (Advance, On Time, Late), and Principal digital audit reviews.',
      summaryFil:
        'Tinatanggal ang magastos na coupon bond sa pamamagitan ng 24/7 Word (.docx) lesson plan upload, Friday 5:00 PM auto-tagging, at Principal digital review.',
      stack: ['Laravel 11', 'PHP 8.2', 'MySQL', '.docx Validator', 'Audit Trail'],
    },
    hulamverde: {
      code: 'SYS-03',
      tabLabel: 'Hulamverde',
      metric: 'ACID',
      metricLabel: 'Loan Ledger',
      title: 'Hulamverde Cooperative Loan & CIC Credit Reporting Engine',
      org: 'PVDCI Coop · Financial Operations',
      image: '/images/projects/hulamverde.png',
      summaryEn:
        'Deterministic loan amortization schedules, diminishing-balance interest computation, and monthly credit data consolidation for the Credit Information Corporation (CIC).',
      summaryFil:
        'Deterministic loan amortization schedules, interest computation, at buwanang credit data reporting para sa Credit Information Corporation (CIC).',
      stack: ['Laravel 11', 'MySQL', 'Amortization Engine', 'CIC Reporting'],
    },
    noc: {
      code: 'SYS-04',
      tabLabel: 'NOC Tracker',
      metric: '24/7',
      metricLabel: 'IP & MAC NOC',
      title: 'PVDCI IP Tracker & Multi-Branch Network Operations Center',
      org: 'PVDCI Coop · Main, Branch & Satellite Offices',
      image: '/images/projects/iptracker.png',
      summaryEn:
        'Centralized subscriber IP allocation, modem MAC address registry, and hardware/network preventive maintenance across all cooperative branches.',
      summaryFil:
        'Centralized subscriber IP allocation, modem MAC address registry, at preventive maintenance ng network sa lahat ng sangay ng kooperatiba.',
      stack: ['Laravel', 'React', 'MySQL', 'Tailscale', 'ZeroTier'],
    },
  }

  const activeProof = systemProofMap[selectedSystem]

  const ledgerStats = [
    { value: '10', label: isFil ? 'Buong Case Studies' : 'Full Case Studies' },
    { value: '16', label: isFil ? 'Nabuong Sistema' : 'Shipped Systems' },
    { value: '486h', label: isFil ? 'Python III Residency' : 'Python III Residency' },
    { value: '14', label: isFil ? 'Beripikadong Certs' : 'Verified Credentials' },
  ]

  return (
    <header className="pt-8 sm:pt-12">
      {/* Architectural Blueprint Dossier Container with Corner Crosshairs */}
      <div className="chep-blueprint-frame chep-crosshair-tl chep-crosshair-tr rounded-2xl overflow-hidden">
        {/* Top Dossier Telemetry Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-3 border-b border-border bg-muted/40 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="font-bold text-foreground">CHEP.SYSTEMS // ARCHITECTURAL DOSSIER</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              <span>Roxas City, Capiz, PH</span>
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:flex items-center gap-1 text-foreground font-semibold">
              <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400" />
              <span>BSIT 2025 · DICT Passer</span>
            </span>
          </div>
        </div>

        {/* Main 12-Column Split: Left 7 Cols (Architect Identity) | Right 5 Cols (Live Production Workbench) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* LEFT 7 COLUMNS: Developer Identity & Proof */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Portrait + Name + Current Cooperative Role */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src="/images/Portfolio.webp"
                  alt={`${profile.name} portrait`}
                  width={68}
                  height={68}
                  loading="eager"
                  fetchPriority="high"
                  className="size-16 sm:size-17 rounded-2xl object-cover border border-border shrink-0"
                />
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.035em] text-foreground leading-[1.06]">
                    {profile.name}
                  </h1>
                  <p className="font-mono text-xs sm:text-sm text-muted-foreground mt-1">
                    {profile.title} · <span className="holo font-bold">{t(currentJob.role)}</span> @{' '}
                    <strong className="text-foreground">{currentJob.org}</strong>
                  </p>
                </div>
              </div>

              {/* Editorial Headline */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
                  {isFil ? (
                    <>
                      Nagdidisenyo ng mga deterministic financial ledgers, ISP billing portals, at
                      paperless institutional systems.
                    </>
                  ) : (
                    <>
                      Engineering deterministic financial ledgers, ISP billing portals, and
                      paperless institutional workflows.
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-[15px] text-[color:var(--soft)] leading-relaxed max-w-[60ch]">
                  {isFil ? (
                    <>
                      Pinamumunuan ko ang pagbuo ng mga live cooperative at school systems sa Capiz—mula sa{' '}
                      <a
                        href="https://linkcoop.site"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-foreground underline underline-offset-4"
                      >
                        LinkCoop (linkcoop.site)
                      </a>{' '}
                      at <strong className="text-foreground">Dahonari</strong> (Bongbongan Elementary
                      School) hanggang sa <strong className="text-foreground">Hulamverde</strong> loan
                      accounting at multi-branch NOC operations.
                    </>
                  ) : (
                    <>
                      I architect and maintain live production platforms used daily by staff and
                      educators—from subscriber billing at{' '}
                      <a
                        href="https://linkcoop.site"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-foreground underline underline-offset-4"
                      >
                        LinkCoop (linkcoop.site)
                      </a>{' '}
                      and paperless school reviews in <strong className="text-foreground">Dahonari</strong>{' '}
                      (Bongbongan Elementary School) to loan amortization in{' '}
                      <strong className="text-foreground">Hulamverde</strong>.
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Action Bar + Social Icons */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a href="#contact" onClick={playClick} className="ponytail-pill">
                  <Mail size={14} />
                  <span>{isFil ? 'Mag-email sa akin' : 'Email me'}</span>
                </a>

                <a href="#projects" onClick={playClick} className="chep-pill-outline">
                  <span>{isFil ? 'Tingnan ang 10 Case Studies' : 'Inspect 10 case studies'}</span>
                  <ArrowDownRight size={14} />
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                {[
                  { href: profile.github, label: 'GitHub', icon: <FaGithub size={15} /> },
                  { href: profile.linkedin, label: 'LinkedIn', icon: <FaLinkedin size={15} /> },
                  { href: profile.x, label: 'X', icon: <FaXTwitter size={15} /> },
                  { href: profile.facebook, label: 'Facebook', icon: <FaFacebook size={15} /> },
                ].map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    title={soc.label}
                    className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Interactive Flagship Production Inspector */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-muted/20 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {isFil ? 'Flagship Deployments' : 'Flagship Deployments'}
                </span>
                <span className="font-mono text-[11px] holo font-bold">
                  {activeProof.code} · {activeProof.metric}
                </span>
              </div>

              {/* 4-System Architectural Switcher */}
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl border border-border bg-muted">
                {(['linkcoop', 'dahonari', 'hulamverde', 'noc'] as SystemFocusKey[]).map((key) => {
                  const item = systemProofMap[key]
                  const isSelected = selectedSystem === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        playPop()
                        setSelectedSystem(key)
                      }}
                      className={`py-1.5 px-2 rounded-lg font-mono text-[11px] transition-all truncate ${
                        isSelected
                          ? 'bg-card text-foreground font-bold shadow-2xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {item.tabLabel}
                    </button>
                  )
                })}
              </div>

              {/* Live Screenshot Frame */}
              <div className="relative rounded-xl overflow-hidden border border-border bg-black aspect-[16/9]">
                <img
                  src={activeProof.image}
                  alt={activeProof.title}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    <span>{activeProof.metricLabel}</span>
                  </span>
                </div>
              </div>

              {/* Title + Summary */}
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-foreground leading-snug">
                    {activeProof.title}
                  </h3>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground">{activeProof.org}</p>
                <p className="text-xs text-[color:var(--soft)] leading-relaxed pt-1">
                  {isFil ? activeProof.summaryFil : activeProof.summaryEn}
                </p>
              </div>
            </div>

            {/* Stack Tags + Direct Link */}
            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {activeProof.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {activeProof.url ? (
                <a
                  href={activeProof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold holo hover:opacity-85"
                >
                  <span>linkcoop.site</span>
                  <ExternalLink size={11} />
                </a>
              ) : (
                <a
                  href="#projects"
                  onClick={playClick}
                  className="font-mono text-xs font-semibold text-foreground hover:underline"
                >
                  {isFil ? 'Buong detalye ↓' : 'Case study ↓'}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Verifiable Proof Ledger Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border-t border-border bg-muted/30">
          {ledgerStats.map((stat) => (
            <div key={stat.label} className="px-5 sm:px-7 py-3.5 flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs text-muted-foreground">{stat.label}</span>
              <b className="font-mono text-lg sm:text-xl font-extrabold text-foreground tabular-nums">
                {stat.value}
              </b>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
