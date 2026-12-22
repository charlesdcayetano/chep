import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import {
  SiLaravel,
  SiPhp,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiJavascript,
  SiShadcnui,
  SiMysql,
  SiSupabase,
  SiPrisma,
  SiDocker,
  SiGit,
  SiCloudflare,
  SiVercel,
  SiRender,
  SiRailway,
} from 'react-icons/si'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick } from '../utils/sound'
import { IOS_SPRING } from './MotionReveal'
import AboutStoryModal from './AboutStoryModal'

export default function About() {
  const { language } = useLanguage()
  const isFil = language === 'fil'
  const [portraitOpen, setPortraitOpen] = useState(false)
  const [storyOpen, setStoryOpen] = useState(false)

  useEffect(() => {
    if (!portraitOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortraitOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [portraitOpen])

  const techIcons = [
    { name: 'Laravel', icon: <SiLaravel aria-hidden="true" className="size-5 text-[#FF2D20]" /> },
    { name: 'PHP', icon: <SiPhp aria-hidden="true" className="size-5 text-[#777BB4]" /> },
    { name: 'React.js', icon: <SiReact aria-hidden="true" className="size-5 text-[#61DAFB]" /> },
    { name: 'Next.js', icon: <SiNextdotjs aria-hidden="true" className="size-5 text-foreground" /> },
    { name: 'Vue.js', icon: <SiVuedotjs aria-hidden="true" className="size-5 text-[#4FC08D]" /> },
    { name: 'JavaScript', icon: <SiJavascript aria-hidden="true" className="size-5 text-[#F7DF1E]" /> },
    { name: 'shadcn/ui', icon: <SiShadcnui aria-hidden="true" className="size-5 text-foreground" /> },
    { name: 'MySQL', icon: <SiMysql aria-hidden="true" className="size-5 text-[#4479A1]" /> },
    { name: 'Supabase', icon: <SiSupabase aria-hidden="true" className="size-5 text-[#3ECF8E]" /> },
    { name: 'Prisma', icon: <SiPrisma aria-hidden="true" className="size-5 text-foreground" /> },
    { name: 'Docker', icon: <SiDocker aria-hidden="true" className="size-5 text-[#2496ED]" /> },
    { name: 'Git', icon: <SiGit aria-hidden="true" className="size-5 text-[#F05032]" /> },
    { name: 'Cloudflare', icon: <SiCloudflare aria-hidden="true" className="size-5 text-[#F38020]" /> },
    { name: 'Vercel', icon: <SiVercel aria-hidden="true" className="size-5 text-foreground" /> },
    { name: 'Render', icon: <SiRender aria-hidden="true" className="size-5 text-foreground" /> },
    { name: 'Railway', icon: <SiRailway aria-hidden="true" className="size-5 text-foreground" /> },
  ]

  return (
    <section id="about" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {isFil ? 'Tungkol sa Akin' : 'About'}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">Pontevedra, Capiz</span>
      </div>

      {/* About Layout: Rounded-xl Square Avatar + Name + Bio + Colored Tech Icons */}
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <button
          type="button"
          onClick={() => {
            playClick()
            setPortraitOpen(true)
          }}
          aria-label={isFil ? 'Tingnan ang larawan' : 'View portrait'}
          title={isFil ? 'Tingnan ang larawan' : 'View portrait'}
          className="rounded-xl shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          <img
            src="/images/about-portrait.jpg"
            alt={profile.name}
            width={144}
            height={144}
            loading="lazy"
            className="size-28 sm:size-36 rounded-xl object-cover object-top border border-border transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </button>

        <div className="space-y-4 min-w-0">
          <div>
            <h3 className="text-lg font-bold text-foreground">{profile.name}</h3>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">{profile.title}</p>
          </div>

          <div className="space-y-3 text-sm text-[color:var(--soft)] leading-[1.75]">
            {isFil ? (
              <>
                <p>
                  Nagtatrabaho ako bilang IT Assistant at software developer sa{' '}
                  <strong className="text-foreground font-semibold">PVDCI</strong>, kung saan
                  pinamumunuan ko ang pagbuo at pagpapanatili ng{' '}
                  <a
                    href="https://linkcoop.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-semibold underline underline-offset-4"
                  >
                    LinkCoop
                  </a>{' '}
                  at mga internal network tool ng opisina.
                </p>
                <p>
                  Binuo ko rin ang{' '}
                  <strong className="text-foreground font-semibold">Dahonari</strong>, isang
                  paperless lesson plan submission at digital review system na may automated weekly
                  cut-off tagging at audit trail.
                </p>
                <p>
                  Nakatuon ako sa pag-develop ng mga <strong className="text-foreground font-semibold">user-friendly systems</strong> na
                  mabilis, madaling gamitin, at maaasahan para sa pang-araw-araw na operasyon.
                </p>
              </>
            ) : (
              <>
                <p>
                  I work as an IT Assistant and software developer at{' '}
                  <strong className="text-foreground font-semibold">PVDCI</strong>, where I
                  build and maintain{' '}
                  <a
                    href="https://linkcoop.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-semibold underline underline-offset-4"
                  >
                    LinkCoop
                  </a>{' '}
                  and internal branch network tools alongside monthly Credit Information Corporation
                  (CIC) reporting.
                </p>
                <p>
                  I also built <strong className="text-foreground font-semibold">Dahonari</strong>,
                  a paperless lesson plan submission and digital review system with automated weekly
                  cut-off tagging and audit trails.
                </p>
                <p>
                  I focus on developing <strong className="text-foreground font-semibold">user-friendly systems</strong> that
                  are fast, intuitive, and reliable for everyday operations.
                </p>
              </>
            )}
          </div>

          {/* Single Horizontal Row of Borderless Colored Tech Icons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {techIcons.map((t) => (
              <motion.span
                key={t.name}
                title={t.name}
                whileHover={{ y: -3, scale: 1.15 }}
                whileTap={{ scale: 0.94 }}
                transition={IOS_SPRING}
                className="inline-flex cursor-pointer items-center justify-center will-change-transform"
              >
                {t.icon}
              </motion.span>
            ))}
          </div>

          {/* More About Button with Portrait */}
          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={IOS_SPRING}
              onClick={() => {
                playClick()
                setStoryOpen(true)
              }}
              className="btn-inner-shadow inline-flex items-center gap-2.5 rounded-full border border-border bg-white/75 dark:bg-[#0f172a]/80 backdrop-blur-xl pl-1.5 pr-4 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:border-foreground/30 transition-colors will-change-transform"
            >
              <img
                src="/images/about-portrait.jpg"
                alt=""
                aria-hidden="true"
                className="size-7 rounded-full object-cover object-top border border-border"
              />
              <span>
                {isFil
                  ? `Kilalanin pa si ${profile.name} →`
                  : `More about ${profile.name} →`}
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      <AboutStoryModal isOpen={storyOpen} onClose={() => setStoryOpen(false)} />

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {portraitOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={profile.name}
                className="fixed inset-0 z-[90] flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setPortraitOpen(false)}
                  className="fixed inset-0 bg-black/75 backdrop-blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={IOS_SPRING}
                  className="relative z-10 max-w-md w-full rounded-3xl border border-border bg-white/95 dark:bg-[#020817]/95 backdrop-blur-2xl p-3 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setPortraitOpen(false)}
                    aria-label="Close preview"
                    className="absolute top-5 right-5 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-md border border-border text-foreground hover:opacity-80 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                  <img
                    src="/images/about-portrait.jpg"
                    alt={profile.name}
                    className="w-full max-h-[80dvh] rounded-2xl object-cover object-top"
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
