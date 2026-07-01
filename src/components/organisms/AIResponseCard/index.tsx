'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Avatar } from '@/components/atoms/Avatar'
import { AudioPlayer } from '@/components/molecules/AudioPlayer'

interface AIResponseCardProps {
  name?: string
  model?: string
  text: string
  audioUrl?: string
  time?: string
  onSpeakEnded?: () => void
}

export function AIResponseCard({
  name = 'Voice Canvas',
  model = 'GPT-4o · ElevenLabs',
  text,
  audioUrl,
  time,
  onSpeakEnded,
}: AIResponseCardProps) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="group flex gap-3.5 w-full items-start">
      <Avatar ai />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-sm font-semibold text-[var(--text-primary)]">{name}</span>
          {model && <span className="font-mono text-[10px] text-[var(--text-tertiary)]">{model}</span>}
          {time && <span className="font-mono text-[10px] text-[var(--text-tertiary)]">· {time}</span>}
        </div>
        <p className="text-lg leading-normal text-[var(--text-primary)] tracking-[-0.005em] [text-wrap:pretty] m-0">
          {text}
        </p>
        {audioUrl && (
          <div className="mt-3.5 max-w-[340px]">
            <AudioPlayer src={audioUrl} autoPlay onEnded={onSpeakEnded} />
          </div>
        )}
        <div className="flex items-center gap-0.5 mt-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">
          <button
            className="size-[30px] rounded-md grid place-items-center bg-transparent border-none text-[var(--text-tertiary)] cursor-pointer transition-colors duration-150 hover:bg-[var(--surface-sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] [&_svg]:size-4"
            aria-label="Copy text"
            onClick={copy}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  )
}
