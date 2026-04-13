import { render, screen } from '@testing-library/react'
import QuickStart from '@/components/sections/QuickStart'

describe('QuickStart', () => {
  it('renders the section heading', () => {
    render(<QuickStart />)
    expect(screen.getByRole('heading', { name: 'Quick Start' })).toBeInTheDocument()
  })

  it('renders all 4 bullet points', () => {
    render(<QuickStart />)
    expect(screen.getByText(/Learn modern fundamentals/i)).toBeInTheDocument()
    expect(screen.getByText(/Pick Path A/i)).toBeInTheDocument()
    expect(screen.getByText(/Build 2/i)).toBeInTheDocument()
    expect(screen.getByText(/Use AI as an accelerator/i)).toBeInTheDocument()
  })
})
