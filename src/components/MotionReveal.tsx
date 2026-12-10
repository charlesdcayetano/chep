import { useEffect, useRef, useState, type ReactNode } from 'react'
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
  as?: 'h1' | 'p'
}

const CHINESE_SCRAMBLE_CHARS = '查尔斯开发系统架构代码网络创新技术未来智道光影极速'

export function AnimatedName({ text, className, as = 'h1' }: AnimatedNameProps) {
  const prefersReduced = useReducedMotion()
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    setDisplayText(text)
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
      }
    }
  }, [text])

  const triggerScramble = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
    }

    let iteration = 0
    intervalRef.current = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < iteration) return text[idx]
            return CHINESE_SCRAMBLE_CHARS[
              Math.floor(Math.random() * CHINESE_SCRAMBLE_CHARS.length)
            ]
          })
          .join('')
      )

      iteration += 0.45
      if (iteration >= text.length) {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        setDisplayText(text)
      }
    }, 30)
  }

  const MotionTag = as === 'p' ? motion.p : motion.h1

  return (
    <MotionTag
      initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.55, ease: KROSZ_EASE }}
      onMouseEnter={triggerScramble}
      onPointerEnter={triggerScramble}
      onClick={triggerScramble}
      aria-label={text}
      className={`${className ?? ''} cursor-pointer select-none`}
    >
      {displayText}
    </MotionTag>
  )
}
