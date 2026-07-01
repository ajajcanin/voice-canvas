import { cn } from '@/lib/cn'

const TONE = {
  neutral: 'bg-[var(--surface-sunken)] text-[var(--text-secondary)] border-[var(--border)]',
  accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border-transparent',
  success: 'bg-[var(--success-soft)] text-[var(--success)] border-transparent',
  error: 'bg-[var(--error-soft)] text-[var(--error)] border-transparent',
  warning: 'bg-[var(--warning-soft)] text-[var(--warning)] border-transparent',
}

interface BadgeProps {
  tone?: keyof typeof TONE
  dot?: boolean
  className?: string
  children: React.ReactNode
}

export function Badge({ tone = 'neutral', dot = false, className = '', children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 h-[22px] px-[9px] rounded-full',
        'text-[10px] font-medium tracking-wide whitespace-nowrap border',
        TONE[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current shrink-0" aria-hidden="true" />}
      {children}
    </span>
  )
}
