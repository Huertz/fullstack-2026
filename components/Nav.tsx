export default function Nav() {
  return (
    <nav className="bg-github-surface border-b border-github-border h-[52px] flex items-center justify-between px-6 sticky top-0 z-50">
      <a href="#hero" className="font-bold text-[15px] text-github-text hover:text-white">
        FullStack <span className="text-github-accent">2026</span>
      </a>
      <div className="flex gap-1">
        {[
          { label: 'Stack', href: '#stack' },
          { label: 'Paths', href: '#paths' },
          { label: 'Projects', href: '#projects' },
          { label: 'AI', href: '#ai' },
        ].map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className="text-github-muted text-[12px] px-3 py-1.5 rounded hover:text-github-text transition-colors"
          >
            {label}
          </a>
        ))}
      </div>
      <a
        href="#hero"
        className="bg-github-green hover:bg-github-green-hover text-white px-4 py-1.5 rounded-md text-[12px] font-semibold border border-github-green-hover transition-colors"
      >
        Get Started
      </a>
    </nav>
  )
}
