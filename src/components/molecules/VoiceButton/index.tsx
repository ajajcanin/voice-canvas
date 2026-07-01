import { ButtonHTMLAttributes } from 'react'
import { Mic, Square } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { VoiceState } from '@/types'

const SIZE = {
  sm: { wrap: 'size-14', icon: 16 },
  md: { wrap: 'size-[72px]', icon: 26 },
  lg: { wrap: 'size-[88px]', icon: 30 },
}

interface VoiceButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  state?: VoiceState
  size?: 'sm' | 'md' | 'lg'
}

export function VoiceButton({ state = 'idle', size = 'md', className = '', ...rest }: VoiceButtonProps) {
  const active = state === 'listening' || state === 'speaking'
  const s = SIZE[size]

  return (
    <span className={cn('relative inline-grid place-items-center', className)}>
      {/* Pulse rings — visible only while listening */}
      <span
        className={cn(
          'absolute inset-0 rounded-full border border-[var(--accent)] opacity-0 pointer-events-none',
          state === 'listening' && 'animate-[voice-pulse_2.4s_ease-out_infinite]',
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          'absolute inset-0 rounded-full border border-[var(--accent)] opacity-0 pointer-events-none',
          state === 'listening' && 'animate-[voice-pulse_2.4s_ease-out_1.2s_infinite]',
        )}
        aria-hidden="true"
      />
      {/* Thinking spinner */}
      <span
        className={cn(
          'absolute rounded-full border-2 border-transparent border-t-[var(--accent)] pointer-events-none transition-opacity duration-300',
          state === 'thinking' ? 'opacity-100 animate-[voice-spin_1s_linear_infinite]' : 'opacity-0',
        )}
        style={{ inset: '-5px' }}
        aria-hidden="true"
      />
      <button
        className={cn(
          'relative z-10 rounded-full grid place-items-center cursor-pointer p-0',
          'bg-[var(--surface)] text-[var(--text-primary)]',
          'border border-[var(--border-strong)] shadow-[var(--shadow-md)]',
          'transition-all duration-200',
          'hover:-translate-y-px hover:shadow-[var(--shadow-lg)]',
          'active:scale-[0.94]',
          'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
          'disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[var(--shadow-md)]',
          active && 'bg-[var(--accent)] text-white border-transparent shadow-[var(--glow-accent)]',
          state === 'thinking' && 'text-[var(--accent)]',
          s.wrap,
        )}
        aria-label={active ? 'Stop' : 'Start voice'}
        aria-pressed={active || undefined}
        {...rest}
      >
        {active ? <Square size={s.icon} fill="currentColor" strokeWidth={0} /> : <Mic size={s.icon} />}
      </button>
    </span>
  )
}
