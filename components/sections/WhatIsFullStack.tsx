const LAYERS = [
  { num: '1', name: 'Frontend', desc: 'UI, accessibility, responsiveness, performance' },
  { num: '2', name: 'Backend / API', desc: 'Business logic, auth, validation, security' },
  { num: '3', name: 'Database', desc: 'Schema design, queries, migrations, indexing' },
  { num: '4', name: 'Infrastructure', desc: 'Deployment, env vars, logs, monitoring' },
  { num: '5', name: 'AI Layer', desc: 'LLM integration, retrieval, guardrails' },
  { num: '6', name: 'Quality', desc: 'Testing, CI/CD, observability, maintainable code' },
]

export default function WhatIsFullStack() {
  return (
    <section id="what-is-fullstack" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">What Full-Stack Means in 2026</h2>
      <p className="text-github-muted text-[12px] mb-5">{"Full-stack is no longer just \"frontend + backend.\""}</p>
      <div className="flex flex-col gap-2">
        {LAYERS.map(({ num, name, desc }) => (
          <div key={num} className="bg-github-surface border border-github-border rounded-md px-4 py-2.5 flex items-center gap-3">
            <span className="text-github-accent text-[11px] font-bold w-[18px]">{num}</span>
            <span className="text-github-text text-[13px] font-semibold w-[110px]">{name}</span>
            <span className="text-github-muted text-[12px]">{desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
