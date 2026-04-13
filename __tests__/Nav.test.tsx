import { render, screen } from '@testing-library/react'
import Nav from '@/components/Nav'

describe('Nav', () => {
  it('renders the logo text', () => {
    render(<Nav />)
    expect(screen.getByText('FullStack')).toBeInTheDocument()
    expect(screen.getByText('2026')).toBeInTheDocument()
  })

  it('renders all anchor links', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'Stack' })).toHaveAttribute('href', '#stack')
    expect(screen.getByRole('link', { name: 'Paths' })).toHaveAttribute('href', '#paths')
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'AI' })).toHaveAttribute('href', '#ai')
  })

  it('renders the Get Started CTA', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'Get Started' })).toHaveAttribute('href', '#hero')
  })
})
