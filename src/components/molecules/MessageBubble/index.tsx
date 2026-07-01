interface MessageBubbleProps {
  time?: string
  children: React.ReactNode
}

export function MessageBubble({ time, children }: MessageBubbleProps) {
  return (
    <div className="flex w-full justify-end">
      <div>
        <div className="max-w-[78%] px-[15px] py-[11px] text-base leading-snug text-[var(--text-primary)] bg-[var(--surface-sunken)] border border-[var(--border-subtle)] rounded-[var(--radius-2xl)] rounded-br-sm">
          {children}
        </div>
        {time && (
          <div className="mt-1.5 font-mono text-[10px] text-[var(--text-tertiary)] tabular-nums text-right">
            {time}
          </div>
        )}
      </div>
    </div>
  )
}
