import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { getStoredTheme, setTheme, type Theme } from '../utils/theme'
import { useUi } from '../i18n/useUi'
import { playPop } from '../utils/sound'

const DARK_QUERY = '(prefers-color-scheme: dark)'

export default function ThemeToggle() {
  const { ui } = useUi()
  const [theme, setThemeState] = useState<Theme>(() =>
    typeof window !== 'undefined' ? getStoredTheme() : 'dark'
  )
  const [systemDark, setSystemDark] = useState(false)

  useEffect(() => {
    setThemeState(getStoredTheme())

    if (typeof window.matchMedia !== 'function') return

    const media = window.matchMedia(DARK_QUERY)
    setSystemDark(media.matches)

    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const isDark = theme === 'dark' || (theme === 'system' && systemDark)
  const next: Theme = isDark ? 'light' : 'dark'
  const label = isDark ? ui.switchToLight : ui.switchToDark

  function toggle() {
    playPop()
    setTheme(next)
    setThemeState(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-8 w-8 items-center justify-center bg-transparent border-0 p-0 text-foreground/90 hover:text-foreground active:scale-95 transition-all"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ opacity: 0, rotate: -30, scale: 0.85 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 30, scale: 0.85 }}
          transition={{ duration: 0.18 }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={18} strokeWidth={1.9} aria-hidden="true" />
          ) : (
            <Sun size={18} strokeWidth={1.9} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
