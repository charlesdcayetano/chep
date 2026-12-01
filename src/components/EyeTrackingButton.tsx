import { FileText } from 'lucide-react'

interface EyeTrackingButtonProps {
  resumeUrl?: string
  onClick?: () => void
}

export default function EyeTrackingButton({
  resumeUrl = '#contact',
  onClick,
}: EyeTrackingButtonProps) {
  return (
    <a
      href={resumeUrl}
      target={resumeUrl.startsWith('http') ? '_blank' : undefined}
      rel={resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className="group relative inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 px-4 py-2 text-sm font-medium text-foreground btn-inner-shadow transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 active:scale-[0.98]"
      title="View Resume / CV"
    >
      <FileText size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />
      <span>Resume / CV</span>
    </a>
  )
}
