import { render, screen } from '@testing-library/react'
import WhatIsFullStack from '@/components/sections/WhatIsFullStack'

describe('WhatIsFullStack', () => {
  it('renders the section heading', () => {
    render(<WhatIsFullStack />)
    expect(screen.getByRole('heading', { name: /What Full-Stack Means/i })).toBeInTheDocument()
  })

  it('renders all 6 delivery chain layers', () => {
    render(<WhatIsFullStack />)
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Backend / API')).toBeInTheDocument()
    expect(screen.getByText('Database')).toBeInTheDocument()
    expect(screen.getByText('Infrastructure')).toBeInTheDocument()
    expect(screen.getByText('AI Layer')).toBeInTheDocument()
    expect(screen.getByText('Quality')).toBeInTheDocument()
  })
})
