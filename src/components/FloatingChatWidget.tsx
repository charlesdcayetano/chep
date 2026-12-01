import { useState, useRef, useEffect } from 'react'
import {
  Bot,
  X,
  Send,
  Sparkles,
  Trash2,
  ShieldAlert,
  Maximize2,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick, playPop, playChime } from '../utils/sound'
import { containsProfanity } from '../utils/profanityFilter'
import { profile } from '../data/profile'
import { gearList } from '../data/gear'

interface ChatMsg {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface FloatingChatWidgetProps {
  onOpenFullPage?: () => void
}

function renderFormattedText(text: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  const parts = text.split(tokenRegex)

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target={linkMatch[2].startsWith('mailto:') ? undefined : '_blank'}
          rel={linkMatch[2].startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className="font-medium underline underline-offset-4 decoration-zinc-400 hover:decoration-foreground transition-colors"
        >
          {linkMatch[1]}
        </a>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export default function FloatingChatWidget({ onOpenFullPage }: FloatingChatWidgetProps) {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [profanityBlocked, setProfanityBlocked] = useState(false)

  const getInitialMessage = (fil: boolean): ChatMsg => ({
    id: 'welcome',
    role: 'assistant',
    content: fil
      ? "Hello! Ako ang Portfolio Assistant ni Charles D. Cayetano. Paano kita matutulungan?"
      : "Hello! I'm Charles's Portfolio Assistant. How can I help you?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  })

  const [messages, setMessages] = useState<ChatMsg[]>(() => [getInitialMessage(isFil)])
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [getInitialMessage(isFil)]
      }
      return prev
    })
  }, [isFil])

  useEffect(() => {
    if (!isOpen) return
    const el = scrollContainerRef.current
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }
  }, [messages, isTyping, isOpen])

  const quickReplies = [
    isFil ? 'What technologies do you work with?' : 'What technologies do you work with?',
    isFil ? 'Tell me about your recent projects' : 'Tell me about your recent projects',
    isFil ? 'How can I contact you for work?' : 'How can I contact you for work?',
  ]

  const getReply = (query: string): string => {
    const q = query.toLowerCase()
    if (q.includes('technolog') || q.includes('stack') || q.includes('tool')) {
      return isFil
        ? 'Dalubhasa si **Charles (Chep)** sa **Laravel 11/12, PHP 8.2, React, Next.js, Vue 3, TypeScript, MySQL, PostgreSQL, at Tailwind CSS**, kasama ang **Tailscale & ZeroTier UI** para sa mesh networking.'
        : '**Charles (Chep)** builds production systems using **Laravel 11/12, PHP 8.2, React, Next.js, Vue 3, TypeScript, MySQL, PostgreSQL, and Tailwind CSS**, alongside **Tailscale & ZeroTier UI** for mesh networking.'
    }
    if (q.includes('dahonari') || q.includes('bongbongan') || q.includes('lesson plan') || q.includes('paperless')) {
      return isFil
        ? 'Ang **Dahonari** ay ang Paperless Lesson Plan System na binuo ni Charles para sa **Bongbongan Elementary School** (District of Maayon, DepEd Capiz) na may 24/7 `.docx` uploads, Friday 5:00 PM cut-off engine (`Advance · On Time · Late`), at Principal review audit trail.'
        : '**Dahonari** is a Paperless Lesson Plan System built by Charles for **Bongbongan Elementary School** (District of Maayon, DepEd Capiz), featuring 24/7 `.docx` uploads, automated Friday 5:00 PM timeliness tagging (`Advance · On Time · Late`), and Principal digital reviews.'
    }
    if (q.includes('project') || q.includes('linkcoop') || q.includes('hulamverde') || q.includes('work')) {
      if (q.includes('contact') || q.includes('hire') || q.includes('reach')) {
        return isFil
          ? `Maaari mong kontakin si Charles diretso sa [${profile.email}](mailto:${profile.email}) o sa [LinkedIn](${profile.linkedin}) at [GitHub](${profile.github}).`
          : `You can reach Charles directly at [${profile.email}](mailto:${profile.email}), or connect via [LinkedIn](${profile.linkedin}) and [GitHub](${profile.github}).`
      }
      return isFil
        ? 'Kabilang sa mga tampok na proyekto niya ang **LinkCoop** ([linkcoop.site](https://linkcoop.site) — live ISP billing portal), **Dahonari** (Paperless Lesson Plan System para sa Bongbongan ES), **Hulamverde** (Loan Management System), **Cheap Resume**, at **CSAS**.'
        : 'His flagship projects include **LinkCoop** ([linkcoop.site](https://linkcoop.site) — live ISP subscriber & billing platform), **Dahonari** (Paperless Lesson Plan System for Bongbongan Elementary School), **Hulamverde** (Loan Management System), **Cheap Resume**, and **CSAS**.'
    }
    if (q.includes('contact') || q.includes('hire') || q.includes('email')) {
      return isFil
        ? `Bukas si Charles para sa full-stack engineering roles at freelance projects! Mag-email sa [${profile.email}](mailto:${profile.email}).`
        : `Charles is open to full-stack roles and freelance projects! Email him directly at [${profile.email}](mailto:${profile.email}).`
    }
    if (q.includes('gear') || q.includes('setup') || q.includes('laptop')) {
      return `He uses an **ASUS TUF Gaming A15** (Ryzen 7, RTX 40), **Xiaomi G24i 180Hz IPS Monitor**, **Inplay SK610 60% Mechanical Keyboard**, **Attack Shark X11 Mouse**, and **Maono DM30 Mic** (${gearList.length} total items).`
    }
    return isFil
      ? `Salamat sa pagtatanong! Si **${profile.name}** ay isang Full-Stack Developer sa PVDCI Coop ([linkcoop.site](https://linkcoop.site)). Maaari mo siyang i-email sa [${profile.email}](mailto:${profile.email}).`
      : `Thanks for asking! **${profile.name}** is a Full-Stack Developer at PVDCI Coop ([linkcoop.site](https://linkcoop.site)). Feel free to email him at [${profile.email}](mailto:${profile.email}).`
  }

  const sendQuery = (rawText?: string) => {
    const text = (rawText ?? input).trim()
    if (!text || isTyping) return

    if (containsProfanity(text)) {
      playPop()
      setProfanityBlocked(true)
      return
    }

    setProfanityBlocked(false)
    playClick()

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!rawText) setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const botMsg: ChatMsg = {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        content: getReply(text),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
      playChime()
    }, 350)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Expandable Chat Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Charles D. Cayetano's Portfolio Assistant"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          {/* Widget Header */}
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative size-8 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-700 shrink-0">
                <img
                  src="/images/Portfolio.webp"
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-0 right-0 size-2 rounded-full bg-emerald-500 ring-1 ring-white dark:ring-zinc-900" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground truncate">
                  {profile.name}&apos;s Portfolio Assistant
                </p>
                <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    playPop()
                    setMessages([getInitialMessage(isFil)])
                  }}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="flex size-7 items-center justify-center rounded-lg text-zinc-500 hover:text-rose-500 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              )}
              {onOpenFullPage && (
                <button
                  type="button"
                  onClick={() => {
                    playClick()
                    setIsOpen(false)
                    onOpenFullPage()
                  }}
                  title="Open full view"
                  aria-label="Open full assistant page"
                  className="flex size-7 items-center justify-center rounded-lg text-zinc-500 hover:text-foreground hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Maximize2 size={13} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  playPop()
                  setIsOpen(false)
                }}
                aria-label="Close assistant"
                className="flex size-7 items-center justify-center rounded-lg text-zinc-500 hover:text-foreground hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollContainerRef}
            className="h-72 overflow-y-auto overscroll-contain p-4 space-y-3 scroll-smooth"
          >
            {messages.map((m) => {
              const isAssistant = m.role === 'assistant'
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      isAssistant
                        ? 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                        : 'bg-foreground text-background font-medium'
                    }`}
                  >
                    {renderFormattedText(m.content)}
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-mono text-zinc-400">
                    {m.timestamp}
                  </span>
                </div>
              )
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 w-fit">
                <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce" />
                <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.15s]" />
                <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.3s]" />
              </div>
            )}

            {/* Quick Reply Chips */}
            {messages.length === 1 && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  Quick questions:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuery(q)}
                      className="text-left text-[11px] rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-zinc-700 dark:text-zinc-300 hover:border-foreground hover:text-foreground transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendQuery()
              inputRef.current?.focus({ preventScroll: true })
            }}
            className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 space-y-2"
          >
            {profanityBlocked && (
              <div className="flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-600 dark:text-rose-400">
                <ShieldAlert size={13} className="shrink-0" />
                <span>Profanity in any language is blocked.</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  if (profanityBlocked) setProfanityBlocked(false)
                }}
                placeholder="Ask me anything..."
                className="flex-1 h-9 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs text-foreground placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send question"
                className="flex size-9 items-center justify-center rounded-xl bg-foreground text-background disabled:opacity-40 hover:opacity-90 transition-opacity shrink-0"
              >
                <Send size={13} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => {
          playClick()
          setIsOpen((prev) => !prev)
        }}
        aria-label={isOpen ? 'Close Portfolio Assistant' : 'Open Portfolio Assistant'}
        className="group flex items-center gap-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg hover:border-zinc-400 dark:hover:border-zinc-600 active:scale-95 transition-all btn-inner-shadow"
      >
        <span className="relative flex size-6 items-center justify-center rounded-full bg-foreground text-background">
          {isOpen ? <X size={13} /> : <Bot size={14} />}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
          )}
        </span>
        <span className="hidden sm:inline">
          {isOpen ? (isFil ? 'Isara' : 'Close') : (isFil ? 'Portfolio Assistant' : 'Ask Assistant')}
        </span>
        <Sparkles size={12} className="text-emerald-500 hidden sm:inline" />
      </button>
    </div>
  )
}
