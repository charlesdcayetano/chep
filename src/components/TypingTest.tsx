import { useState, useEffect, useRef } from 'react'
import {
  ArrowLeft,
  RotateCcw,
  Trophy,
  Keyboard,
  Timer,
  Code2,
  Database,
  Quote,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { playClick, playPop, playKey, playSuccess, playHover } from '../utils/sound'

interface TypingTestProps {
  onBackToHome: (targetSection?: string) => void
}

type SnippetCategory = 'laravel' | 'react' | 'sql' | 'quotes'

const SNIPPET_POOLS: Record<SnippetCategory, string[]> = {
  laravel: [
    `Route::middleware(['auth', 'verified'])->prefix('billing')->group(function () { Route::post('/invoices', [BillingController::class, 'store']); });`,
    `public function calculateAmortization(LoanAccount $loan): Collection { return $loan->schedules()->where('status', 'pending')->orderBy('due_date')->get(); }`,
    `DB::transaction(function () use ($subscriber, $payment) { $subscriber->ledger()->create($payment->toArray()); $subscriber->markAsActive(); });`,
  ],
  react: [
    `const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]); const activeCount = useMemo(() => subscribers.filter((s) => s.online).length, [subscribers]);`,
    `export function useDebounce<T>(value: T, delay = 250): T { const [state, setState] = useState<T>(value); return state; }`,
    `interface PaymentReceiptProps { invoiceId: string; amount: number; verified: boolean; onDownload: (id: string) => Promise<void>; }`,
  ],
  sql: [
    `SELECT s.account_no, s.full_name, SUM(i.amount_due) AS balance FROM subscribers s JOIN invoices i ON i.subscriber_id = s.id WHERE i.status = 'unpaid' GROUP BY s.id;`,
    `CREATE INDEX idx_ledger_posting_date ON cooperative_ledgers (branch_id, posting_date DESC, transaction_status);`,
    `UPDATE modem_sessions SET ip_status = 'online', last_seen_at = NOW() WHERE mac_address = '00:1B:44:11:3A:B7';`,
  ],
  quotes: [
    `First, solve the problem. Then, write the code. Simplicity is prerequisite for reliability in every production system.`,
    `Any fool can write code that a computer understands. Good programmers write deterministic code that humans understand.`,
    `Clean relational schemas and predictable business logic always look like they were written by an engineer who cares.`,
  ],
}

export default function TypingTest({ onBackToHome }: TypingTestProps) {
  const { language } = useLanguage()
  const isFil = language === 'fil'

  const [category, setCategory] = useState<SnippetCategory>('laravel')
  const [duration, setDuration] = useState<number>(30)
  const [targetText, setTargetText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [timeLeft, setTimeLeft] = useState(duration)
  const [isActive, setIsActive] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const pickNewSample = (cat: SnippetCategory) => {
    const pool = SNIPPET_POOLS[cat]
    const random = pool[Math.floor(Math.random() * pool.length)]
    setTargetText(random)
    setUserInput('')
    setTimeLeft(duration)
    setIsActive(false)
    setIsFinished(false)
    if (timerRef.current) clearInterval(timerRef.current)
  }

  useEffect(() => {
    pickNewSample(category)
  }, [category, duration])

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!)
            setIsActive(false)
            setIsFinished(true)
            playSuccess()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isActive, timeLeft])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return
    const value = e.target.value

    if (!isActive && value.length === 1) {
      setIsActive(true)
    }

    playKey()
    setUserInput(value)

    if (value.length >= targetText.length) {
      setIsActive(false)
      setIsFinished(true)
      playSuccess()
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }

  const correctChars = userInput.split('').filter((char, i) => char === targetText[i]).length
  const totalTyped = userInput.length
  const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100
  const timeElapsed = duration - timeLeft || 1
  const wpm = Math.round((correctChars / 5) / (timeElapsed / 60)) || 0
  const progressPercent = targetText.length
    ? Math.min(100, Math.round((userInput.length / targetText.length) * 100))
    : 0

  const getRankBadge = (wpmScore: number) => {
    if (wpmScore >= 80) return '⚡ 10x Principal Typist'
    if (wpmScore >= 60) return '🚀 Senior Fast Coder'
    if (wpmScore >= 40) return '🎯 Steady Full-Stack Builder'
    return '🌱 Coding Apprentice'
  }

  const categoryButtons: { id: SnippetCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'laravel', label: 'Laravel & PHP', icon: <Code2 size={13} /> },
    { id: 'react', label: 'React & TypeScript', icon: <Code2 size={13} /> },
    { id: 'sql', label: 'SQL & Ledgers', icon: <Database size={13} /> },
    { id: 'quotes', label: 'Engineering Quotes', icon: <Quote size={13} /> },
  ]

  return (
    <div className="space-y-8">
      {/* ui.shadcn.com Header: Pill Back Button + Clean Heading */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClick()
              onBackToHome('top')
            }}
            onMouseEnter={playHover}
            className="group inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            <span>{isFil ? 'Bumalik sa Portfolio' : 'Back to Portfolio'}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3.5 py-1 font-mono text-xs font-medium text-foreground">
            <span className="size-1.5 rounded-full bg-foreground" />
            {isFil ? 'Mechanical Switch Audio Active' : 'Mechanical Switch Audio Active'}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {isFil ? 'Developer Typing Arena' : 'Developer Typing Arena'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
            {isFil
              ? 'Subukan ang iyong bilis at accuracy sa pag-type gamit ang tunay na code snippets (Laravel, React, TypeScript, SQL) na may tactile mechanical switch sound.'
              : 'Benchmark your coding speed and accuracy against real production snippets in Laravel, React, TypeScript, and SQL with tactile switch audio.'}
          </p>
        </div>
      </div>

      {/* Mode & Timer Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 shadcn-card">
        <div className="flex flex-wrap items-center gap-1.5">
          {categoryButtons.map((btn) => {
            const active = category === btn.id
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  playPop()
                  setCategory(btn.id)
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-muted-foreground mr-1 flex items-center gap-1">
              <Timer size={13} />
              <span>{isFil ? 'Oras:' : 'Time:'}</span>
            </span>
            {[15, 30, 60].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  playPop()
                  setDuration(sec)
                }}
                className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-colors ${
                  duration === sec
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              playClick()
              pickNewSample(category)
              setTimeout(() => inputRef.current?.focus(), 50)
            }}
            className="inline-flex h-8 items-center gap-1.5 px-4 rounded-full border border-border bg-background text-xs font-medium text-foreground hover:bg-muted transition-colors active:scale-95"
          >
            <RotateCcw size={13} />
            <span>{isFil ? 'Bago' : 'New Snippet'}</span>
          </button>
        </div>
      </div>

      {/* ui.shadcn.com 4-Card Live Telemetry Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="shadcn-card p-5 text-center">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
            Speed (WPM)
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">{wpm}</div>
        </div>

        <div className="shadcn-card p-5 text-center">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
            {isFil ? 'Kawastuhan' : 'Accuracy'}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {accuracy}%
          </div>
        </div>

        <div className="shadcn-card p-5 text-center">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
            {isFil ? 'Natitirang Oras' : 'Time Remaining'}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {timeLeft}s
          </div>
        </div>

        <div className="shadcn-card p-5 text-center">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
            {isFil ? 'Progreso' : 'Progress'}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {correctChars}/{targetText.length}
          </div>
        </div>
      </div>

      {/* Interactive ui.shadcn.com Code Arena */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="relative shadcn-card overflow-hidden cursor-text select-none"
      >
        {/* Top Editor Window Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-rose-500/70" />
            <span className="size-2.5 rounded-full bg-amber-500/70" />
            <span className="size-2.5 rounded-full bg-emerald-500/70" />
            <span className="ml-2 text-foreground font-semibold">
              benchmark.{category === 'laravel' ? 'php' : category === 'react' ? 'tsx' : category === 'sql' ? 'sql' : 'md'}
            </span>
          </div>
          <span>{progressPercent}% completed</span>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-zinc-100 dark:bg-zinc-900">
          <div
            className="h-full bg-emerald-500 transition-all duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="p-6 sm:p-8 min-h-[170px] flex flex-col justify-center">
          <div className="font-mono text-base sm:text-lg sm:leading-loose tracking-wide leading-relaxed">
            {targetText.split('').map((char, index) => {
              let colorClass = 'text-zinc-400 dark:text-zinc-500'
              const isCurrent = index === userInput.length

              if (index < userInput.length) {
                if (userInput[index] === char) {
                  colorClass = 'text-foreground font-semibold'
                } else {
                  colorClass =
                    'text-rose-500 underline decoration-rose-500 font-bold bg-rose-500/10 rounded-xs'
                }
              }

              return (
                <span
                  key={index}
                  className={`relative ${colorClass} ${
                    isCurrent ? 'border-b-2 border-emerald-500 text-foreground animate-pulse' : ''
                  }`}
                >
                  {char}
                </span>
              )
            })}
          </div>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={handleInputChange}
          disabled={isFinished}
          autoFocus
          className="absolute inset-0 opacity-0 cursor-text pointer-events-auto"
          aria-label="Typing test input"
        />

        {!isActive && !isFinished && (
          <div className="px-4 py-2.5 border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Keyboard size={13} />
              <span>{isFil ? 'Mag-type para magsimula ang timer...' : 'Click anywhere and start typing to begin the benchmark...'}</span>
            </span>
            <span>UTF-8</span>
          </div>
        )}
      </div>

      {/* Finished Result Callout */}
      {isFinished && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 p-6 sm:p-8 text-center space-y-4">
          <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Trophy size={28} />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 mb-2">
              {getRankBadge(wpm)}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-display">
              {wpm} WPM • {accuracy}% {isFil ? 'Kawastuhan' : 'Accuracy'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {isFil
                ? 'Napakagaling! Natapos mo ang developer typing speed test.'
                : 'Great run! You completed the developer typing speed benchmark.'}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                playClick()
                pickNewSample(category)
                setTimeout(() => inputRef.current?.focus(), 50)
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-xs font-semibold hover:opacity-90 active:scale-95 transition-all shadow-xs"
            >
              <RotateCcw size={14} />
              <span>{isFil ? 'Subukan Muli' : 'Run Another Benchmark'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

