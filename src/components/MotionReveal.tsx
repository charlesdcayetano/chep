import type { ReactNode } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

export const KROSZ_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })
  const prefersReduced = useReducedMotion()

  if (prefersReduced) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-foreground pointer-events-none"
    />
  )
}

interface MotionRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function MotionReveal({ children, delay = 0, className }: MotionRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: KROSZ_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface AnimatedNameProps {
  text: string
  className?: string
}

export function AnimatedName({ text, className }: AnimatedNameProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <h1 className={className}>{text}</h1>
  }

  const words = text.split(' ')

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {word.split('').map((char, cIdx) => {
            const globalIndex = wIdx * 6 + cIdx
            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                whileHover={{ y: -3, transition: { type: 'spring', stiffness: 450, damping: 18 } }}
                transition={{
                  duration: 0.48,
                  delay: 0.04 + globalIndex * 0.028,
                  ease: KROSZ_EASE,
                }}
                className="inline-block cursor-default"
              >
                {char}
              </motion.span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}
