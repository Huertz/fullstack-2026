import { render, screen } from '@testing-library/react'
import WhatToSkip from '@/components/sections/WhatToSkip'

describe('WhatToSkip', () => {
  it('renders all 6 skip items', () => {
    render(<WhatToSkip />)
    expect(screen.getByText(/vanilla DOM/i)).toBeInTheDocument()
    expect(screen.getByText(/jQuery/i)).toBeInTheDocument()
    expect(screen.getByText(/Legacy CSS frameworks/i)).toBeInTheDocument()
    expect(screen.getByText(/custom auth from scratch/i)).toBeInTheDocument()
    expect(screen.getByText(/tutorial-clone portfolios/i)).toBeInTheDocument()
    expect(screen.getByText(/AI output without tests/i)).toBeInTheDocument()
  })
})
