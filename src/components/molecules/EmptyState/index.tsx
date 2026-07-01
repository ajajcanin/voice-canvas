interface EmptyStateProps {
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

export function EmptyState({ title, description, className = '', children }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1.5 text-center px-6 py-12 ${className}`}>
      {children}
      <div className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">{title}</div>
      {description && (
        <div className="text-sm text-[var(--text-tertiary)] max-w-xs leading-snug">{description}</div>
      )}
    </div>
  )
}
