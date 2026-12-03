import { useState, useMemo } from 'react'
import { projects, type Project } from '../data/projects'
import { useUi } from '../i18n/useUi'
import ProjectModal from './ProjectModal'
import { playClick } from '../utils/sound'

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
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-border pb-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {isFil ? 'Mga Proyekto' : 'Selected Projects'}
        </h2>

        <div className="flex flex-wrap items-center gap-4 text-xs">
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
                  className={`pb-0.5 transition-colors ${
                    isActive
                      ? 'text-foreground font-semibold border-b border-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              )
            }
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <article key={project.index} className="flex flex-col justify-between space-y-4 group">
            <div className="space-y-3.5">
              {project.image && (
                <div
                  onClick={() => openProjectModal(project)}
                  className="cursor-pointer overflow-hidden rounded-lg border border-border bg-muted aspect-[16/10]"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {project.name}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {project.live ? 'Live' : project.repo ? 'Open source' : 'Internal'}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {t(project.description)}
                </p>

                <p className="font-mono text-[11px] text-muted-foreground pt-1">
                  {project.technologies.slice(0, 4).join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1 text-xs font-medium">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:opacity-75"
                >
                  Live site ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Source ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => openProjectModal(project)}
                className="text-muted-foreground hover:text-foreground ml-auto"
              >
                {isFil ? 'Detalye →' : 'Case study →'}
              </button>
            </div>
          </article>
        ))}
      </div>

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
