import { render, screen } from '@testing-library/react'
import ModernStack from '@/components/sections/ModernStack'

describe('ModernStack', () => {
  it('renders the section heading', () => {
    render(<ModernStack />)
    expect(screen.getByRole('heading', { name: /Modern Stack/i })).toBeInTheDocument()
  })

  it('renders all 4 group headings', () => {
    render(<ModernStack />)
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Backend / API')).toBeInTheDocument()
    expect(screen.getByText('Data Layer')).toBeInTheDocument()
    expect(screen.getByText('Auth & DevOps')).toBeInTheDocument()
  })

  it('renders key tech items', () => {
    render(<ModernStack />)
    expect(screen.getByText('React + TypeScript')).toBeInTheDocument()
    expect(screen.getByText('PostgreSQL default DB')).toBeInTheDocument()
    expect(screen.getByText('Clerk / Better Auth')).toBeInTheDocument()
  })
})
