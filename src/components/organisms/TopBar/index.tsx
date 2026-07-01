import { RotateCcw } from 'lucide-react'
import { StatusIndicator } from '@/components/molecules/StatusIndicator'
import { Badge } from '@/components/atoms/Badge'
import { IconButton } from '@/components/atoms/IconButton'
import type { VoiceState } from '@/types'

interface TopBarProps {
  state: VoiceState
  onReset: () => void
  title?: string
}

export function TopBar({ state, onReset, title = 'Voice Canvas' }: TopBarProps) {
  return (
    <header className="flex items-center justify-between gap-4 px-7 py-3.5 border-b border-[var(--border)] shrink-0">
      <div className="flex items-center gap-3.5 min-w-0">
        <h1 className="text-[15px] font-semibold tracking-tight m-0 whitespace-nowrap overflow-hidden text-ellipsis">
          {title}
        </h1>
        <StatusIndicator state={state} />
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Badge tone="neutral">GPT-4o · ElevenLabs</Badge>
        <IconButton icon={<RotateCcw />} label="New conversation" onClick={onReset} />
      </div>
    </header>
  )
}
