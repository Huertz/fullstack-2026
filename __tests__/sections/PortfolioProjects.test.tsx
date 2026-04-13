import { render, screen } from '@testing-library/react'
import PortfolioProjects from '@/components/sections/PortfolioProjects'

describe('PortfolioProjects', () => {
  it('renders all 4 project names', () => {
    render(<PortfolioProjects />)
    expect(screen.getByText('SaaS Starter')).toBeInTheDocument()
    expect(screen.getByText('E-commerce or Marketplace')).toBeInTheDocument()
    expect(screen.getByText('AI-Powered Workflow Tool')).toBeInTheDocument()
    expect(screen.getByText('Realtime Collaboration App')).toBeInTheDocument()
  })
})
