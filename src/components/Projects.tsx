import { useState, useMemo, useRef } from 'react'
import { ExternalLink, Github, Eye } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { useUi } from '../i18n/useUi'
import ProjectModal from './ProjectModal'
import { playClick, playHover } from '../utils/sound'
import { animatePanelReveal } from '../utils/animeEffects'

type CategoryFilter = 'All' | 'Systems & Billing' | 'SaaS & Web' | 'GovTech & Civic'

export default function Projects() {
  const { t, language } = useUi()
  const isFil = language === 'fil'
  const [filter, setFilter] = useState<CategoryFilter>('All')
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const detailStageRef = useRef<HTMLDivElement>(null)

  const handleSelectProjectIndex = (idx: number) => {
    if (idx === activeIndex) return
    setActiveIndex(idx)
    requestAnimationFrame(() => {
      animatePanelReveal(detailStageRef.current)
    })
  }

  const getCategoryLabel = (cat: CategoryFilter) => {
    if (!isFil) return cat
    switch (cat) {
      case 'All':
        return 'Lahat (10)'
      case 'Systems & Billing':
        return 'Sistema at Billing'
      case 'SaaS & Web':
        return 'SaaS at EdTech'
      case 'GovTech & Civic':
        return 'GovTech at Publiko'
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

  const spotlight =
    filteredProjects[Math.min(activeIndex, Math.max(0, filteredProjects.length - 1))] || projects[0]

  return (
    <section id="projects" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 02 Projects */}
      <div className="ponytail-sh">
        <span className="no holo">02</span>
        <div>{isFil ? 'Proyekto' : 'Projects'}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          10 Full Case Studies
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-7">
        <div>
          <h2 className="ponytail-h2 text-foreground">
            {isFil ? (
              <>
                Sampung buong sistema.
                <br />
                <em>Ginawa para sa totoong gumagamit.</em>
              </>
            ) : (
              <>
                Ten shipped systems.
                <br />
                <em>Built for real users.</em>
              </>
            )}
          </h2>
          <p className="mt-3 text-base text-[color:var(--soft)] max-w-[58ch]">
            {isFil
              ? 'Pumili ng sistema sa kaliwa upang suriin ang arkitektura, database schema, at live deployment.'
              : 'Pick a system below to inspect its architecture, operational scope, and live deployment.'}
          </p>

          {/* ponytail.dev Text-Underline Switcher Tabs (.ponytail-switch) */}
          <div className="ponytail-switch mt-6" role="tablist" aria-label="Project categories">
            {(['All', 'Systems & Billing', 'SaaS & Web', 'GovTech & Civic'] as CategoryFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick()
                    setFilter(cat)
                    setActiveIndex(0)
                  }}
                >
                  {getCategoryLabel(cat)}
                </button>
              )
            )}
          </div>
        </div>

        {/* ponytail.dev Section 05 Split-Pane Reviewer Box (.ponytail-rv) */}
        <div className="ponytail-rv overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Left 5 Columns: Numbered System Index List */}
          <div className="lg:col-span-5 divide-y divide-border">
            {filteredProjects.map((project, idx) => {
              const isSelected = project.index === spotlight.index
              return (
                <button
                  key={project.index}
                  type="button"
                  onMouseEnter={() => {
                    playHover()
                    handleSelectProjectIndex(idx)
                  }}
                  onClick={() => {
                    playClick()
                    handleSelectProjectIndex(idx)
                  }}
                  className={`w-full text-left px-4 sm:px-5 py-3.5 grid grid-cols-[28px_1fr_auto] gap-3 items-baseline transition-colors ${
                    isSelected
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? 'holo font-extrabold' : 'text-[color:var(--faint)]'
                    }`}
                  >
                    {project.index}
                  </span>

                  <div className="min-w-0">
                    <p className="font-mono text-sm font-bold truncate text-foreground">
                      {project.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {project.category}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      project.live
                        ? 'holo font-extrabold'
                        : 'text-[color:var(--faint)]'
                    }`}
                  >
                    {project.live ? 'LIVE' : project.repo ? 'CODE' : 'INTERNAL'}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right 7 Columns: ponytail.dev Review Output Pane */}
          <div
            ref={detailStageRef}
            className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Command Prompt Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs border-b border-border pb-3">
                <div>
                  <span className="text-[color:var(--faint)]">&rsaquo; </span>
                  <span className="font-bold text-foreground">inspect --system {spotlight.index}</span>
                </div>
                <span className="holo font-bold">
                  {spotlight.badge || spotlight.status || 'Operational'}
                </span>
              </div>

              {spotlight.image && (
                <div
                  onClick={() => openProjectModal(spotlight)}
                  className="group relative rounded-xl overflow-hidden border border-border bg-black cursor-pointer aspect-[16/9]"
                >
                  <img
                    src={spotlight.image}
                    alt={`${spotlight.name} screenshot`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 text-white">
                    <span className="font-mono text-xs">{spotlight.name}</span>
                    <span className="font-mono text-xs underline">
                      {isFil ? 'Buksan ang buong case study →' : 'Open full case study →'}
                    </span>
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-mono text-xl font-extrabold text-foreground tracking-tight">
                  {spotlight.name}
                </h3>
                {spotlight.fullName && (
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">
                    {spotlight.fullName}
                  </p>
                )}
              </div>

              <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                {t(spotlight.description)}
              </p>

              {/* ponytail.dev dl / dt / dd Structured Specification List */}
              {spotlight.focus && spotlight.focus.length > 0 && (
                <dl className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-4 gap-y-2 pt-3 border-t border-border text-xs">
                  <dt className="font-mono uppercase tracking-wider text-[color:var(--faint)]">
                    {isFil ? 'Arkitektura' : 'Architecture'}
                  </dt>
                  <dd className="text-[color:var(--soft)] space-y-1">
                    {spotlight.focus.slice(0, 4).map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[color:var(--faint)]">·</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </dd>

                  <dt className="font-mono uppercase tracking-wider text-[color:var(--faint)] pt-1">
                    Stack
                  </dt>
                  <dd className="font-mono text-foreground pt-1">
                    {spotlight.technologies.join(' · ')}
                  </dd>
                </dl>
              )}
            </div>

            {/* Footer Action Links */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-4">
                {spotlight.live && (
                  <a
                    href={spotlight.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="holo font-extrabold inline-flex items-center gap-1.5 hover:opacity-85"
                  >
                    <span>{isFil ? 'Buksan ang live site' : 'Open live site'}</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                {spotlight.repo && (
                  <a
                    href={spotlight.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
                  >
                    <Github size={12} />
                    <span>{isFil ? 'Tingnan ang source' : 'View source'}</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => openProjectModal(spotlight)}
                className="inline-flex items-center gap-1.5 text-foreground font-bold hover:underline"
              >
                <Eye size={13} />
                <span>{isFil ? 'Tingnan ang Case Study →' : 'View case study →'}</span>
              </button>
            </div>
          </div>
        </div>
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
