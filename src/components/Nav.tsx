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
}

export default function Nav({ currentPage = 'home', onNavigate }: NavProps) {
  const { language } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>(
    currentPage === 'home' ? 'experience' : currentPage
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
          const sections = ['experience', 'projects', 'skills', 'about', 'contact']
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
    { id: 'skills', label: 'Skills', href: '#skills' },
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
      {/* Exact kroszborg.co Spring-Morphed Floating Pill Navbar (Desktop + Mobile smooth shrink on scroll) */}
      <header className="fixed top-3.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <motion.nav
          aria-label="Main Navigation"
          initial={false}
          animate={{
            width: isScrolled ? '90%' : '100%',
            maxWidth: isScrolled ? 660 : 1120,
            paddingTop: isScrolled ? 7 : 13,
            paddingBottom: isScrolled ? 7 : 13,
            paddingLeft: isScrolled ? 16 : 24,
            paddingRight: isScrolled ? 16 : 24,
          }}
          transition={{
            type: 'spring',
            stiffness: 240,
            damping: 30,
            mass: 0.9,
          }}
          className="mx-auto pointer-events-auto flex items-center justify-between gap-3 sm:gap-4 rounded-full border border-border bg-background/85 backdrop-blur-xl shadow-md overflow-hidden"
        >
          {/* Left Group: Square Rounded Avatar + Brand + Plain Nav Links (exact kroszborg.co alignment) */}
          <div className="flex items-center gap-5 sm:gap-7 min-w-0">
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
                <img
                  src="/images/Portfolio.webp"
                  alt={profile.name}
                  width={34}
                  height={34}
                  className="size-8 rounded-lg object-cover border border-border"
                />
                <span className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                  {profile.handle}
                </span>
              </a>
            </div>

            {/* Links grouped beside Brand */}
            <div className="hidden md:flex items-center gap-5">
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
                        layoutId="krosz-nav-underline"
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
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:inline-flex">
              <LanguageToggle />
            </div>
            <ThemeToggle />
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="fixed inset-x-4 top-[76px] z-40 mx-auto max-w-sm rounded-2xl border border-border bg-background/95 backdrop-blur-xl p-3 shadow-xl space-y-1 md:hidden"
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
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-foreground text-background font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <div className="pt-2.5 mt-2 border-t border-border px-1">
              <LanguageToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
