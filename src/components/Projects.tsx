import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { projects, type Project } from '../data/projects'
import { useUi } from '../i18n/useUi'
import ProjectModal from './ProjectModal'
import { playClick } from '../utils/sound'
import { KROSZ_EASE } from './MotionReveal'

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            {isFil ? 'Mga Proyekto' : 'Selected Projects'}
          </h2>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            ({filteredProjects.length})
          </span>
        </div>

        {/* Sliding Solid Pill Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-muted/50 p-1">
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

      {/* kroszborg.co Bordered Monochrome Project Cards */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {filteredProjects.map((project) => (
          <motion.article
            layout
            key={project.index}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: KROSZ_EASE }}
            className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between group hover:border-foreground/40 transition-colors"
          >
            <div>
              {project.image && (
                <div
                  onClick={() => openProjectModal(project)}
                  className="cursor-pointer overflow-hidden border-b border-border bg-muted aspect-[16/10]"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-foreground leading-snug">
                    {project.name}
                  </h3>
                  <span className="rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground shrink-0">
                    {project.live ? 'Live' : project.repo ? 'Code' : 'Internal'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {t(project.description)}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-border flex items-center justify-between gap-3 text-xs font-medium">
              <div className="flex items-center gap-3">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  >
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    <span>Operational ↗</span>
                  </a>
                ) : project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Source ↗
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-[11px] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-foreground/50" />
                    <span>Internal</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => openProjectModal(project)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {isFil ? 'Detalye →' : 'View Details →'}
              </button>
            </div>
          </motion.article>
        ))}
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
