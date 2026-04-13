const BULLETS = [
  'Learn modern fundamentals: TypeScript, HTTP, SQL, auth, deployment',
  'Pick Path A (TypeScript end-to-end) or Path B (TS + Python backend)',
  'Build 2–3 serious projects with tests, deployment, and documentation',
  'Use AI as an accelerator, not a replacement for understanding',
]

export default function QuickStart() {
  return (
    <section id="quick-start" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">Quick Start</h2>
      <p className="text-github-muted text-[12px] mb-5">If you only read one section, read this.</p>
      <div className="bg-github-surface border border-github-border border-l-[3px] border-l-github-accent rounded-r-md pl-5 pr-4 py-4">
        <p className="text-github-accent text-[11px] font-bold uppercase tracking-wider mb-2">The short version</p>
        <ul className="text-github-subtle text-[13px] list-disc pl-4 space-y-1">
          {BULLETS.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
    </section>
  )
}
