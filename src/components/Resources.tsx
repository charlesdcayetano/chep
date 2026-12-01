import { useState, useMemo, useRef, useEffect } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  Globe,
  GitBranch,
  Terminal,
  Cloud,
  Palette,
  BookOpen,
  Layers,
  Sparkles,
  GraduationCap,
  X,
} from 'lucide-react'
import { Icon } from '@iconify/react'
import {
  resourcesList,
  resourceCategories,
  builtSystemsInventory,
  skillMatrixSummary,
  trainingAndOrgHighlights,
  type ResourceCategory,
  type ResourceItem,
} from '../data/resources'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick, playHover, playPop } from '../utils/sound'
import { animateStaggerList } from '../utils/animeEffects'

interface ResourcesProps {
  onBackToHome: (targetSection?: string) => void
}

export default function Resources({ onBackToHome }: ResourcesProps) {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const [selectedCategory, setSelectedCategory] = useState<'All' | ResourceCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const resourcesGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = resourcesGridRef.current
    if (!el) return
    const cards = el.querySelectorAll('[data-resource-card]')
    if (cards.length > 0) {
      animateStaggerList(cards)
    }
  }, [selectedCategory])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: resourcesList.length }
    for (const item of resourcesList) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return resourcesList.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.handleOrDomain.toLowerCase().includes(q) ||
        item.description[language].toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [selectedCategory, searchQuery, language])

  const groupedCategories = useMemo(() => {
    if (selectedCategory !== 'All') {
      return filteredItems.length > 0
        ? [{ category: selectedCategory, items: filteredItems }]
        : []
    }

    const order: ResourceCategory[] = [
      'Profiles & Domains',
      'GitHub Repos',
      'Dev Stack & Tools',
      'Cloud & Hosting',
      'Design & UI',
      'Learning & Docs',
    ]

    const groups: Array<{ category: ResourceCategory; items: ResourceItem[] }> = []
    for (const cat of order) {
      const items = filteredItems.filter((i) => i.category === cat)
      if (items.length > 0) {
        groups.push({ category: cat, items })
      }
    }
    return groups
  }, [selectedCategory, filteredItems])

  const categoryMeta: Record<
    ResourceCategory,
    {
      icon: React.ReactNode
      labelFil: string
      subtitleEn: string
      subtitleFil: string
    }
  > = {
    'Profiles & Domains': {
      icon: <Globe size={15} />,
      labelFil: 'Profiles & Domains',
      subtitleEn: 'Official developer profiles, custom domains, and social handles',
      subtitleFil: 'Mga opisyal na developer profiles, custom domains, at social links',
    },
    'GitHub Repos': {
      icon: <GitBranch size={15} />,
      labelFil: 'GitHub Repos',
      subtitleEn: 'Public source repositories and open full-stack implementations',
      subtitleFil: 'Mga public GitHub repositories at source code ng mga proyekto',
    },
    'Dev Stack & Tools': {
      icon: <Terminal size={15} />,
      labelFil: 'Dev Stack & Tools',
      subtitleEn: 'Core frameworks, code editor setup, local servers, and mesh networking',
      subtitleFil: 'Pangunahing frameworks, VS Code setup, local servers, at mesh VPN',
    },
    'Cloud & Hosting': {
      icon: <Cloud size={15} />,
      labelFil: 'Cloud & Hosting',
      subtitleEn: 'Deployment platforms, DNS providers, and managed relational databases',
      subtitleFil: 'Mga cloud deployment platforms, domain registrar, at databases',
    },
    'Design & UI': {
      icon: <Palette size={15} />,
      labelFil: 'Design & UI',
      subtitleEn: 'UI/UX wireframing, graphic assets, and browser-based PSD editing',
      subtitleFil: 'Mga gamit sa UI/UX prototyping, graphic design, at asset optimization',
    },
    'Learning & Docs': {
      icon: <BookOpen size={15} />,
      labelFil: 'Learning & Docs',
      subtitleEn: 'Online compilers, cloud sandboxes, and official framework references',
      subtitleFil: 'Mga online compilers, cloud sandboxes, at opisyal na dokumentasyon',
    },
  }

  return (
    <div className="space-y-14">
      {/* ui.shadcn.com Header: Pill Back Button + Clean Heading */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClick()
              onBackToHome('top')
            }}
            onMouseEnter={playHover}
            className="group inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            <span>{isFil ? 'Bumalik sa Portfolio' : 'Back to Portfolio'}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3.5 py-1 font-mono text-xs font-medium text-foreground">
            <span className="size-1.5 rounded-full bg-foreground" />
            {resourcesList.length} Links · {builtSystemsInventory.length} Systems
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {isFil ? 'Developer Resources & Systems Directory' : 'Developer Resources & Systems Directory'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
            {isFil
              ? 'Kumpletong directory ng aking online profiles, GitHub repositories, development stack, cloud services, design tools, at lahat ng sistemang binuo ko.'
              : 'My curated developer directory — profiles, public repositories, local & cloud environments, design tools, documentation bookmarks, and software systems index.'}
          </p>
        </div>

        {/* 4-Card ui.shadcn.com Ecosystem Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Core Stack</span>
              <Terminal size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">Laravel 11/12 · React · Vue 3</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              PHP 8 · Inertia · Tailwind · Vite
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Cloud &amp; Deploy</span>
              <Cloud size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">Vercel · Supabase · Render</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              Namecheap · GitHub Pages
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Local &amp; Design</span>
              <Palette size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">VS Code · Laragon · Figma</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              XAMPP · Canva · Photopea
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Systems Index</span>
              <Layers size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">
              {builtSystemsInventory.length} Software Projects
            </p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              Live: linkcoop.site · Dahonari
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar in ui.shadcn.com Rounded-3xl Card */}
      <div className="shadcn-card p-5 space-y-4">
        <div className="relative w-full">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isFil
                ? 'Maghanap ng resource, repository, tool, o domain...'
                : 'Search profiles, GitHub repos, dev tools, cloud hosts, or docs...'
            }
            className="h-10 w-full pl-10 pr-10 rounded-full bg-muted text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="pointer-events-none hidden sm:inline-flex items-center justify-center absolute right-3.5 top-1/2 -translate-y-1/2 h-5 min-w-[20px] rounded-full bg-background px-1.5 text-[10px] font-mono text-muted-foreground">
              /
            </kbd>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {resourceCategories.map((cat) => {
            const isSelected = selectedCategory === cat
            const count = categoryCounts[cat] ?? 0
            return (
              <button
                key={cat}
                type="button"
                onMouseEnter={playHover}
                onClick={() => {
                  playPop()
                  setSelectedCategory(cat)
                }}
                className={`inline-flex h-9 items-center gap-2 px-4 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {cat !== 'All' && categoryMeta[cat]?.icon}
                <span>
                  {cat === 'All' ? (isFil ? 'All Resources' : 'All Resources') : cat}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold ${
                    isSelected
                      ? 'bg-background/20 text-background'
                      : 'bg-background text-muted-foreground'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Categorized Resource Cards in Kroszborg Rounded-2xl Style */}
      {groupedCategories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 py-14 text-center">
          <p className="text-sm font-medium text-foreground">
            {isFil ? 'Walang nahanap na resource' : 'No matching resources found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setSearchQuery('')
            }}
            className="mt-3 inline-flex items-center px-3.5 py-1.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium"
          >
            {isFil ? 'I-reset ang Filter' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div ref={resourcesGridRef} className="space-y-12">
          {groupedCategories.map(({ category, items }) => {
            const meta = categoryMeta[category]
            return (
              <section key={category} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-foreground flex items-center gap-2">
                    <span className="text-muted-foreground">{meta.icon}</span>
                    <span>{isFil ? meta.labelFil : category}</span>
                  </h2>
                  <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-mono text-muted-foreground tabular-nums">
                    {items.length} links
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {items.map((item) => (
                    <a
                      key={item.id}
                      data-resource-card
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      className="group shadcn-card p-5 sm:p-6 flex items-start gap-4 hover:border-foreground/40 transition-colors"
                    >
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs">
                        <Icon
                          icon={item.icon}
                          className="size-6 text-foreground transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-sm sm:text-base font-bold text-foreground truncate group-hover:underline">
                            {item.name}
                          </h3>
                          <span className="skill-inner-shadow shrink-0 rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate flex items-center gap-1">
                          <span>{item.handleOrDomain}</span>
                          <ArrowUpRight size={11} className="opacity-60" />
                        </p>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-0.5 line-clamp-2">
                          {item.description[language]}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {/* Complete Software Projects & Systems Archive */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-foreground flex items-center gap-2">
            <Layers size={18} className="text-muted-foreground" />
            <span>
              {isFil
                ? 'Software Projects Inventory'
                : 'Complete Software Projects Index'}
            </span>
          </h2>
          <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-mono text-muted-foreground tabular-nums">
            {builtSystemsInventory.length} {isFil ? 'Systems' : 'Systems'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {builtSystemsInventory.map((sys) => {
            const targetUrl = sys.liveUrl || sys.repoUrl
            const inner = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-foreground truncate">
                      {sys.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {sys.roleOrType[language]}
                    </p>
                  </div>
                  {sys.liveUrl ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-mono font-semibold shrink-0">
                      LIVE
                      <ArrowUpRight size={10} />
                    </span>
                  ) : sys.repoUrl ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 px-2 py-0.5 text-[10px] font-mono shrink-0">
                      REPO
                      <ArrowUpRight size={10} />
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-md bg-white dark:bg-zinc-900 px-2 py-0.5 text-[10px] font-mono text-zinc-500 border border-zinc-200 dark:border-zinc-800 shrink-0">
                      SYS
                    </span>
                  )}
                </div>
                <p className="mt-3 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-800/80 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  {sys.stack}
                </p>
              </>
            )

            return targetUrl ? (
              <a
                key={sys.name}
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="group rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all"
              >
                {inner}
              </a>
            ) : (
              <div
                key={sys.name}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-4"
              >
                {inner}
              </div>
            )
          })}
        </div>
      </section>

      {/* Technical Skill Matrix & Institutional Experience */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-zinc-500" />
            <h3 className="text-sm font-bold tracking-tight font-display text-foreground">
              {isFil
                ? 'Mga Lenggwahe, Frameworks at Pinag-aaralan'
                : 'Languages, Frameworks & Active Learning'}
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                Programming Languages
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skillMatrixSummary.languages.map((lang) => (
                  <span
                    key={lang}
                    className="skill-inner-shadow rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-0.5 text-[11px] font-mono text-foreground"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                Frameworks, Libraries &amp; Backend
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[...skillMatrixSummary.frameworks, ...skillMatrixSummary.backendAndData].map(
                  (fw) => (
                    <span
                      key={fw}
                      className="skill-inner-shadow rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-0.5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {fw}
                    </span>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                {isFil ? 'Kasalukuyang Pinag-aaralan' : 'Currently Exploring & Deepening'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skillMatrixSummary.currentlyLearning.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap size={15} className="text-zinc-500" />
            <h3 className="text-sm font-bold tracking-tight font-display text-foreground">
              {isFil
                ? 'Edukasyon, OJT Residency at Karanasan'
                : 'Education, Residency & Field Experience'}
            </h3>
          </div>

          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
            {trainingAndOrgHighlights.map((entry) => (
              <div key={entry.org} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-foreground">{entry.org}</p>
                  <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                    {entry.period}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  {entry.detail[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
