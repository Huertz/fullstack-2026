const GROUPS = [
  {
    id: 'stack-frontend',
    title: 'Frontend',
    items: ['React + TypeScript', 'Next.js App Router', 'Tailwind CSS', 'shadcn/ui', 'Zod for validation'],
  },
  {
    id: 'stack-backend',
    title: 'Backend / API',
    items: ['Node.js + TypeScript', 'Next.js Route Handlers', 'tRPC (optional)', 'NestJS for larger apps'],
  },
  {
    id: 'stack-database',
    title: 'Data Layer',
    items: ['PostgreSQL default DB', 'Prisma or Drizzle', 'Redis caching & queues'],
  },
  {
    id: 'stack-devops',
    title: 'Auth & DevOps',
    items: ['Clerk / Better Auth', 'GitHub Actions CI/CD', 'Vercel deployment', 'Sentry monitoring'],
  },
]

export default function ModernStack() {
  return (
    <section id="stack" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">Modern Stack to Focus On</h2>
      <p className="text-github-muted text-[12px] mb-5">High ROI tools with strong market demand.</p>
      <div className="grid grid-cols-2 gap-3">
        {GROUPS.map(({ id, title, items }) => (
          <div key={id} id={id} className="bg-github-surface border border-github-border rounded-md p-[14px]">
            <p className="text-github-accent text-[10px] font-bold uppercase tracking-widest mb-2">{title}</p>
            {items.map((item) => (
              <div key={item} className="text-github-subtle text-[12px] py-[3px] border-b border-github-border-muted last:border-0">
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
