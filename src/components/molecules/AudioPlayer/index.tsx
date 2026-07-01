'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'

function fmt(sec: number) {
  if (!Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

interface AudioPlayerProps {
  src: string
  autoPlay?: boolean
  onEnded?: () => void
  className?: string
}

export function AudioPlayer({ src, autoPlay = false, onEnded, className = '' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [pos, setPos] = useState(0)

  useEffect(() => {
    const audio = new Audio(src)
    audioRef.current = audio
    audio.onloadedmetadata = () => setDuration(audio.duration)
    audio.ontimeupdate = () => setPos(audio.currentTime)
    audio.onplay = () => setPlaying(true)
    audio.onpause = () => setPlaying(false)
    audio.onended = () => {
      setPlaying(false)
      onEnded?.()
    }
    if (autoPlay) audio.play().catch(() => setPlaying(false))
    return () => {
      audio.pause()
      audio.src = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  const pct = duration > 0 ? Math.min(100, (pos / duration) * 100) : 0

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.ended || pos >= duration) audio.currentTime = 0
    if (playing) audio.pause()
    else audio.play().catch(() => {})
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current
    if (!audio || !duration) return
    const r = e.currentTarget.getBoundingClientRect()
    audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * duration
  }

  return (
    <div className={`flex items-center gap-3 w-full ${className}`}>
      <button
        className="shrink-0 size-[34px] rounded-full grid place-items-center bg-[var(--text-primary)] text-[var(--text-inverse)] border-none cursor-pointer transition-opacity duration-150 hover:opacity-85 active:scale-[0.92] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={toggle}
      >
        {playing ? <Pause size={14} fill="currentColor" strokeWidth={0} /> : <Play size={14} fill="currentColor" strokeWidth={0} />}
      </button>
      <div
        className="relative flex-1 h-1 rounded-full bg-[var(--border)] cursor-pointer"
        role="slider"
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onClick={seek}
      >
        <div
          className="absolute left-0 top-0 bottom-0 rounded-full bg-[var(--accent)] transition-[width] duration-[90ms] linear"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="shrink-0 font-mono text-xs text-[var(--text-secondary)] tabular-nums min-w-[38px] text-right">
        {fmt(playing || pos > 0 ? pos : duration)}
      </span>
    </div>
  )
}
