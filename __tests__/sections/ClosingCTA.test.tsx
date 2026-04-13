import { render, screen } from '@testing-library/react'
import ClosingCTA from '@/components/sections/ClosingCTA'

describe('ClosingCTA', () => {
  it('renders both CTA buttons', () => {
    render(<ClosingCTA />)
    expect(screen.getByRole('link', { name: /Start with Path A/i })).toHaveAttribute('href', '#path-a')
    expect(screen.getByRole('link', { name: /Start with Path B/i })).toHaveAttribute('href', '#path-b')
  })
})
