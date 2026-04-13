const PATH_A_TECH = ['Next.js', 'React', 'Prisma', 'PostgreSQL', 'Vercel']
const PATH_B_TECH = ['Next.js', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Celery']

export default function LearningPaths() {
  return (
    <section id="paths" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">Two Learning Paths</h2>
      <p className="text-github-muted text-[12px] mb-5">Both are valid and in demand. Pick one and commit.</p>
      <div className="grid grid-cols-2 gap-4">
        <div id="path-a" className="bg-[#1b2a3b] border border-github-accent/25 rounded-lg p-[18px]">
          <p className="text-github-accent text-[10px] font-bold uppercase tracking-widest mb-2">
            Path A — Recommended
          </p>
          <h3 className="text-github-text text-[14px] font-bold mb-1.5">TypeScript End-to-End</h3>
          <p className="text-github-muted text-[12px] mb-3">
            Fastest path to employability. One language across the full stack.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PATH_A_TECH.map((t) => (
              <span key={t} className="bg-[#1b2a3b] text-github-accent border border-github-accent/20 px-2 py-0.5 rounded-full text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div id="path-b" className="bg-github-surface border border-github-border rounded-lg p-[18px]">
          <p className="text-github-muted text-[10px] font-bold uppercase tracking-widest mb-2">
            Path B
          </p>
          <h3 className="text-github-text text-[14px] font-bold mb-1.5">TypeScript + Python</h3>
          <p className="text-github-muted text-[12px] mb-3">
            Great for AI-heavy and data-intensive backend work.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PATH_B_TECH.map((t) => (
              <span key={t} className="bg-github-border-muted text-github-muted border border-github-border px-2 py-0.5 rounded-full text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
