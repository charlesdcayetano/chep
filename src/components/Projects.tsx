import { useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe, Layers } from 'lucide-react'
import {
  SiLaravel,
  SiPhp,
  SiMysql,
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiInertia,
  SiRedis,
  SiLeaflet,
  SiTypescript,
  SiBootstrap,
  SiVercel,
  SiPostgresql,
} from 'react-icons/si'
import { projects, type Project } from '../data/projects'
import { useUi } from '../i18n/useUi'
import ProjectModal from './ProjectModal'
import { playClick } from '../utils/sound'
import { IOS_SPRING, KROSZ_EASE } from './MotionReveal'

const techIconMap: Record<string, React.ReactNode> = {
  Laravel: <SiLaravel aria-hidden="true" className="size-[18px] text-[#FF2D20]" />,
  'Laravel 11': <SiLaravel aria-hidden="true" className="size-[18px] text-[#FF2D20]" />,
  PHP: <SiPhp aria-hidden="true" className="size-[18px] text-[#777BB4]" />,
  'PHP 8.2': <SiPhp aria-hidden="true" className="size-[18px] text-[#777BB4]" />,
  MySQL: <SiMysql aria-hidden="true" className="size-[18px] text-[#4479A1]" />,
  PostgreSQL: <SiPostgresql aria-hidden="true" className="size-[18px] text-[#4169E1]" />,
  'Tailwind CSS': <SiTailwindcss aria-hidden="true" className="size-[18px] text-[#06B6D4]" />,
  JavaScript: <SiJavascript aria-hidden="true" className="size-[18px] text-[#F7DF1E]" />,
  React: <SiReact aria-hidden="true" className="size-[18px] text-[#61DAFB]" />,
  'Next.js': <SiNextdotjs aria-hidden="true" className="size-[18px] text-foreground" />,
  'Vue 3': <SiVuedotjs aria-hidden="true" className="size-[18px] text-[#4FC08D]" />,
  'Inertia.js': <SiInertia aria-hidden="true" className="size-[18px] text-[#9553E9]" />,
  Redis: <SiRedis aria-hidden="true" className="size-[18px] text-[#DC382D]" />,
  Leaflet: <SiLeaflet aria-hidden="true" className="size-[18px] text-[#199900]" />,
  TypeScript: <SiTypescript aria-hidden="true" className="size-[18px] text-[#3178C6]" />,
  Bootstrap: <SiBootstrap aria-hidden="true" className="size-[18px] text-[#7952B3]" />,
  Vercel: <SiVercel aria-hidden="true" className="size-[18px] text-foreground" />,
}

type CategoryFilter = 'All' | 'Systems & Billing' | 'SaaS & Web' | 'GovTech & Civic'

export default function Projects() {
  const { t, language } = useUi()
  const isFil = language === 'fil'
  const [filter, setFilter] = useState<CategoryFilter>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const getCategoryLabel = (cat: CategoryFilter) => {
    if (!isFil) return cat
    switch (cat) {
      case 'All':
        return 'Lahat'
      case 'Systems & Billing':
        return 'Billing & Ops'
      case 'SaaS & Web':
        return 'SaaS & EdTech'
      case 'GovTech & Civic':
        return 'GovTech'
    }
  }

  const openProjectModal = (p: Project) => {
    playClick()
    setSelectedProject(p)
    setIsModalOpen(true)
  }

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      return (
        filter === 'All' ||
        (filter === 'Systems & Billing' &&
          (p.category.includes('Billing') ||
            p.category.includes('Lending') ||
            p.category.includes('Booking') ||
            p.category.includes('NOC') ||
            p.category.includes('Network') ||
            p.category.includes('Operations'))) ||
        (filter === 'SaaS & Web' &&
          (p.category.includes('SaaS') ||
            p.category.includes('Academic') ||
            p.category.includes('Healthcare'))) ||
        (filter === 'GovTech & Civic' &&
          (p.category.includes('Public') || p.category.includes('Transit')))
      )
    })
  }, [filter])

  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {isFil ? 'Mga Proyekto' : 'Projects'}
        </h2>

        {/* Sliding Solid Pill Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-white/65 dark:bg-[#060d1f]/75 backdrop-blur-xl backdrop-saturate-150 p-1">
          {(['All', 'Systems & Billing', 'SaaS & Web', 'GovTech & Civic'] as CategoryFilter[]).map(
            (cat) => {
              const isActive = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClick()
                    setFilter(cat)
                  }}
                  className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    isActive ? 'text-background' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="krosz-project-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-foreground -z-10"
                    />
                  )}
                  <span className="relative z-10">{getCategoryLabel(cat)}</span>
                </button>
              )
            }
          )}
        </div>
      </div>

      {/* Exact kroszborg.co 2-Column Project Cards */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout="position"
              key={project.index}
              initial={{ opacity: 0, y: 16, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
              whileHover={{ y: -5, scale: 1.008 }}
              whileTap={{ scale: 0.975 }}
              transition={{
                layout: IOS_SPRING,
                default: {
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.22),
                  ease: KROSZ_EASE,
                },
              }}
              className="rounded-xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 overflow-hidden flex flex-col justify-between group hover:border-foreground/25 hover:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.7)] transition-[border-color,box-shadow] duration-300 will-change-transform"
            >
              <div>
                {project.image && (
                  <div
                    onClick={() => openProjectModal(project)}
                    className="cursor-pointer overflow-hidden bg-black aspect-[16/9]"
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                )}

              <div className="p-5 pb-4 space-y-3">
                {/* Title + Globe Icon */}
                <div className="flex items-center justify-between gap-3">
                  <h3
                    onClick={() => openProjectModal(project)}
                    className="cursor-pointer text-[17px] font-bold text-foreground leading-snug tracking-tight hover:opacity-80 transition-opacity"
                  >
                    {project.name}
                  </h3>

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open ${project.name} live site`}
                      aria-label={`Open ${project.name} live site`}
                      onClick={playClick}
                      className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    >
                      <Globe size={18} strokeWidth={1.6} />
                    </a>
                  ) : (
                    <span
                      title="Internal / Private System"
                      className="text-muted-foreground/50 shrink-0"
                    >
                      <Globe size={18} strokeWidth={1.6} />
                    </span>
                  )}
                </div>

                {/* 2-Line Muted Description */}
                <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
                  {t(project.description)}
                </p>

                {/* STACK Micro-Label + Borderless Colored Tech Icons Row */}
                <div className="pt-1 space-y-2">
                  <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    STACK
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        title={tech}
                        className="inline-flex items-center justify-center transition-transform hover:scale-110"
                      >
                        {techIconMap[tech] ?? (
                          <Layers className="size-4 text-muted-foreground" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer: Left Green Status Pill + Right View Details → */}
            <div className="px-5 pb-4 pt-1 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span>
                  {project.live ? 'All Systems Operational' : project.status || 'All Systems Operational'}
                </span>
              </span>

              <button
                type="button"
                onClick={() => openProjectModal(project)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {isFil ? 'Tingnan →' : 'View Details →'}
              </button>
            </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        projectsList={projects}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </section>
  )
}
