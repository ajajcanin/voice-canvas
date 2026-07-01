'use client'

import { useState, KeyboardEvent } from 'react'
import { Mic, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/cn'

interface ComposerProps {
  placeholder?: string
  onSend: (text: string) => void
  onMic?: () => void
  listening?: boolean
  disabled?: boolean
  className?: string
}

export function Composer({
  placeholder = 'Message, or hold to speak…',
  onSend,
  onMic,
  listening = false,
  disabled = false,
  className = '',
}: ComposerProps) {
  const [value, setValue] = useState('')

  function send() {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div
      className={cn(
        'flex items-end gap-2 w-full px-4 py-2 pr-2',
        'bg-[var(--surface)] border border-[var(--border-strong)] rounded-[var(--radius-2xl)]',
        'shadow-[var(--shadow-sm)]',
        'transition-[border-color,box-shadow] duration-200',
        'focus-within:border-[var(--accent)] focus-within:shadow-[var(--shadow-focus)]',
        className,
      )}
    >
      <textarea
        className="flex-1 resize-none border-none outline-none bg-transparent text-[var(--text-primary)] font-[var(--font-sans)] text-base leading-snug py-[9px] max-h-40 placeholder:text-[var(--text-tertiary)] disabled:opacity-50"
        rows={1}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className="flex items-center gap-1.5 shrink-0">
        {onMic && (
          <button
            className={cn(
              'size-9 rounded-full grid place-items-center cursor-pointer border',
              'border-[var(--border-strong)] text-[var(--text-secondary)] bg-transparent',
              'transition-colors duration-150',
              'hover:text-[var(--text-primary)] hover:bg-[var(--surface-sunken)]',
              'active:scale-[0.92]',
              'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
              'animate-[mic-appear_var(--dur-slow)_ease-out_both]',
              listening && 'bg-[var(--accent)] border-transparent text-white',
            )}
            aria-label={listening ? 'Stop voice' : 'Start voice'}
            aria-pressed={listening}
            onClick={onMic}
          >
            <Mic size={17} />
          </button>
        )}
        <button
          className="size-9 rounded-full grid place-items-center cursor-pointer border-none bg-[var(--text-primary)] text-[var(--text-inverse)] transition-opacity duration-150 hover:opacity-85 active:scale-[0.92] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Send"
          disabled={!value.trim() || disabled}
          onClick={send}
        >
          <ArrowUp size={17} />
        </button>
      </div>
    </div>
  )
}
