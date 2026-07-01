import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from '@/components/atoms/Badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>GPT-4o</Badge>)
    expect(screen.getByText('GPT-4o')).toBeDefined()
  })

  it('applies accent tone styles', () => {
    const { container } = render(<Badge tone="accent">Live</Badge>)
    const el = container.firstChild as HTMLElement
    expect(el.className).toContain('bg-[var(--accent-soft)]')
  })

  it('renders dot indicator when dot=true', () => {
    const { container } = render(<Badge dot>Active</Badge>)
    // dot is a sibling span inside the badge
    expect(container.querySelectorAll('span').length).toBeGreaterThan(0)
    const dot = container.querySelector('span[aria-hidden="true"]')
    expect(dot).toBeTruthy()
  })

  it('omits dot by default', () => {
    const { container } = render(<Badge>Idle</Badge>)
    expect(container.querySelector('span[aria-hidden="true"]')).toBeNull()
  })
})
