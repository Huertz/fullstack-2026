import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Full-Stack Web Dev in 2026',
  description: 'A practical refresher for beginners and returning developers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-github-dark">
      <body>{children}</body>
    </html>
  )
}
