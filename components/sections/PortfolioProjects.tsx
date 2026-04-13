const PROJECTS = [
  {
    num: '1',
    name: 'SaaS Starter',
    desc: 'Multi-tenant architecture, auth, role-based access, billing, audit logs.',
    tags: ['Must-Have', 'Auth', 'Billing', 'Multi-tenant'],
    highlight: true,
  },
  {
    num: '2',
    name: 'E-commerce or Marketplace',
    desc: 'Catalog, cart, checkout, admin dashboard, search, caching, order lifecycle.',
    tags: ['Search', 'Caching', 'Admin'],
    highlight: false,
  },
  {
    num: '3',
    name: 'AI-Powered Workflow Tool',
    desc: 'AI integrated into a real workflow with human-in-the-loop, prompt versioning, and cost guardrails.',
    tags: ['LLM', 'Evals', 'Retrieval'],
    highlight: false,
  },
  {
    num: '4',
    name: 'Realtime Collaboration App',
    desc: 'Realtime presence, optimistic UI, background jobs, permission boundaries.',
    tags: ['WebSockets', 'Optimistic UI', 'Jobs'],
    highlight: false,
  },
]

export default function PortfolioProjects() {
  return (
    <section id="projects" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">Portfolio Projects That Get Interviews</h2>
      <p className="text-github-muted text-[12px] mb-5">Build fewer projects, but make them deep and production-like.</p>
      <div className="flex flex-col gap-3">
        {PROJECTS.map(({ num, name, desc, tags, highlight }) => (
          <div key={num} className="bg-github-surface border border-github-border rounded-lg p-4 flex gap-3.5 items-start">
            <div className="bg-github-border-muted text-github-accent text-[12px] font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">
              {num}
            </div>
            <div>
              <p className="text-github-text text-[13px] font-semibold mb-1">{name}</p>
              <p className="text-github-muted text-[12px] mb-2">{desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded-full text-[11px] border ${
                      highlight && tag === 'Must-Have'
                        ? 'bg-[#1b2a3b] text-github-accent border-github-accent/20'
                        : 'bg-github-border-muted text-github-muted border-github-border'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
