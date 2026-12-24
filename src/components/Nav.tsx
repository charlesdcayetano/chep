import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick } from '../utils/sound'

export type NavPage = 'home' | 'gear' | 'resources' | 'ask' | 'chat' | 'typing-test'

interface NavProps {
  onOpenSearch?: () => void
  currentPage?: NavPage
  onNavigate?: (page: NavPage, sectionId?: string) => void
  showIntro?: boolean
}

export default function Nav({ currentPage = 'home', onNavigate, showIntro = false }: NavProps) {
  const { language } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>(
    currentPage === 'home' ? 'experience' : currentPage
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.__lenis?.start()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (currentPage !== 'home') setActiveSection(currentPage)
  }, [currentPage])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => {
      if (mq.matches) setMobileMenuOpen(false)
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (currentPage !== 'home') return
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const sections = ['experience', 'projects', 'blogs', 'skills', 'about', 'contact']
          const scrollPos = window.scrollY + 240
          for (const sectionId of sections) {
            const el = document.getElementById(sectionId)
            if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
              setActiveSection(sectionId)
              break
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
    { id: 'experience', label: language === 'fil' ? 'Karanasan' : 'Work', href: '#experience' },
    { id: 'projects', label: language === 'fil' ? 'Proyekto' : 'Projects', href: '#projects' },
    { id: 'blogs', label: 'Blogs', href: '#blogs' },
    { id: 'skills', label: language === 'fil' ? 'Kasanayan' : 'Skills', href: '#skills' },
    { id: 'about', label: language === 'fil' ? 'Tungkol' : 'About', href: '#about' },
    { id: 'contact', label: language === 'fil' ? 'Kontak' : 'Contact', href: '#contact' },
  ]

  const handleLinkClick = (id: string, href: string) => {
    playClick()
    setActiveSection(id)
    setMobileMenuOpen(false)
    if (currentPage !== 'home') {
      onNavigate?.('home', id)
      return
    }
    const el = document.querySelector(href) as HTMLElement | null
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -104, duration: 1.25 })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      {/* iOS Glass Spring-Morphed Floating Pill Navbar (Desktop + Mobile smooth shrink on scroll) */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-[70] px-3 sm:px-6 pointer-events-none">
        <motion.nav
          aria-label="Main Navigation"
          initial={false}
          animate={{
            width: isScrolled ? '92%' : '100%',
            maxWidth: isScrolled ? 760 : 1120,
            paddingTop: isScrolled ? 8 : 11,
            paddingBottom: isScrolled ? 8 : 11,
            paddingLeft: isScrolled ? 14 : 18,
            paddingRight: isScrolled ? 14 : 18,
          }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 28,
            mass: 0.75,
          }}
          className="mx-auto pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 rounded-full border border-border bg-white/80 dark:bg-[#020817]/90 backdrop-blur-2xl backdrop-saturate-150 dark:border-[#1e293b] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Left Group: Square Rounded Avatar + Brand + Nav Links */}
          <div className="flex items-center gap-6 sm:gap-8 min-w-0">
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="flex md:hidden size-8 items-center justify-center rounded-full bg-muted text-foreground"
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>

              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault()
                  playClick()
                  if (currentPage !== 'home') {
                    onNavigate?.('home', 'top')
                  } else if (window.__lenis) {
                    window.__lenis.scrollTo(0, { duration: 1.25 })
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
              >
                {showIntro ? (
                  <div className="size-8 shrink-0" aria-hidden="true" />
                ) : (
                  <motion.img
                    layoutId="chep-intro-avatar"
                    src="/images/Portfolio.webp"
                    alt={profile.name}
                    width={34}
                    height={34}
                    transition={{ type: 'spring', stiffness: 240, damping: 28, mass: 0.9 }}
                    className="size-8 rounded-lg object-cover border border-border"
                  />
                )}
                <span className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                  {profile.handle}
                </span>
              </a>
            </div>

            {/* Links grouped beside Brand */}
            <div className="hidden md:flex items-center gap-5 sm:gap-6">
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
                    className={`relative py-1 text-sm sm:text-[15px] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-foreground font-semibold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="chep-nav-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-foreground"
                      />
                    )}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Group: Language + Theme */}
          <div className="flex items-center gap-3.5 shrink-0">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-[60] bg-background/40 backdrop-blur-xl md:hidden"
            />
            <motion.div
              key="nav-panel"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="fixed inset-x-4 top-[84px] z-[65] mx-auto max-w-sm rounded-3xl border border-border bg-white/95 dark:bg-[#020817]/95 backdrop-blur-2xl backdrop-saturate-150 dark:border-[#1e293b] shadow-2xl p-2 space-y-1 md:hidden"
            >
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
                    className={`block rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-foreground text-background font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
