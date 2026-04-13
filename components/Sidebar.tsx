const SIDEBAR_GROUPS = [
  {
    label: 'On this page',
    links: [
      { label: 'Quick Start', href: '#quick-start' },
      { label: 'What Full-Stack Means', href: '#what-is-fullstack' },
    ],
  },
  {
    label: 'Paths',
    links: [
      { label: 'Path A — TypeScript', href: '#path-a' },
      { label: 'Path B — Python', href: '#path-b' },
    ],
  },
  {
    label: 'Stack',
    links: [
      { label: 'Frontend', href: '#stack-frontend' },
      { label: 'Backend', href: '#stack-backend' },
      { label: 'Database', href: '#stack-database' },
      { label: 'Auth & DevOps', href: '#stack-devops' },
    ],
  },
  {
    label: 'Build',
    links: [
      { label: 'Portfolio Projects', href: '#projects' },
      { label: 'What to Skip', href: '#skip' },
    ],
  },
  {
    label: 'Other',
    links: [
      { label: 'Employer Checklist', href: '#employers' },
      { label: 'AI in Dev', href: '#ai' },
      { label: 'Starter Stack', href: '#starter-stack' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className="w-[220px] min-w-[220px] py-8 sticky top-[52px] h-[calc(100vh-52px)] overflow-y-auto">
      {SIDEBAR_GROUPS.map((group) => (
        <div key={group.label} className="mb-5">
          <div className="text-github-accent text-[10px] font-bold uppercase tracking-widest mb-2">
            {group.label}
          </div>
          {group.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-github-muted text-[12px] py-[3px] pl-3 border-l-2 border-transparent hover:text-github-text hover:border-github-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      ))}
    </aside>
  )
}
