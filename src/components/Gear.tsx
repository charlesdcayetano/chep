import { useState, useMemo, useRef, useEffect } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Laptop,
  Search,
  Monitor,
  Headphones,
  Armchair,
  Smartphone,
  LayoutGrid,
  List,
  Cpu,
  Terminal,
  Puzzle,
  X,
} from 'lucide-react'
import { Icon } from '@iconify/react'
import { gearList, devToolsList, gearCategories, type GearItem } from '../data/gear'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick, playHover, playPop } from '../utils/sound'
import { animateStaggerList } from '../utils/animeEffects'

interface GearProps {
  onBackToHome: (targetSection?: string) => void
}

const VSCODE_EXTENSIONS = [
  { name: 'PHP Intelephense', desc: 'Fast PHP code intelligence & indexing' },
  { name: 'Tailwind CSS IntelliSense', desc: 'Utility class autocomplete & linting' },
  { name: 'Prettier - Code Formatter', desc: 'Deterministic code formatting' },
  { name: 'ESLint & TypeScript Next', desc: 'Static analysis & strict type checking' },
  { name: 'GitLens', desc: 'Inline Git blame & commit history' },
  { name: 'Material Icon Theme', desc: 'File & folder architecture icons' },
  { name: 'One Dark Pro Darker', desc: 'High-contrast dark syntax theme' },
  { name: 'Laravel Extra Intellisense', desc: 'Route, view & config autocompletion' },
]

export default function Gear({ onBackToHome }: GearProps) {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const gearListContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = gearListContainerRef.current
    if (!el) return
    const cards = el.querySelectorAll('[data-gear-card]')
    if (cards.length > 0) {
      animateStaggerList(cards)
    }
  }, [selectedCategory, viewMode])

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
    const counts: Record<string, number> = { All: gearList.length }
    for (const item of gearList) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    return gearList.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const query = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.specs.toLowerCase().includes(query) ||
        item.description[language].toLowerCase().includes(query) ||
        item.color.toLowerCase().includes(query) ||
        (item.badge && item.badge.toLowerCase().includes(query))

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery, language])

  const groupedCategories = useMemo(() => {
    if (selectedCategory !== 'All') {
      return filteredItems.length > 0
        ? [{ category: selectedCategory, items: filteredItems }]
        : []
    }

    const categories: Array<{ category: string; items: GearItem[] }> = []
    const categoryOrder = [
      'Desk Setup',
      'Audio & Acoustics',
      'Workspace & Ergonomics',
      'Everyday Carry',
    ]

    for (const cat of categoryOrder) {
      const items = filteredItems.filter((i) => i.category === cat)
      if (items.length > 0) {
        categories.push({ category: cat, items })
      }
    }

    return categories
  }, [selectedCategory, filteredItems])

  const categoryMeta: Record<
    string,
    { icon: React.ReactNode; labelFil: string; subtitleEn: string; subtitleFil: string }
  > = {
    'Desk Setup': {
      icon: <Monitor size={15} />,
      labelFil: 'Desk Setup',
      subtitleEn: 'Core computing, high-refresh display, 4K optics, mechanical keyboards & precision mice',
      subtitleFil: 'Pangunahing laptop, 180Hz monitor, 4K webcam, mechanical keyboards, at wireless mice',
    },
    'Audio & Acoustics': {
      icon: <Headphones size={15} />,
      labelFil: 'Audio & Acoustics',
      subtitleEn: 'Condenser studio mic, portable speakers, ANC headphones & wireless/wired monitors',
      subtitleFil: 'Studio USB condenser mic, portable speakers, ANC headset, at wireless/wired earbuds',
    },
    'Workspace & Ergonomics': {
      icon: <Armchair size={15} />,
      labelFil: 'Workspace & Ergonomics',
      subtitleEn: '120cm desk architecture, airflow mesh seating, posture support & desk organization',
      subtitleFil: '120cm workstation table, ergonomic mesh chair, footrest, at desk organizers',
    },
    'Everyday Carry': {
      icon: <Smartphone size={15} />,
      labelFil: 'Everyday Carry',
      subtitleEn: 'Daily mobile test device, 2FA security keys & on-call field companion',
      subtitleFil: 'Araw-araw na smartphone para sa mobile testing, 2FA security, at komunikasyon',
    },
  }

  return (
    <div className="space-y-14">
      {/* ui.shadcn.com Header: Pill Back Button + Centered/Clean Heading */}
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
            {gearList.length} Devices · {devToolsList.length} Software Tools
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {isFil ? 'Gears Used & Workstation Arsenal' : 'Gears Used & Workstation Arsenal'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
            {isFil
              ? 'Ang kumpletong hardware rig, peripherals, audio gear, at software tools na araw-araw kong ginagamit sa pag-code at pagpapatakbo ng production systems.'
              : 'Productivity tools, workstation hardware, peripherals, and software stack I use every day to get my work done.'}
          </p>
        </div>

        {/* 4-Card ui.shadcn.com Rig Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Main Rig</span>
              <Cpu size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">ASUS TUF Gaming A15</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              Ryzen 7 · RTX 40 · DDR5
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Display &amp; Optics</span>
              <Monitor size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">Xiaomi G24i + EMEET 4K</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              23.8&quot; 180Hz IPS · Sony 4K
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Input &amp; Voice</span>
              <Headphones size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">SK610 · X11 · Maono DM30</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              60% Tri-Mode · 63g · 24-bit
            </p>
          </div>

          <div className="shadcn-card p-5">
            <div className="flex items-center justify-between text-muted-foreground mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider">Environment</span>
              <Terminal size={15} />
            </div>
            <p className="text-sm font-bold text-foreground">Laravel 11 · React · TS</p>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              VS Code · MySQL · Tailscale
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar in ui.shadcn.com Rounded-3xl Card */}
      <div className="shadcn-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px]">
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
                  ? 'Maghanap ng device, brand, o specs...'
                  : 'Filter devices, peripherals, or specs...'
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

          <div
            role="group"
            aria-label="View layout"
            className="inline-flex h-10 items-center rounded-full bg-muted p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => {
                playPop()
                setViewMode('grid')
              }}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === 'grid'
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid size={14} />
            </button>
            <button
              type="button"
              onClick={() => {
                playPop()
                setViewMode('list')
              }}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === 'list'
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List size={14} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {gearCategories.map((cat) => {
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
                <span>{cat === 'All' ? (isFil ? 'All Devices' : 'All Devices') : cat}</span>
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

      {/* Empty State */}
      {groupedCategories.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 py-14 px-4 text-center space-y-3">
          <div className="mx-auto inline-flex size-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500">
            <Laptop size={18} />
          </div>
          <p className="text-sm font-semibold text-foreground">
            {isFil ? 'Walang nahanap na gamit' : 'No matching devices found'}
          </p>
          <button
            type="button"
            onClick={() => {
              playPop()
              setSelectedCategory('All')
              setSearchQuery('')
            }}
            className="inline-flex h-8 items-center px-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-foreground"
          >
            {isFil ? 'I-reset ang filter' : 'Reset filters'}
          </button>
        </div>
      )}

      {/* Categorized Hardware Cards */}
      <div ref={gearListContainerRef} className="space-y-12">
        {groupedCategories.map(({ category, items }) => {
          const meta = categoryMeta[category]
          return (
            <section key={category} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-foreground flex items-center gap-2">
                  <span className="text-muted-foreground">{meta?.icon}</span>
                  <span>{category}</span>
                </h2>
                <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-mono text-muted-foreground tabular-nums">
                  {items.length} items
                </span>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {items.map((gear) => (
                    <a
                      key={gear.id}
                      data-gear-card
                      href={gear.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="group shadcn-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-foreground/40 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white p-2 overflow-hidden shadow-2xs">
                          <img
                            src={gear.image}
                            alt={gear.name}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-sm sm:text-base font-bold text-foreground leading-snug group-hover:underline">
                              {gear.name}
                            </h3>
                            <ArrowUpRight
                              size={15}
                              className="shrink-0 text-zinc-400 group-hover:text-foreground transition-colors"
                            />
                          </div>
                          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            {gear.specs}
                          </p>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 pt-0.5">
                            {gear.description[language]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-200/60 dark:border-zinc-800/80 text-[11px] font-mono text-zinc-500">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="size-2 rounded-full ring-1 ring-zinc-300"
                            style={{ backgroundColor: gear.colorHex || '#18181b' }}
                          />
                          <span>{gear.color}</span>
                        </span>
                        {gear.badge && (
                          <span className="skill-inner-shadow rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[10px] text-foreground">
                            {gear.badge}
                          </span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {items.map((gear) => (
                    <a
                      key={gear.id}
                      href={gear.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="group flex items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 px-4 py-3.5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all"
                    >
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 p-1.5 overflow-hidden">
                        <img
                          src={gear.image}
                          alt={gear.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-foreground truncate">
                            {gear.name}
                          </h3>
                          {gear.badge && (
                            <span className="skill-inner-shadow rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 text-[10px] font-mono text-zinc-600 dark:text-zinc-300">
                              {gear.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                          {gear.specs}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-zinc-400 group-hover:text-foreground"
                      />
                    </a>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>

      {/* Software & Mesh Networking Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-foreground flex items-center gap-2">
            <Terminal size={18} className="text-muted-foreground" />
            <span>{isFil ? 'Daily Software & Mesh Networking' : 'Software & Mesh Networking'}</span>
          </h2>
          <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-xs text-muted-foreground tabular-nums">
            {devToolsList.length} tools
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {devToolsList.map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-5 flex items-start gap-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs">
                <Icon
                  icon={tool.icon}
                  className="size-6 transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm sm:text-base font-bold text-foreground group-hover:underline">
                    {tool.name}
                  </h3>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-400 group-hover:text-foreground transition-colors shrink-0"
                  />
                </div>
                <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">{tool.role}</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-0.5">
                  {tool.description[language]}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* VS Code Extensions Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-display text-foreground flex items-center gap-2">
            <Puzzle size={18} className="text-muted-foreground" />
            <span>VS Code Extensions</span>
          </h2>
          <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-xs text-muted-foreground tabular-nums">
            {VSCODE_EXTENSIONS.length} extensions
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/40 p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {VSCODE_EXTENSIONS.map((ext) => (
            <div
              key={ext.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground truncate">{ext.name}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{ext.desc}</p>
              </div>
              <span className="skill-inner-shadow shrink-0 rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                Active
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
