import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiInertia,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiShadcnui,
  SiFramer,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiLaravel,
  SiPhp,
  SiNodedotjs,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiPrisma,
  SiGit,
  SiGithub,
  SiVite,
  SiPostman,
  SiFigma,
  SiDocker,
  SiVercel,
  SiNetlify,
  SiRender,
  SiRailway,
  SiCloudflare,
  SiNamecheap,
  SiPython,
  SiClaude,
  SiGithubcopilot,
  SiGooglegemini,
} from 'react-icons/si'
import { skillGroups } from '../data/stack'
import { useUi } from '../i18n/useUi'
import { IOS_SPRING, StaggerItem } from './MotionReveal'

const cls = 'size-6'

const skillIcons: Record<string, ReactNode> = {
  React: <SiReact className={`${cls} text-[#61DAFB]`} />,
  'Next.js': <SiNextdotjs className={`${cls} text-foreground`} />,
  'Vue.js 3': <SiVuedotjs className={`${cls} text-[#4FC08D]`} />,
  'Inertia.js': <SiInertia className={`${cls} text-[#9553E9]`} />,
  TypeScript: <SiTypescript className={`${cls} text-[#3178C6]`} />,
  JavaScript: <SiJavascript className={`${cls} text-[#F7DF1E]`} />,
  'Tailwind CSS': <SiTailwindcss className={`${cls} text-[#06B6D4]`} />,
  'shadcn/ui': <SiShadcnui className={`${cls} text-foreground`} />,
  'Framer Motion': <SiFramer className={`${cls} text-foreground`} />,
  HTML5: <SiHtml5 className={`${cls} text-[#E34F26]`} />,
  CSS3: <SiCss className={`${cls} text-[#1572B6]`} />,
  Bootstrap: <SiBootstrap className={`${cls} text-[#7952B3]`} />,
  Laravel: <SiLaravel className={`${cls} text-[#FF2D20]`} />,
  PHP: <SiPhp className={`${cls} text-[#777BB4]`} />,
  'Node.js': <SiNodedotjs className={`${cls} text-[#339933]`} />,
  MySQL: <SiMysql className={`${cls} text-[#4479A1]`} />,
  PostgreSQL: <SiPostgresql className={`${cls} text-[#4169E1]`} />,
  Supabase: <SiSupabase className={`${cls} text-[#3ECF8E]`} />,
  Prisma: <SiPrisma className={`${cls} text-foreground`} />,
  Git: <SiGit className={`${cls} text-[#F05032]`} />,
  GitHub: <SiGithub className={`${cls} text-foreground`} />,
  Vite: <SiVite className={`${cls} text-[#646CFF]`} />,
  Postman: <SiPostman className={`${cls} text-[#FF6C37]`} />,
  Figma: <SiFigma className={`${cls} text-[#F24E1E]`} />,
  Docker: <SiDocker className={`${cls} text-[#2496ED]`} />,
  Vercel: <SiVercel className={`${cls} text-foreground`} />,
  Netlify: <SiNetlify className={`${cls} text-[#00C7B7]`} />,
  Render: <SiRender className={`${cls} text-foreground`} />,
  Railway: <SiRailway className={`${cls} text-foreground`} />,
  Cloudflare: <SiCloudflare className={`${cls} text-[#F38020]`} />,
  Namecheap: <SiNamecheap className={`${cls} text-[#DE3723]`} />,
  'Python 3': <SiPython className={`${cls} text-[#3776AB]`} />,
  'Claude Code': <SiClaude className={`${cls} text-[#D97757]`} />,
  'GitHub Copilot': <SiGithubcopilot className={`${cls} text-foreground`} />,
  Gemini: <SiGooglegemini className={`${cls} text-[#8E75B2]`} />,
}

export default function Skills() {
  const { ui, language } = useUi()

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <div className="flex items-baseline justify-between border-b border-border pb-3">
        <h2 className="text-xl font-bold tracking-tight text-foreground">{ui.skills}</h2>
        <span className="font-mono text-xs text-muted-foreground">
          {language === 'fil' ? 'Pangunahing Stack' : 'Core Stack'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillGroups.map((group, idx) => (
          <StaggerItem
            key={group.label}
            index={idx}
            className="rounded-2xl border border-border bg-white/75 dark:bg-[#060d1f]/80 backdrop-blur-xl backdrop-saturate-150 p-5 space-y-4"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {ui.skillGroups[group.label] ?? group.label}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <motion.li
                  key={skill}
                  title={skill}
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  transition={IOS_SPRING}
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-white/70 dark:bg-[#0f172a]/80 cursor-default will-change-transform"
                >
                  <span aria-hidden="true">{skillIcons[skill]}</span>
                  <span className="sr-only">{skill}</span>
                </motion.li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </div>
    </section>
  )
}
