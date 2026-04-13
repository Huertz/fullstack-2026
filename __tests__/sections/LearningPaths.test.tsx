import { render, screen } from '@testing-library/react'
import LearningPaths from '@/components/sections/LearningPaths'

describe('LearningPaths', () => {
  it('renders the section heading', () => {
    render(<LearningPaths />)
    expect(screen.getByRole('heading', { name: 'Two Learning Paths' })).toBeInTheDocument()
  })

  it('renders both path headings', () => {
    render(<LearningPaths />)
    expect(screen.getByText('TypeScript End-to-End')).toBeInTheDocument()
    expect(screen.getByText('TypeScript + Python')).toBeInTheDocument()
  })

  it('marks Path A as recommended', () => {
    render(<LearningPaths />)
    expect(screen.getByText('Path A — Recommended')).toBeInTheDocument()
  })

  it('renders key tech tags', () => {
    render(<LearningPaths />)
    expect(screen.getAllByText('Next.js').length).toBeGreaterThan(0)
    expect(screen.getByText('FastAPI')).toBeInTheDocument()
  })
})
