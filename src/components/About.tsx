import {
  SiLaravel,
  SiPhp,
  SiReact,
  SiVuedotjs,
  SiTrpc,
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
import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/LanguageContext'
import { IOS_SPRING } from './MotionReveal'

export default function About() {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const techIcons = [
    { name: 'Laravel', icon: <SiLaravel aria-hidden="true" className="size-5 text-[#FF2D20]" /> },
    { name: 'PHP', icon: <SiPhp aria-hidden="true" className="size-5 text-[#777BB4]" /> },
    { name: 'React', icon: <SiReact aria-hidden="true" className="size-5 text-[#61DAFB]" /> },
    { name: 'Vue', icon: <SiVuedotjs aria-hidden="true" className="size-5 text-[#4FC08D]" /> },
    { name: 'T3 Stack', icon: <SiTrpc aria-hidden="true" className="size-5 text-[#2596BE]" /> },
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
        <span className="font-mono text-xs text-muted-foreground">Roxas City, Capiz</span>
      </div>

      {/* About Layout: Rounded-xl Square Avatar + Name + Bio + Colored Tech Icons */}
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <img
          src="/images/about-portrait.jpg"
          alt={profile.name}
          width={144}
          height={144}
          loading="lazy"
          className="size-28 sm:size-36 rounded-xl object-cover object-top border border-border shrink-0"
        />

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
        </div>
      </div>
    </section>
  )
}
