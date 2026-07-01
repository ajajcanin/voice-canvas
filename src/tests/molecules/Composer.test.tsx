import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Composer } from '@/components/molecules/Composer'

describe('Composer', () => {
  it('calls onSend with trimmed text on Enter', () => {
    const onSend = vi.fn()
    render(<Composer onSend={onSend} />)
    const ta = screen.getByRole('textbox')
    fireEvent.change(ta, { target: { value: '  Hello  ' } })
    fireEvent.keyDown(ta, { key: 'Enter', code: 'Enter', shiftKey: false })
    expect(onSend).toHaveBeenCalledWith('Hello')
  })

  it('does not send on Shift+Enter', () => {
    const onSend = vi.fn()
    render(<Composer onSend={onSend} />)
    const ta = screen.getByRole('textbox')
    fireEvent.change(ta, { target: { value: 'Hello' } })
    fireEvent.keyDown(ta, { key: 'Enter', code: 'Enter', shiftKey: true })
    expect(onSend).not.toHaveBeenCalled()
  })

  it('clears textarea after send', () => {
    render(<Composer onSend={vi.fn()} />)
    const ta = screen.getByRole('textbox') as HTMLTextAreaElement
    fireEvent.change(ta, { target: { value: 'Hi' } })
    fireEvent.keyDown(ta, { key: 'Enter', code: 'Enter', shiftKey: false })
    expect(ta.value).toBe('')
  })

  it('send button is disabled when input is empty', () => {
    render(<Composer onSend={vi.fn()} />)
    const btn = screen.getByRole('button', { name: 'Send' })
    expect(btn).toHaveProperty('disabled', true)
  })

  it('shows mic button when onMic is provided', () => {
    render(<Composer onSend={vi.fn()} onMic={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Start voice' })).toBeDefined()
  })
})
