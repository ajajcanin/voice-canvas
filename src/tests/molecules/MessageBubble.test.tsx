import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MessageBubble } from '@/components/molecules/MessageBubble'

describe('MessageBubble', () => {
  it('renders message text', () => {
    render(<MessageBubble>Hello world</MessageBubble>)
    expect(screen.getByText('Hello world')).toBeDefined()
  })

  it('renders timestamp when provided', () => {
    render(<MessageBubble time="14:22">Hi</MessageBubble>)
    expect(screen.getByText('14:22')).toBeDefined()
  })

  it('omits timestamp when not provided', () => {
    const { container } = render(<MessageBubble>Hi</MessageBubble>)
    expect(container.querySelector('.vc-msg__meta')).toBeNull()
  })
})
