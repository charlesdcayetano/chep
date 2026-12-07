import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import type { Language } from '../i18n/LanguageContext'
import { useUi } from '../i18n/useUi'
import { playPop } from '../utils/sound'

const options: { value: Language; label: string; fullLabel: string }[] = [
  { value: 'en', label: 'EN', fullLabel: 'EN — English' },
  { value: 'fil', label: 'FIL', fullLabel: 'FIL — Filipino' },
]

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const { ui } = useUi()

  return (
    <div
      role="group"
      aria-label={ui.languageLabel}
      className="inline-flex h-8 items-center rounded-full border border-border bg-muted/70 p-0.5"
    >
      {options.map((opt) => {
        const isActive = language === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            aria-label={opt.fullLabel}
            aria-pressed={isActive}
            onClick={() => {
              playPop()
              setLanguage(opt.value)
            }}
            className={`relative h-full rounded-full px-2.5 font-mono text-[11px] font-medium transition-colors ${
              isActive ? 'text-background font-semibold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="krosz-lang-pill"
                transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                className="absolute inset-0 rounded-full bg-foreground -z-10"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
