import { render, screen } from '@testing-library/react'
import AIInDev from '@/components/sections/AIInDev'

describe('AIInDev', () => {
  it("renders Use for and Don't use for columns", () => {
    render(<AIInDev />)
    expect(screen.getByText('Use AI for')).toBeInTheDocument()
    expect(screen.getByText("Don't use AI for")).toBeInTheDocument()
  })

  it('renders the rule tagline', () => {
    render(<AIInDev />)
    expect(screen.getByText(/Generate quickly, verify rigorously/i)).toBeInTheDocument()
  })
})
