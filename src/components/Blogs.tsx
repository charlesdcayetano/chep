import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Clock, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick } from '../utils/sound'
import { IOS_SPRING, StaggerItem } from './MotionReveal'

export default function Blogs() {
  const { language } = useLanguage()
  const isFil = language === 'fil'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = originalOverflow
      window.__lenis?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section id="blogs" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {isFil ? 'Mga Blog at Case Study' : 'Blogs & Case Studies'}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {isFil ? 'Paano Ginawa' : 'Build Notes'}
        </span>
      </div>

      <StaggerItem index={0}>
        <article
          onClick={() => {
            playClick()
            setOpen(true)
          }}
          className="group cursor-pointer rounded-2xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 overflow-hidden hover:border-foreground/30 hover:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.7)] transition-all duration-300"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-0">
            <div className="overflow-hidden bg-black aspect-[16/10] sm:aspect-auto">
              <img
                src="/images/projects/cantasy-hero.png"
                alt="Cantasy Cakes, Breads & Pastries Storefront"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-foreground font-semibold">
                    <BookOpen className="size-3" />
                    Business Case Study
                  </span>
                  <span>Dec 2026</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" />
                    {isFil ? '4 min na basa' : '4 min read'}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug group-hover:opacity-85 transition-opacity">
                  {isFil
                    ? 'Paano Ginawa ang Cantasy: Online Storefront & Custom Cake Studio gamit ang Next.js'
                    : 'Building Cantasy: From Family Bakeshop to a Live Next.js Ordering Storefront'}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {isFil
                    ? 'Buong breakdown ng mga pages, 30-item searchable bakery menu, interactive Custom Dedication Cake Studio, daily bake waves, at Messenger checkout flow ng cantasy.vercel.app.'
                    : 'A full walkthrough of every view, the 30-item searchable bakery & merienda catalog, live Custom Dedication Cake Studio, timed bake waves, and Messenger order handoff behind cantasy.vercel.app.'}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border/70 text-xs">
                <span className="font-mono text-muted-foreground">
                  Next.js · React · TypeScript · Tailwind · Vercel
                </span>
                <span className="font-semibold text-foreground">
                  {isFil ? 'Basahin →' : 'Read article →'}
                </span>
              </div>
            </div>
          </div>
        </article>
      </StaggerItem>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="blog-cantasy-title"
                className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 md:p-8"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setOpen(false)}
                  aria-hidden="true"
                  className="fixed inset-0 bg-black/75 backdrop-blur-md"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={IOS_SPRING}
                  className="relative z-10 w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-3xl border border-border bg-white/95 dark:bg-[#020817]/95 backdrop-blur-2xl backdrop-saturate-150 dark:border-[#1e293b] shadow-2xl overflow-hidden will-change-transform"
                >
                  {/* Modal Header */}
                  <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 bg-white/60 dark:bg-[#060d1f]/75 backdrop-blur-xl shrink-0">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-muted-foreground">
                        Engineering Blog · Dec 2026
                      </p>
                      <h2
                        id="blog-cantasy-title"
                        className="text-sm sm:text-base font-bold text-foreground truncate"
                      >
                        Cantasy Cakes, Breads &amp; Pastries
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href="https://cantasy.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={playClick}
                        className="inline-flex items-center gap-1 rounded-xl border border-border bg-foreground text-background px-3 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
                      >
                        <span>{isFil ? 'Buksan ang Site' : 'Visit Live'}</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close article"
                        className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-background/70 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Article Body */}
                  <div data-lenis-prevent className="overflow-y-auto p-5 sm:p-8 space-y-8">
                    <header className="space-y-3">
                      <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground leading-tight">
                        {isFil
                          ? 'Paano Ginawa ang Cantasy: Online Storefront & Custom Dedication Cake Studio'
                          : 'Building Cantasy: From Local Family Bakeshop to a Live Next.js Ordering Storefront'}
                      </h1>
                      <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                        {isFil
                          ? 'Ang Cantasy Cakes, Breads & Pastries ay isang family-run bakeshop at merienda shop sa Sitio Calabasana, Timpas, Panitan, Capiz. Ginawa ko ang web app na ito gamit ang Next.js (App Router), React, TypeScript, at Tailwind CSS — naka-host sa Vercel — para madaling makapag-browse ng menu, makapag-customize ng dedication cakes, at makapag-order direkta sa Messenger.'
                          : 'Cantasy Cakes, Breads & Pastries is a family-run bakeshop and merienda shop in Sitio Calabasana, Timpas, Panitan, Capiz. Built with Next.js (App Router), React, TypeScript, and Tailwind CSS on Vercel, the storefront makes it effortless for local customers to browse daily bakes, design custom dedication cakes, and send structured orders directly via Messenger.'}
                      </p>
                    </header>

                    {/* Section 1: Hero & Landing View */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">
                        1. Hero View &amp; Brand Experience
                      </h3>
                      <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                        {isFil
                          ? 'Sa unang pagbukas pa lang ng page, makikita agad ang daily operating hours (8:00 AM – 5:00 PM), starting prices (Cakes mula ₱650, Rolls mula ₱310, Kakanin mula ₱150, Streetfoods mula ₱45), quick category picker, at ang daily 5:00 PM cutoff highlight.'
                          : 'Above the fold, visitors immediately see daily hours (8:00 AM – 5:00 PM), transparent starting prices (Cakes from ₱650, Rolls from ₱310, Kakanin from ₱150, Streetfoods from ₱45), a quick category picker, and the daily cutoff highlight.'}
                      </p>
                      <figure className="overflow-hidden rounded-2xl border border-border bg-black">
                        <img
                          src="/images/projects/cantasy-hero.png"
                          alt="Cantasy Hero View"
                          className="w-full h-auto object-cover"
                        />
                      </figure>
                    </section>

                    {/* Section 2: 30-Item Menu */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">
                        2. 30-Item Searchable Bakery &amp; Merienda Menu (#menu)
                      </h3>
                      <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                        {isFil
                          ? 'May 30 produkto na naka-grupo sa 8 categories (What’s New, Specialty Cakes, Dedication Cakes, Roll Cakes, Cupcakes, Breads & Pastries, Kakanin, at Streetfoods). Bawat item ay may size/pack variant toggles, allergen badges, lead-time tags (Same-Day / 24h / 48h), at instant Add-to-Cart button.'
                          : 'The catalog organizes 30 products across 8 categories (What’s New, Specialty Cakes, Dedication Cakes, Roll Cakes, Cupcakes, Breads & Pastries, Kakanin, and Streetfoods), complete with size/pack toggles, allergen badges, lead-time tags (Same-Day / 24h / 48h), and instant Add-to-Cart.'}
                      </p>
                      <figure className="overflow-hidden rounded-2xl border border-border bg-black">
                        <img
                          src="/images/projects/cantasy-menu.png"
                          alt="Cantasy Daily Bakery & Merienda Menu"
                          className="w-full h-auto object-cover"
                        />
                      </figure>
                    </section>

                    {/* Section 3: Custom Dedication Cake Studio */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">
                        3. Interactive Custom Dedication Cake Studio (#dedication-lab)
                      </h3>
                      <p className="text-sm text-[color:var(--soft)] leading-relaxed">
                        {isFil
                          ? 'Isa sa pinaka-unique na feature ng Cantasy ay ang Live Cake Plaque Preview. Pwedeng pumili ng sponge at filling (Ube Cheese, Choco Moist, Red Velvet), laki ng cake (Round 8" o Rect 10×14"), custom greeting hanggang 48 characters, at ribbon/piping accent color — habang real-time na nag-uupdate ang preview at presyo.'
                          : 'One of Cantasy’s standout features is the Live Cake Plaque Preview. Customers pick their sponge and filling (Ube Cheese, Choco Moist, Red Velvet), cake size (Round 8" or Rect 10×14"), custom plaque greeting (up to 48 characters), and ribbon/piping accent color with real-time visual preview and live pricing.'}
                      </p>
                      <figure className="overflow-hidden rounded-2xl border border-border bg-black">
                        <img
                          src="/images/projects/cantasy-studio.png"
                          alt="Cantasy Custom Dedication Cake Studio"
                          className="w-full h-auto object-cover"
                        />
                      </figure>
                    </section>

                    {/* Section 4: Bake Waves, Bundles & Messenger Checkout */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">
                        4. Daily Bake Waves, Bundles &amp; Messenger Checkout
                      </h3>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-[color:var(--soft)] leading-relaxed">
                        <li>
                          <strong className="text-foreground">4 Timed Bake Waves:</strong> 8:00 AM
                          Breads &amp; Rolls, 10:30 AM Cakes &amp; Cupcakes, 1:30 PM Kakanin Trays,
                          at 4:00 PM Hot Streetfoods.
                        </li>
                        <li>
                          <strong className="text-foreground">Curated Bundles:</strong> Merienda Box
                          (₱380), Celebration Set (₱1,590), at Family Kakanin Bilao (₱890).
                        </li>
                        <li>
                          <strong className="text-foreground">Zero-Friction Ordering:</strong>{' '}
                          {isFil ? (
                            <>
                              Awtomatikong gumagawa ng order code (<code>CA-YYYY-XXXX</code>) para
                              sa same-day pickup, ₱120 local delivery, GCash/Maya/Bank Transfer/Cash
                              on Pickup, at direktang Facebook Messenger handoff.
                            </>
                          ) : (
                            <>
                              Generates structured order codes (<code>CA-YYYY-XXXX</code>) for
                              same-day pickup, ₱120 flat-rate local delivery, GCash/Maya/Bank
                              Transfer/Cash on Pickup, and direct Facebook Messenger handoff.
                            </>
                          )}
                        </li>
                      </ul>
                    </section>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
