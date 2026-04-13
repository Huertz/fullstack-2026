import { render, screen } from '@testing-library/react'
import Hero from '@/components/sections/Hero'

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Full-Stack Web Dev in 2026')
  })

  it('renders both CTA buttons', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /Start with Path A/i })).toHaveAttribute('href', '#path-a')
    expect(screen.getByRole('link', { name: /Start with Path B/i })).toHaveAttribute('href', '#path-b')
  })
})
