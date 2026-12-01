import { useEffect, useState } from 'react'
import { Search, Menu, X } from 'lucide-react'
import { Icon } from '@iconify/react'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'
import SoundToggle from './SoundToggle'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick, playHover } from '../utils/sound'

export type NavPage = 'home' | 'gear' | 'resources' | 'ask' | 'chat' | 'typing-test'

interface NavProps {
  onOpenSearch?: () => void
  currentPage?: NavPage
  onNavigate?: (page: NavPage, sectionId?: string) => void
}

export default function Nav({ onOpenSearch, currentPage = 'home', onNavigate }: NavProps) {
  const { language } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>(
    currentPage === 'home' ? 'experience' : currentPage
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveSection(currentPage)
    }
  }, [currentPage])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const update = () => {
      if (mq.matches) {
        setMobileMenuOpen(false)
      }
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (currentPage !== 'home') return

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const sections = ['experience', 'projects', 'about', 'skills', 'journey', 'contact']
          const scrollPos = window.scrollY + 220

          for (const sectionId of sections) {
            const el = document.getElementById(sectionId)
            if (el) {
              const top = el.offsetTop
              const height = el.offsetHeight
              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(sectionId)
                break
              }
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPage])

  const sectionLinks = [
    { id: 'experience', num: '01', label: language === 'fil' ? 'Karanasan' : 'Work', href: '#experience' },
    { id: 'projects', num: '02', label: language === 'fil' ? 'Proyekto' : 'Projects', href: '#projects' },
    { id: 'skills', num: '04', label: 'Stack', href: '#skills' },
    { id: 'journey', num: '05', label: language === 'fil' ? 'Lakbay' : 'Journey', href: '#journey' },
    { id: 'contact', num: '08', label: language === 'fil' ? 'Kontak' : 'Contact', href: '#contact' },
  ]

  const appLinks = [
    {
      id: 'gear' as NavPage,
      label: language === 'fil' ? 'Gamit' : 'Gears',
      tooltip: language === 'fil' ? 'Gamit (26 Items)' : 'Gears (26)',
      href: '#gear',
      icon: 'solar:laptop-minimalistic-linear',
    },
    {
      id: 'resources' as NavPage,
      label: 'Resources',
      tooltip: language === 'fil' ? 'Resources (35 Links)' : 'Resources (35)',
      href: '#resources',
      icon: 'solar:bookmark-square-minimalistic-linear',
    },
    {
      id: 'ask' as NavPage,
      label: 'Ask AI',
      tooltip: language === 'fil' ? 'Magtanong kay Chep (AI)' : 'Ask Anything (AI)',
      href: '#ask',
      icon: 'solar:magic-stick-3-linear',
    },
    {
      id: 'chat' as NavPage,
      label: 'Wall',
      tooltip: language === 'fil' ? 'Community Wall' : 'Community Wall',
      href: '#chat',
      icon: 'solar:chat-round-dots-linear',
    },
    {
      id: 'typing-test' as NavPage,
      label: 'Typing',
      tooltip: language === 'fil' ? 'Typing Test' : 'Typing Arena',
      href: '#typing-test',
      icon: 'solar:keyboard-linear',
    },
  ]

  const handleLinkClick = (id: string, href: string) => {
    playClick()
    setActiveSection(id)
    setMobileMenuOpen(false)

    if (
      id === 'gear' ||
      id === 'resources' ||
      id === 'ask' ||
      id === 'chat' ||
      id === 'typing-test'
    ) {
      onNavigate?.(id as NavPage)
      return
    }

    if (currentPage !== 'home') {
      onNavigate?.('home', id)
      return
    }

    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-[1220px] flex justify-center">
          <nav
            aria-label="Main Navigation"
            className="ponytail-nav pointer-events-auto w-full flex items-center justify-between gap-2 px-3 sm:px-4 py-2"
          >
            {/* Left: Avatar + Brand Monogram + Live Capiz Telemetry Pill */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="flex lg:hidden size-8 items-center justify-center rounded-full bg-muted text-foreground"
              >
                {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
              </button>

              <a
                href="#top"
                aria-label="Charles D. Cayetano — Back to top"
                onClick={(e) => {
                  e.preventDefault()
                  playClick()
                  if (currentPage !== 'home') {
                    onNavigate?.('home', 'top')
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                className="flex items-center gap-2.5 group"
              >
                <img
                  src="/images/Portfolio.webp"
                  alt={profile.name}
                  width={28}
                  height={28}
                  className="size-7 rounded-full object-cover border border-border"
                />
                <span className="font-mono font-extrabold text-[15px] tracking-[-0.03em] text-foreground">
                  chep<span className="ponytail-cur" aria-hidden="true" />
                </span>
              </a>

              <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span>PVDCI Coop · Capiz</span>
              </span>
            </div>

            {/* Center: Numbered Section Rail + Module Dock */}
            <div className="hidden lg:flex items-center gap-1">
              {sectionLinks.map((link) => {
                const isActive = currentPage === 'home' && activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onMouseEnter={playHover}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(link.id, link.href)
                    }}
                    className={`px-3 py-1.5 rounded-full text-[13px] transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'bg-foreground text-background font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'opacity-80' : 'text-[color:var(--faint)]'
                      }`}
                    >
                      {link.num}
                    </span>
                    <span>{link.label}</span>
                  </a>
                )
              })}

              <span className="mx-1.5 h-4 w-px bg-border" aria-hidden="true" />

              {/* 5 Interactive Developer App Icons with Labels */}
              <div className="flex items-center gap-0.5 rounded-full border border-border bg-muted/50 px-1.5 py-0.5">
                {appLinks.map((app) => {
                  const isActive = currentPage === app.id
                  return (
                    <a
                      key={app.id}
                      href={app.href}
                      title={app.tooltip}
                      onMouseEnter={playHover}
                      onClick={(e) => {
                        e.preventDefault()
                        handleLinkClick(app.id, app.href)
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-foreground text-background font-semibold'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon icon={app.icon} className="size-3.5 shrink-0" />
                      <span className="hidden xl:inline">{app.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Right: Search Ctrl+K + Sound + Lang + Theme + Direct Email CTA */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playClick()
                  onOpenSearch?.()
                }}
                onMouseEnter={playHover}
                aria-label="Search portfolio Ctrl+K"
                title="Search portfolio (Ctrl+K)"
                className="flex h-8 items-center gap-2 rounded-full border border-border bg-muted/70 px-3 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search size={12} />
                <span className="hidden sm:inline text-[11px]">Ctrl+K</span>
              </button>

              <div className="hidden sm:inline-flex">
                <SoundToggle />
              </div>

              <div className="hidden sm:inline-flex">
                <LanguageToggle />
              </div>

              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-xs transition-opacity duration-200 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Mobile Dropdown Sheet */}
      <div
        className={`fixed inset-x-3 mx-auto top-[74px] z-50 max-w-sm rounded-2xl border border-border bg-card p-3.5 shadow-2xl transition-all duration-200 lg:hidden ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            {language === 'fil' ? 'Mga Seksyon' : 'Blueprint Sections'}
          </div>
          {sectionLinks.map((link) => {
            const isActive = currentPage === 'home' && activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id, link.href)
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-foreground text-background font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <span>{link.label}</span>
                <span className="font-mono text-[10px] opacity-70">{link.num}</span>
              </a>
            )
          })}

          <div className="my-2 border-t border-border pt-2 px-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            {language === 'fil' ? 'Mga Interactive Module' : 'Interactive Modules'}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {appLinks.map((app) => {
              const isActive = currentPage === app.id
              return (
                <a
                  key={app.id}
                  href={app.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(app.id, app.href)
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-foreground text-background font-semibold'
                      : 'border border-border bg-muted/40 text-foreground'
                  }`}
                >
                  <Icon icon={app.icon} className="size-3.5 shrink-0" />
                  <span className="truncate">{app.tooltip}</span>
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between px-2">
          <SoundToggle compact />
          <LanguageToggle />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-muted px-3 py-1 text-xs font-mono text-foreground"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </>
  )
}
