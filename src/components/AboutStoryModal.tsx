import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Briefcase, GraduationCap, Award, Heart, Sparkles, Building2 } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { IOS_SPRING } from './MotionReveal'

interface AboutStoryModalProps {
  isOpen: boolean
  onClose: () => void
}

function getCurrentAge(year = 2000, month = 9, day = 20): number {
  const today = new Date()
  let age = today.getFullYear() - year
  const m = today.getMonth() + 1 - month
  if (m < 0 || (m === 0 && today.getDate() < day)) {
    age--
  }
  return age
}

export default function AboutStoryModal({ isOpen, onClose }: AboutStoryModalProps) {
  const { language } = useLanguage()
  const isFil = language === 'fil'
  const age = getCurrentAge(2000, 9, 20)

  useEffect(() => {
    if (!isOpen) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = originalOverflow
      window.__lenis?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  const timeline = [
    {
      period: isFil ? 'Set 29, 2026 — Kasalukuyan' : 'Sep 29, 2026 — Present',
      title: isFil
        ? 'IT Assistant - Software Developer'
        : 'IT Assistant - Software Developer',
      place: 'Pontevedra Peoples Multi-Purpose Cooperative (PVDCI) · Pontevedra, Capiz',
      icon: <Briefcase className="size-3.5" />,
      badge: isFil ? 'Kasalukuyang Trabaho' : 'Current Role',
      desc: isFil
        ? 'Kasalukuyang nagtatrabaho sa Pontevedra Peoples Multi-Purpose Cooperative (PVDCI), kung saan bumubuo at nagpapanatili ng mga production systems at user-friendly web applications.'
        : 'Currently working at Pontevedra Peoples Multi-Purpose Cooperative (PVDCI), building and maintaining production systems and user-friendly web applications.',
    },
    {
      period: isFil ? 'Dis 20, 2025 — Okt 10, 2026' : 'Dec 20, 2025 — Oct 10, 2026',
      title: isFil ? 'Freelance Software Developer' : 'Freelance Software Developer',
      place: isFil ? 'Independent Practice · Pilipinas' : 'Independent Practice · Philippines',
      icon: <Sparkles className="size-3.5" />,
      desc: isFil
        ? 'Nagsilbing freelance software developer na gumagawa ng mga custom web applications, POS suites, at digital workflow systems para sa iba’t ibang kliyente.'
        : 'Worked independently as a freelance software developer, delivering custom web applications, POS suites, and digital workflow systems for clients.',
    },
    {
      period: isFil ? 'Ago 12, 2025 — Dis 9, 2025' : 'Aug 12, 2025 — Dec 9, 2025',
      title: isFil
        ? 'Government Internship Program (GIP)'
        : 'Government Internship Program (GIP)',
      place: 'Department of Labor and Employment (DOLE)',
      icon: <Building2 className="size-3.5" />,
      badge: 'DOLE GIP',
      desc: isFil
        ? 'Nakilahok sa Government Internship Program (GIP) sa ilalim ng Department of Labor and Employment (DOLE), kung saan nakakuha ng mahalagang karanasan sa public service at IT operations.'
        : 'Completed the Government Internship Program (GIP) under the Department of Labor and Employment (DOLE), gaining hands-on public service and IT operations experience.',
    },
    {
      period: isFil ? 'Mar 20, 2025' : 'Mar 20, 2025',
      title: isFil
        ? 'Pumasa sa Part 1 — ICT Proficiency Diagnostic Examination'
        : 'Passed Part 1 — ICT Proficiency Diagnostic Examination',
      place: 'Department of Information and Communications Technology (DICT) · Roxas Avenue, Roxas City, Capiz',
      icon: <Award className="size-3.5" />,
      badge: 'DICT Passer',
      desc: isFil
        ? 'Matagumpay na naipasa ang Part 1 ng ICT Proficiency Diagnostic Examination ng DICT sa Roxas Avenue, Roxas City, Capiz.'
        : 'Passed Part 1 of the DICT ICT Proficiency Diagnostic Examination held at Roxas Avenue, Roxas City, Capiz.',
    },
    {
      period: isFil ? 'Set 20, 2021 — Hul 2025' : 'Sep 20, 2021 — Jul 2025',
      title: isFil
        ? 'Bachelor of Science in Information Technology (BSIT)'
        : 'Bachelor of Science in Information Technology (BSIT)',
      place: 'Filamer Christian University · Roxas City, Capiz',
      icon: <GraduationCap className="size-3.5" />,
      badge: isFil ? 'Nagtapos sa edad na 24' : 'Graduated at age 24',
      desc: isFil
        ? 'Nagsimula sa kolehiyo noong mismong kaarawan ko (Setyembre 20, 2021) at matagumpay na nagtapos ng BSIT noong Hulyo 2025.'
        : 'Started college on my birthday (September 20, 2021) and graduated with a Bachelor of Science in Information Technology in July 2025.',
    },
    {
      period: isFil ? 'Hun 2019 — Mar 2021' : 'Jun 2019 — Mar 2021',
      title: isFil
        ? 'Senior High School — TVL-ICT (With Honors, Grade 11 & 12)'
        : 'Senior High School — TVL-ICT (With Honors, Grade 11 & 12)',
      place: 'Panitan National High School · Pob. Ilawod, Panitan, Capiz',
      icon: <Award className="size-3.5" />,
      badge: 'With Honors',
      desc: isFil
        ? 'Nagtapos sa strand na Technical-Vocational-Livelihood — Information and Communications Technology (TVL-ICT) na may karangalang With Honors sa parehong Grade 11 at Grade 12.'
        : 'Graduated under the Technical-Vocational-Livelihood — Information and Communications Technology (TVL-ICT) strand with Honors in both Grade 11 and Grade 12.',
    },
    {
      period: '2017 — 2019',
      title: isFil ? 'Dalawang Taong Paghinto at Pagbangon' : '2-Year Pause & Turning Point',
      place: 'Panitan, Capiz',
      icon: <Heart className="size-3.5" />,
      desc: isFil
        ? 'Tumigil ako sa pag-aaral nang 2 taon dahil sa pagkalulong sa online games (League of Legends). Kalaunan, na-realize kong walang patutunguhan ang buhay ko kung magpapatuloy iyon — kaya nakiusap ako kay Mama para sa pangalawang pagkakataon, at binigyan niya ako ng 2nd chance na naging simula ng pagbabago ng buhay ko.'
        : 'Stopped schooling for 2 years due to online gaming (League of Legends). I eventually realized my life was going nowhere if I stayed on that path — I asked my mother for a second chance, and that turning point pushed me to come back stronger and graduate with honors.',
    },
    {
      period: '2013 — 2017',
      title: isFil ? 'Junior High School' : 'Junior High School',
      place: 'Panitan National High School · Panitan, Capiz',
      icon: <GraduationCap className="size-3.5" />,
      desc: isFil
        ? 'Natapos ang Junior High School sa Panitan National High School.'
        : 'Completed Junior High School at Panitan National High School.',
    },
    {
      period: '2007 — 2012',
      title: isFil ? 'Elementarya' : 'Elementary Education',
      place: 'Antonio Belo Memorial School · Timpas, Panitan, Capiz',
      icon: <GraduationCap className="size-3.5" />,
      desc: isFil
        ? 'Nag-aral at nagtapos ng elementarya sa Antonio Belo Memorial School sa Timpas, Panitan, Capiz.'
        : 'Completed elementary school at Antonio Belo Memorial School in Timpas, Panitan, Capiz.',
    },
    {
      period: isFil ? '2004 — 2007' : '2004 — 2007',
      title: isFil ? 'Day Care at Paglaki kasama si Lola' : 'Day Care & Growing Up with Lola',
      place: 'Sitio Calabasana, Timpas, Panitan, Capiz',
      icon: <Heart className="size-3.5" />,
      desc: isFil
        ? 'Nag-day care sa Sitio Calabasana, Timpas, Panitan, Capiz. Lumaki ako sa piling ng aking Lola matapos umalis si Mama noong 2004 upang magtrabaho at mapag-aral kaming dalawang magkapatid na parehong lalaki, habang si Papa ay nagsisikap bilang karpintero at magsasaka.'
        : 'Attended Day Care in Sitio Calabasana, Timpas, Panitan, Capiz. I grew up under the care of my grandmother after my mother left in 2004 to work and support our education, alongside my father — a hardworking carpenter and farmer — and my brother (two boys in the family).',
    },
  ]

  const content = (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-story-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={IOS_SPRING}
            className="relative z-10 w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-3xl border border-border bg-white/95 dark:bg-[#020817]/95 backdrop-blur-2xl backdrop-saturate-150 dark:border-[#1e293b] shadow-2xl overflow-hidden will-change-transform"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 bg-white/60 dark:bg-[#060d1f]/75 backdrop-blur-xl shrink-0">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src="/images/about-portrait.jpg"
                  alt={profile.name}
                  className="size-12 rounded-2xl object-cover object-top border border-border shrink-0"
                />
                <div className="min-w-0">
                  <h2
                    id="about-story-title"
                    className="text-base sm:text-lg font-bold text-foreground truncate"
                  >
                    {profile.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {isFil
                      ? `${age} taong gulang · Ipinanganak noong Setyembre 20, 2000`
                      : `${age} years old · Born September 20, 2000`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-background/70 text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div data-lenis-prevent className="overflow-y-auto p-5 sm:p-6 space-y-6">
              <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                {isFil
                  ? `Ako si ${profile.name}, ${age} taong gulang, mula sa Timpas, Panitan, Capiz. Narito ang kwento ng aking paglaki, pag-aaral, pagbangon mula sa mga pagsubok, at paglalakbay bilang isang Software Developer.`
                  : `I am ${profile.name}, ${age} years old, from Timpas, Panitan, Capiz. Here is my personal journey — from growing up with my grandmother, overcoming setbacks, earning a second chance at school, to building software systems today.`}
              </p>

              {/* Vertical Timeline */}
              <ol className="relative border-l border-border ml-3 space-y-6">
                {timeline.map((item, idx) => (
                  <li key={idx} className="ml-6 space-y-1.5">
                    <span className="absolute -left-3.5 flex size-7 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm">
                      {item.icon}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
                        {item.period}
                      </span>
                      {item.badge && (
                        <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-semibold text-foreground">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-bold text-foreground leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-muted-foreground">{item.place}</p>
                    <p className="text-xs sm:text-sm text-[color:var(--soft)] leading-relaxed">
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )

  return typeof document !== 'undefined' ? createPortal(content, document.body) : null
}
