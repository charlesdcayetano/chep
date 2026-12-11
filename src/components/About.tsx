import {
  SiLaravel,
  SiPhp,
  SiReact,
  SiVuedotjs,
  SiNextdotjs,
  SiRemix,
  SiJavascript,
  SiTypescript,
  SiVitest,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiTailwindcss,
  SiBootstrap,
  SiShadcnui,
  SiThreedotjs,
  SiAnimedotjs,
  SiSocketdotio,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiPrisma,
  SiDocker,
  SiFigma,
  SiGit,
  SiCloudflare,
  SiVercel,
  SiNetlify,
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
    { name: 'Laravel', icon: <SiLaravel className="size-5 text-[#FF2D20]" /> },
    { name: 'PHP', icon: <SiPhp className="size-5 text-[#777BB4]" /> },
    { name: 'React', icon: <SiReact className="size-5 text-[#61DAFB]" /> },
    { name: 'Vue 3', icon: <SiVuedotjs className="size-5 text-[#4FC08D]" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="size-5 text-foreground" /> },
    { name: 'Remix', icon: <SiRemix className="size-5 text-foreground" /> },
    { name: 'JavaScript', icon: <SiJavascript className="size-5 text-[#F7DF1E]" /> },
    { name: 'TypeScript', icon: <SiTypescript className="size-5 text-[#3178C6]" /> },
    { name: 'Vitest', icon: <SiVitest className="size-5 text-[#6E9F18]" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="size-5 text-[#339933]" /> },
    { name: 'Express.js', icon: <SiExpress className="size-5 text-foreground" /> },
    { name: 'Python', icon: <SiPython className="size-5 text-[#3776AB]" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="size-5 text-[#06B6D4]" /> },
    { name: 'Bootstrap', icon: <SiBootstrap className="size-5 text-[#7952B3]" /> },
    { name: 'shadcn/ui', icon: <SiShadcnui className="size-5 text-foreground" /> },
    { name: 'Three.js', icon: <SiThreedotjs className="size-5 text-foreground" /> },
    { name: 'Anime.js', icon: <SiAnimedotjs className="size-5 text-[#FF4B4B]" /> },
    { name: 'Socket.io', icon: <SiSocketdotio className="size-5 text-foreground" /> },
    { name: 'MySQL', icon: <SiMysql className="size-5 text-[#4479A1]" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="size-5 text-[#4169E1]" /> },
    { name: 'MongoDB', icon: <SiMongodb className="size-5 text-[#47A248]" /> },
    { name: 'Supabase', icon: <SiSupabase className="size-5 text-[#3ECF8E]" /> },
    { name: 'Prisma', icon: <SiPrisma className="size-5 text-foreground" /> },
    { name: 'Docker', icon: <SiDocker className="size-5 text-[#2496ED]" /> },
    { name: 'Figma', icon: <SiFigma className="size-5 text-[#F24E1E]" /> },
    { name: 'Git', icon: <SiGit className="size-5 text-[#F05032]" /> },
    { name: 'Cloudflare', icon: <SiCloudflare className="size-5 text-[#F38020]" /> },
    { name: 'Vercel', icon: <SiVercel className="size-5 text-foreground" /> },
    { name: 'Netlify', icon: <SiNetlify className="size-5 text-[#00C7B7]" /> },
    { name: 'Render', icon: <SiRender className="size-5 text-foreground" /> },
    { name: 'Railway', icon: <SiRailway className="size-5 text-foreground" /> },
  ]

  return (
    <section id="about" className="scroll-mt-24 space-y-5">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {isFil ? 'Tungkol sa Akin' : 'About'}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">Roxas City, Capiz</span>
      </div>

      {/* Exact kroszborg.co About Layout: Rounded-xl Square Avatar + Name + Bio + Borderless Colored Tech Icons */}
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <img
          src="/images/Portfolio.webp"
          alt={profile.name}
          width={144}
          height={144}
          loading="lazy"
          className="size-28 sm:size-36 rounded-xl object-cover border border-border shrink-0"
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
                  Ako rin ang <strong className="text-foreground font-semibold">Garbage Collector in Chep Technologies</strong>,
                  na nagsimula noong <strong className="text-foreground font-semibold">September 20, 2021</strong>.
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
                  I am also the <strong className="text-foreground font-semibold">Garbage Collector in Chep Technologies</strong>,
                  which started on <strong className="text-foreground font-semibold">September 20, 2021</strong>.
                </p>
              </>
            )}
          </div>

          {/* Single Horizontal Row of Borderless Colored Tech Icons (exact kroszborg.co) */}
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
