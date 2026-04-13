import { render, screen } from '@testing-library/react'
import Sidebar from '@/components/Sidebar'

describe('Sidebar', () => {
  it('renders all section group labels', () => {
    render(<Sidebar />)
    expect(screen.getByText('On this page')).toBeInTheDocument()
    expect(screen.getByText('Paths')).toBeInTheDocument()
    expect(screen.getByText('Stack')).toBeInTheDocument()
    expect(screen.getByText('Build')).toBeInTheDocument()
    expect(screen.getByText('Other')).toBeInTheDocument()
  })

  it('renders sidebar anchor links', () => {
    render(<Sidebar />)
    expect(screen.getByRole('link', { name: 'Quick Start' })).toHaveAttribute('href', '#quick-start')
    expect(screen.getByRole('link', { name: 'Path A — TypeScript' })).toHaveAttribute('href', '#path-a')
    expect(screen.getByRole('link', { name: 'Portfolio Projects' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'AI in Dev' })).toHaveAttribute('href', '#ai')
  })
})
