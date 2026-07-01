import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { EmptyState } from '@/components/molecules/EmptyState'

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="What's on your mind?" />)
    expect(screen.getByText("What's on your mind?")).toBeDefined()
  })

  it('renders description when provided', () => {
    render(<EmptyState title="Hi" description="Start speaking to continue." />)
    expect(screen.getByText('Start speaking to continue.')).toBeDefined()
  })

  it('renders children above title', () => {
    const { container } = render(
      <EmptyState title="Hi">
        <button>Mic</button>
      </EmptyState>
    )
    const btn = container.querySelector('button')
    expect(btn).toBeTruthy()
  })
})
