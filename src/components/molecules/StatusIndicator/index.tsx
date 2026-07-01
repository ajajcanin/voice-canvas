import { cn } from '@/lib/cn'
import type { VoiceState } from '@/types'

const LABELS: Record<VoiceState, string> = {
  idle: 'Ready',
  listening: 'Listening',
  transcribing: 'Transcribing',
  thinking: 'Thinking',
  speaking: 'Speaking',
}

interface StatusIndicatorProps {
  state?: VoiceState
  label?: string
  className?: string
}

export function StatusIndicator({ state = 'idle', label, className = '' }: StatusIndicatorProps) {
  const active = state === 'listening' || state === 'speaking'
  const thinking = state === 'thinking'
  const transcribing = state === 'transcribing'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]',
        active && 'text-[var(--accent)]',
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span className="relative flex size-2 shrink-0">
        <span
          className={cn(
            'absolute inset-0 rounded-full bg-current opacity-0',
            state === 'listening' && 'animate-[status-ping_1.8s_ease-out_infinite]',
            state === 'speaking' && 'animate-[status-ping_1.4s_ease-out_infinite]',
          )}
          aria-hidden="true"
        />
        <span
          className={cn(
            'relative inline-flex size-2 rounded-full bg-[var(--text-tertiary)]',
            active || transcribing ? 'bg-[var(--accent)]' : '',
            thinking && 'bg-[var(--text-secondary)] animate-[status-fade_1.1s_ease-in-out_infinite]',
          )}
        />
      </span>
      {label ?? LABELS[state]}
    </span>
  )
}
