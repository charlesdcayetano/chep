import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

export const CHEP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const IOS_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.85,
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.0005,
  })
  const prefersReduced = useReducedMotion()

  if (prefersReduced) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-foreground pointer-events-none will-change-transform"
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
      initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: CHEP_EASE }}
      className={`will-change-transform ${className ?? ''}`}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  index = 0,
  className,
}: {
  children: ReactNode
  index?: number
  className?: string
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.065, 0.32),
        ease: CHEP_EASE,
      }}
      className={`will-change-transform ${className ?? ''}`}
    >
      {children}
    </motion.div>
  )
}

interface AnimatedNameProps {
  text: string
  className?: string
  as?: 'h1' | 'p'
}

const CHINESE_SCRAMBLE_CHARS = '查尔斯开发系统架构代码网络创新技术未来智道光影极速'

export function AnimatedName({ text, className, as = 'h1' }: AnimatedNameProps) {
  const prefersReduced = useReducedMotion()
  const [displayText, setDisplayText] = useState(text)
  const rafRef = useRef<number | null>(null)
  const lastTriggerRef = useRef<number>(0)

  useEffect(() => {
    setDisplayText(text)
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [text])

  const triggerScramble = (force = false) => {
    const now = performance.now()
    if (!force && now - lastTriggerRef.current < 180) return
    lastTriggerRef.current = now

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
    }

    const duration = 680
    const glyphRefreshInterval = 42
    const startTime = performance.now()
    let lastGlyphSwap = 0
    let glyphPool = text
      .split('')
      .map((char) =>
        char === ' '
          ? ' '
          : CHINESE_SCRAMBLE_CHARS[Math.floor(Math.random() * CHINESE_SCRAMBLE_CHARS.length)]
      )

    const tick = (frameTime: number) => {
      const elapsed = frameTime - startTime
      const rawProgress = Math.min(elapsed / duration, 1)
      const easedProgress = 1 - Math.pow(1 - rawProgress, 3)
      const resolvedCount = Math.floor(easedProgress * text.length)

      if (frameTime - lastGlyphSwap >= glyphRefreshInterval) {
        lastGlyphSwap = frameTime
        glyphPool = glyphPool.map((g, idx) =>
          text[idx] === ' '
            ? ' '
            : idx < resolvedCount
              ? text[idx]
              : CHINESE_SCRAMBLE_CHARS[
                  Math.floor(Math.random() * CHINESE_SCRAMBLE_CHARS.length)
                ]
        )
      }

      const nextText = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' '
          if (idx < resolvedCount) return char
          return glyphPool[idx]
        })
        .join('')

      setDisplayText(nextText)

      if (rawProgress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
        setDisplayText(text)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }

  const MotionTag = as === 'p' ? motion.p : motion.h1

  return (
    <MotionTag
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.48, ease: CHEP_EASE }}
      onMouseEnter={() => triggerScramble(false)}
      onPointerEnter={() => triggerScramble(false)}
      onClick={() => triggerScramble(true)}
      aria-label={text}
      className={`${className ?? ''} cursor-pointer select-none will-change-transform`}
    >
      {displayText}
    </MotionTag>
  )
}
