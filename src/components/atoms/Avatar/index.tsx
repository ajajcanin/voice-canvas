import { cn } from '@/lib/cn'

const SIZE = {
  sm: 'size-6 text-[10px]',
  md: 'size-8 text-sm',
  lg: 'size-10 text-base',
}

interface AvatarProps {
  src?: string
  name?: string
  ai?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ src, name = '', ai = false, size = 'md', className = '' }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center shrink-0 rounded-full overflow-hidden',
        'font-semibold select-none border',
        'bg-[var(--surface-sunken)] text-[var(--text-secondary)] border-[var(--border)]',
        ai && 'bg-[var(--surface)] border-[var(--accent-soft)] text-[var(--accent)]',
        SIZE[size],
        className,
      )}
    >
      {ai ? (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-[55%] h-[55%]">
          <circle cx="12" cy="12" r="3.2" fill="currentColor" />
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
        </svg>
      ) : src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        initials || '·'
      )}
    </span>
  )
}
