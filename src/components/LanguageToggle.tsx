import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import type { Language } from '../i18n/LanguageContext'
import { useUi } from '../i18n/useUi'
import { playPop } from '../utils/sound'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const { ui } = useUi()

  const next: Language = language === 'en' ? 'fil' : 'en'
  const fullLabel =
    language === 'en'
      ? 'EN — English (switch to Filipino)'
      : 'FIL — Filipino (switch to English)'

  return (
    <button
      type="button"
      aria-label={`${ui.languageLabel}: ${fullLabel}`}
      title={fullLabel}
      onClick={() => {
        playPop()
        setLanguage(next)
      }}
      className="inline-flex h-8 min-w-[26px] items-center justify-center bg-transparent border-0 p-0 text-[15px] font-medium tracking-tight text-foreground/90 hover:text-foreground active:scale-95 transition-all select-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={language}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15 }}
          className="inline-block lowercase"
        >
          {language}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
