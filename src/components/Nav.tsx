import { useEffect, useState } from 'react'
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
          const sections = ['experience', 'projects', 'about', 'contact']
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
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className="krosz-nav fixed top-0 inset-x-0 z-50 h-16">
        <nav
          aria-label="Main Navigation"
          className="mx-auto max-w-[740px] h-full px-6 sm:px-8 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="flex md:hidden size-8 items-center justify-center rounded-md border border-border text-foreground"
            >
              {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                playClick()
                if (currentPage !== 'home') {
                  onNavigate?.('home', 'top')
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="text-sm font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity"
            >
              {profile.name}
            </a>
          </div>

          <div className="hidden md:flex items-center gap-6">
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
                  className={`text-sm transition-colors ${
                    isActive
                      ? 'text-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex">
              <LanguageToggle />
            </div>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background px-6 py-5 space-y-3 md:hidden">
          <div className="flex flex-col space-y-2.5">
            {sectionLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.id, link.href)
                }}
                className="text-sm font-medium text-foreground py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-border">
            <LanguageToggle />
          </div>
        </div>
      )}
    </>
  )
}
