import { useEffect, useState, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { useUi } from './i18n/useUi'
import Nav, { type NavPage } from './components/Nav'
import ProfileHeader from './components/ProfileHeader'
import Experience from './components/Experience'
import DeferredSection from './components/DeferredSection'
import { animatePageEntrance } from './utils/animeEffects'

const Projects = lazy(() => import('./components/Projects'))
const InteractiveBento = lazy(() => import('./components/InteractiveBento'))
const About = lazy(() => import('./components/About'))
const GithubActivity = lazy(() => import('./components/GithubActivity'))
const Skills = lazy(() => import('./components/Skills'))
const Education = lazy(() => import('./components/Education'))
const Certifications = lazy(() => import('./components/Certifications'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))
const CommandPalette = lazy(() => import('./components/CommandPalette'))
const Gear = lazy(() => import('./components/Gear'))
const Resources = lazy(() => import('./components/Resources'))
const AskAnything = lazy(() => import('./components/AskAnything'))
const CommunityChat = lazy(() => import('./components/CommunityChat'))
const TypingTest = lazy(() => import('./components/TypingTest'))

function DocumentLang() {
  const { language } = useLanguage()
  useEffect(() => {
    document.documentElement.lang = language === 'fil' ? 'fil' : 'en'
  }, [language])
  return null
}

function SkipLink() {
  const { ui } = useUi()
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background shadow-lg"
    >
      {ui.skipToContent}
    </a>
  )
}

function getPageFromHash(): NavPage {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash
  if (hash === '#gear') return 'gear'
  if (hash === '#resources') return 'resources'
  if (hash === '#ask') return 'ask'
  if (hash === '#chat') return 'chat'
  if (hash === '#typing-test') return 'typing-test'
  return 'home'
}

function PortfolioContent() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<NavPage>(getPageFromHash)

  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash()
      setCurrentPage(page)
      if (page !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
    }
  }, [])

  const handleNavigate = (page: NavPage, sectionId?: string) => {
    if (page !== 'home') {
      window.location.hash = `#${page}`
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setCurrentPage('home')
      if (sectionId && sectionId !== 'top') {
        window.location.hash = `#${sectionId}`
        setTimeout(() => {
          const el = document.getElementById(sectionId)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      } else {
        window.location.hash = ''
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Trigger Anime.js entrance animation when switching pages
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      animatePageEntrance('#page-view')
    })
    return () => cancelAnimationFrame(raf)
  }, [currentPage])

  return (
    <div
      id="top"
      className="relative min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background transition-colors duration-200"
    >
      {/* kroszborg.co Dot-Matrix Vignette Backdrop */}
      <div className="sabine-bg" aria-hidden="true" />
      <div className="krosz-noise" aria-hidden="true" />

      <div className="relative z-10">
        {/* Floating Morphing Glassmorphic Pill Navbar (kroszborg.co) */}
        <Nav
          onOpenSearch={() => setIsSearchOpen(true)}
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />

        {/* Global Command Search Palette */}
        {isSearchOpen && (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              onNavigate={handleNavigate}
            />
          </Suspense>
        )}

        <div id="page-view" className="mx-auto max-w-[740px] px-6 sm:px-8 pt-28 pb-24">
          <AnimatePresence mode="wait">
            {currentPage === 'gear' && (
              <motion.div
                key="gear"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen pt-24 text-center font-mono text-xs text-muted-foreground">
                      Loading gears used...
                    </div>
                  }
                >
                  <Gear onBackToHome={(target) => handleNavigate('home', target)} />
                  <Footer />
                </Suspense>
              </motion.div>
            )}

            {currentPage === 'resources' && (
              <motion.div
                key="resources"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen pt-24 text-center font-mono text-xs text-muted-foreground">
                      Loading resources directory...
                    </div>
                  }
                >
                  <Resources onBackToHome={(target) => handleNavigate('home', target)} />
                  <Footer />
                </Suspense>
              </motion.div>
            )}

            {currentPage === 'ask' && (
              <motion.div
                key="ask"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-5xl"
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen pt-24 text-center font-mono text-xs text-muted-foreground">
                      Loading portfolio assistant...
                    </div>
                  }
                >
                  <AskAnything onBackToHome={(target) => handleNavigate('home', target)} />
                  <Footer />
                </Suspense>
              </motion.div>
            )}

            {currentPage === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-5xl"
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen pt-24 text-center font-mono text-xs text-muted-foreground">
                      Loading guestbook...
                    </div>
                  }
                >
                  <CommunityChat onBackToHome={(target) => handleNavigate('home', target)} />
                  <Footer />
                </Suspense>
              </motion.div>
            )}

            {currentPage === 'typing-test' && (
              <motion.div
                key="typing-test"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-5xl"
              >
                <Suspense
                  fallback={
                    <div className="min-h-screen pt-24 text-center font-mono text-xs text-muted-foreground">
                      Loading typing benchmark...
                    </div>
                  }
                >
                  <TypingTest onBackToHome={(target) => handleNavigate('home', target)} />
                  <Footer />
                </Suspense>
              </motion.div>
            )}

            {currentPage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <main id="main" className="min-w-0 space-y-24">
                  {/* Hero */}
                  <ProfileHeader />

                  {/* Experience */}
                  <Experience />

                  <Suspense fallback={null}>
                    <DeferredSection id="projects" minHeight="420px">
                      <Projects />
                    </DeferredSection>

                    <DeferredSection id="about" minHeight="200px">
                      <About />
                    </DeferredSection>

                    <DeferredSection id="skills" minHeight="220px">
                      <Skills />
                    </DeferredSection>

                    <DeferredSection id="journey" minHeight="260px">
                      <InteractiveBento />
                    </DeferredSection>

                    <DeferredSection id="education" minHeight="160px">
                      <Education />
                    </DeferredSection>

                    <DeferredSection id="github" minHeight="160px">
                      <GithubActivity />
                    </DeferredSection>

                    <DeferredSection id="certifications" minHeight="240px">
                      <Certifications />
                    </DeferredSection>

                    <DeferredSection id="contact" minHeight="200px">
                      <Contact />
                    </DeferredSection>

                    <DeferredSection id="footer" minHeight="80px">
                      <Footer />
                    </DeferredSection>
                  </Suspense>
                </main>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <DocumentLang />
      <SkipLink />
      <PortfolioContent />
    </LanguageProvider>
  )
}
