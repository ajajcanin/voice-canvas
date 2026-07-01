import { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  label: string
}

export function IconButton({ icon, label, className = '', ...rest }: IconButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center size-9 rounded-lg border border-transparent',
        'bg-transparent text-[var(--text-secondary)] cursor-pointer',
        'transition-colors duration-150',
        'hover:bg-[var(--surface-sunken)] hover:text-[var(--text-primary)]',
        'active:scale-[0.92]',
        'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        '[&_svg]:size-[18px]',
        className,
      )}
      aria-label={label}
      title={label}
      {...rest}
    >
      {icon}
    </button>
  )
}
