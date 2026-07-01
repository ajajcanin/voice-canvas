import { cn } from '@/lib/cn'
import { Waveform } from '@/components/molecules/Waveform'
import { Composer } from '@/components/molecules/Composer'
import { StatusIndicator } from '@/components/molecules/StatusIndicator'
import type { VoiceState } from '@/types'

interface VoiceStageProps {
  state: VoiceState
  onSend: (text: string) => void
  onMic: () => void
  hasMic?: boolean
}

export function VoiceStage({ state, onSend, onMic, hasMic = false }: VoiceStageProps) {
  const active = state !== 'idle'
  const busy = state === 'thinking' || state === 'speaking'

  return (
    <div className="w-full max-w-2xl mx-auto px-6 pb-[22px] pt-2.5 flex flex-col gap-2.5 shrink-0">
      {/* Status */}
      <div
        className={cn(
          'overflow-hidden flex justify-center transition-[height,opacity] duration-200',
          active ? 'h-5 opacity-100' : 'h-0 opacity-0',
        )}
      >
        <StatusIndicator state={state} />
      </div>

      {/* Waveform */}
      <div className={cn('pointer-events-none transition-opacity duration-500', active ? 'opacity-100' : 'opacity-30')}>
        <Waveform state={state} bars={64} height={44} />
      </div>

      <Composer
        onSend={onSend}
        onMic={hasMic ? onMic : undefined}
        listening={state === 'listening'}
        disabled={busy}
      />

      <div className="flex justify-between gap-4 text-[11px] text-[var(--text-tertiary)] px-1.5">
        <span>
          {hasMic ? (
            <>
              Press <kbd className="font-mono text-[10px] border border-[var(--border-strong)] rounded px-[5px] py-px">Space</kbd> to talk
            </>
          ) : (
            'Voice input unavailable in this browser'
          )}
        </span>
        <span>Enter to send · Shift+Enter for new line</span>
      </div>
    </div>
  )
}
