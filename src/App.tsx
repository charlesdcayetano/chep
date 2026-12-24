import { useEffect, useState, lazy, Suspense } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { useUi } from './i18n/useUi'
import Nav, { type NavPage } from './components/Nav'
import IntroSplash from './components/IntroSplash'
import ProfileHeader from './components/ProfileHeader'
import Experience from './components/Experience'
import DeferredSection from './components/DeferredSection'
import { ScrollProgress, MotionReveal } from './components/MotionReveal'
import SmoothScroll from './components/SmoothScroll'
import { animatePageEntrance } from './utils/animeEffects'

const Projects = lazy(() => import('./components/Projects'))
const Blogs = lazy(() => import('./components/Blogs'))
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
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1350)
    return () => window.clearTimeout(timer)
  }, [])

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
        return
      }
      // Anti-inspect deterrents: block F12, Ctrl/Cmd+Shift+I/J/C, Ctrl/Cmd+U
      const key = e.key.toLowerCase()
      const mod = e.ctrlKey || e.metaKey
      if (
        e.key === 'F12' ||
        (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        (mod && key === 'u')
      ) {
        e.preventDefault()
      }
    }
    const handleContextMenu = (e: MouseEvent) => e.preventDefault()
    const handleDragStart = (e: DragEvent) => e.preventDefault()

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('contextmenu', handleContextMenu)
    window.addEventListener('dragstart', handleDragStart)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('contextmenu', handleContextMenu)
      window.removeEventListener('dragstart', handleDragStart)
    }
  }, [])

  // Trigger Anime.js entrance animation when switching pages
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      animatePageEntrance('#page-view')
    })
    return () => cancelAnimationFrame(raf)
  }, [currentPage])

  return (
    <LayoutGroup>
      <IntroSplash show={showIntro} />
      <div
        id="top"
        className="relative min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background transition-colors duration-200"
      >
      {/* kroszborg.co Dot-Matrix Vignette Backdrop */}
      <div className="sabine-bg" aria-hidden="true" />
      <div className="krosz-noise" aria-hidden="true" />

      <div className="relative z-10">
        {/* Lenis Momentum Smooth Scrolling (exact kroszborg.co smoothness) */}
        <SmoothScroll />

        {/* Smooth Top Reading Progress Bar (kroszborg.co) */}
        <ScrollProgress />

        {/* Top Navigation Bar */}
        <Nav
          onOpenSearch={() => setIsSearchOpen(true)}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          showIntro={showIntro}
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

        <div id="page-view" className="mx-auto max-w-[1140px] px-5 sm:px-6 pt-28 sm:pt-32 pb-16">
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
                {/* Exact kroszborg.co 2-Column Sticky Left Sidebar (~300px) + Right Scrollable Content */}
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
                  {/* Left Sticky Sidebar (ProfileHeader) */}
                  <aside className="w-full lg:w-[300px] lg:shrink-0 lg:sticky lg:top-24">
                    <ProfileHeader />
                  </aside>

                  {/* Right Scrollable Main Content */}
                  <main id="main" className="flex-1 min-w-0 space-y-16">
                    <Experience />

                    <Suspense fallback={null}>
                      <DeferredSection id="projects" minHeight="420px">
                        <MotionReveal>
                          <Projects />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="blogs" minHeight="220px">
                        <MotionReveal>
                          <Blogs />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="skills" minHeight="220px">
                        <MotionReveal>
                          <Skills />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="about" minHeight="200px">
                        <MotionReveal>
                          <About />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="journey" minHeight="260px">
                        <MotionReveal>
                          <InteractiveBento />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="education" minHeight="160px">
                        <MotionReveal>
                          <Education />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="github" minHeight="160px">
                        <MotionReveal>
                          <GithubActivity />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="certifications" minHeight="240px">
                        <MotionReveal>
                          <Certifications />
                        </MotionReveal>
                      </DeferredSection>

                      <DeferredSection id="contact" minHeight="200px">
                        <MotionReveal>
                          <Contact />
                        </MotionReveal>
                      </DeferredSection>
                    </Suspense>
                  </main>
                </div>

                {/* Full-Width Centered Quote & Footer Below the 2-Column Grid (exact kroszborg.co) */}
                <Suspense fallback={null}>
                  <DeferredSection id="footer" minHeight="120px">
                    <MotionReveal>
                      <Footer />
                    </MotionReveal>
                  </DeferredSection>
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
    </LayoutGroup>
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
