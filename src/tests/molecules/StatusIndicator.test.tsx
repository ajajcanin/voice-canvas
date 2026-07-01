import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { StatusIndicator } from '@/components/molecules/StatusIndicator'
import type { VoiceState } from '@/types'

describe('StatusIndicator', () => {
  const states: VoiceState[] = ['idle', 'listening', 'transcribing', 'thinking', 'speaking']

  it.each(states)('renders correct label for state: %s', (state) => {
    render(<StatusIndicator state={state} />)
    const labels: Record<VoiceState, string> = {
      idle: 'Ready',
      listening: 'Listening',
      transcribing: 'Transcribing',
      thinking: 'Thinking',
      speaking: 'Speaking',
    }
    expect(screen.getByText(labels[state])).toBeDefined()
  })

  it('accepts a custom label', () => {
    render(<StatusIndicator state="idle" label="Waiting" />)
    expect(screen.getByText('Waiting')).toBeDefined()
  })

  it('shows accent color class when listening', () => {
    const { container } = render(<StatusIndicator state="listening" />)
    const el = container.firstChild as HTMLElement
    expect(el.className).toContain('text-[var(--accent)]')
  })
})
