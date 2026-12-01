import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function InteractiveCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouch, setIsTouch] = useState(true)

  const cursorX = useSpring(-100, { stiffness: 380, damping: 28, mass: 0.4 })
  const cursorY = useSpring(-100, { stiffness: 380, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return
    setIsTouch(false)

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)

      const target = e.target as HTMLElement | null
      if (target) {
        const interactive = target.closest(
          'a, button, input, select, textarea, [role="button"], [data-cursor-hover]'
        )
        setIsHovered(Boolean(interactive))
      }
    }

    const onMouseLeave = () => setIsVisible(false)
    const onMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  if (isTouch) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isHovered ? 42 : 22,
        height: isHovered ? 42 : 22,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isHovered ? 'rgba(16, 185, 129, 0.12)' : 'rgba(161, 161, 170, 0.05)',
        borderColor: isHovered ? 'rgba(16, 185, 129, 0.65)' : 'rgba(161, 161, 170, 0.35)',
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:flex items-center justify-center rounded-full border backdrop-blur-[1px]"
    >
      <motion.span
        animate={{
          scale: isHovered ? 0.55 : 1,
          backgroundColor: isHovered ? '#10b981' : '#71717a',
        }}
        className="size-1.5 rounded-full"
      />
    </motion.div>
  )
}
