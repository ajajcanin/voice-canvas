'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'
import type { VoiceState } from '@/types'

const BAR_COLOR: Record<VoiceState, string> = {
  idle: 'var(--text-tertiary)',
  listening: 'var(--accent)',
  transcribing: 'var(--accent)',
  thinking: 'var(--text-secondary)',
  speaking: 'var(--accent)',
}

interface WaveformProps {
  state?: VoiceState
  bars?: number
  height?: number
  className?: string
}

export function Waveform({ state = 'idle', bars = 48, height = 72, className = '' }: WaveformProps) {
  const ref = useRef<HTMLDivElement>(null)
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const barEls = Array.from(el.children) as HTMLElement[]
    const n = barEls.length
    const center = (n - 1) / 2
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      for (let i = 0; i < n; i++) {
        const dist = Math.abs(i - center) / center
        barEls[i].style.transform = `scaleY(${(0.18 + 0.5 * Math.cos((dist * Math.PI) / 2)).toFixed(3)})`
      }
      return
    }

    const heights = new Array(n).fill(0.12)
    const seeds = barEls.map(() => Math.random() * 1000)
    let t = 0
    let raf: number

    function frame() {
      t += 0.016
      const s = stateRef.current
      const color = BAR_COLOR[s]
      for (let i = 0; i < n; i++) {
        const dist = Math.abs(i - center) / center
        const env = 0.35 + 0.65 * Math.cos((dist * Math.PI) / 2)
        let tgt: number
        if (s === 'listening') {
          const noise = (Math.sin(t * 7 + seeds[i]) + Math.sin(t * 11.3 + seeds[i] * 1.7)) * 0.5
          tgt = 0.16 + env * (0.42 + 0.42 * Math.abs(noise))
        } else if (s === 'speaking') {
          tgt = 0.16 + env * (0.38 + 0.4 * Math.abs(Math.sin(t * 5 + seeds[i] * 0.3) + 0.4 * Math.sin(t * 9)))
        } else if (s === 'thinking') {
          const pos = (Math.sin(t * 1.5) * 0.5 + 0.5) * (n - 1)
          tgt = 0.1 + 0.5 * Math.exp(-Math.pow(i - pos, 2) / (2 * Math.pow(n * 0.13, 2)))
        } else if (s === 'transcribing') {
          const pos = ((t * 0.95) % 1.3) * (n - 1)
          tgt =
            0.1 +
            0.55 * Math.exp(-Math.pow(i - pos, 2) / (2 * Math.pow(n * 0.06, 2))) +
            0.03 * Math.sin(t * 3 + i)
        } else {
          tgt = 0.1 + 0.035 * Math.sin(t * 1.1 + i * 0.22)
        }
        tgt = Math.max(0.05, Math.min(1, tgt))
        const speed = s === 'listening' || s === 'speaking' ? 0.34 : 0.12
        heights[i] += (tgt - heights[i]) * speed
        barEls[i].style.transform = `scaleY(${heights[i].toFixed(3)})`
        barEls[i].style.background = color
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [bars])

  return (
    <div
      ref={ref}
      className={cn('flex items-center justify-center gap-[3px] w-full', className)}
      role="img"
      aria-label={`Voice ${state}`}
      style={{ height }}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="flex-1 max-w-[5px] min-w-[2px] h-full rounded-full bg-[var(--text-tertiary)]"
          style={{ transform: 'scaleY(0.12)', transformOrigin: 'center center' }}
        />
      ))}
    </div>
  )
}
