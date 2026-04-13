export default function Hero() {
  return (
    <section id="hero" className="mb-12 pb-10 border-b border-github-border-muted">
      <p className="text-github-accent text-[11px] font-semibold uppercase tracking-widest mb-3">
        Practical Guide
      </p>
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight mb-3">
        Full-Stack Web Dev{' '}
        <span className="text-github-accent">in 2026</span>
      </h1>
      <p className="text-github-muted text-[15px] max-w-xl mb-6">
        A practical refresher for beginners and returning developers. Combine fundamentals
        with modern tools, AI workflows, and production-ready habits.
      </p>
      <div className="flex gap-3 flex-wrap">
        <a
          href="#path-a"
          className="bg-github-green hover:bg-github-green-hover text-white px-[18px] py-2 rounded-md text-[13px] font-semibold border border-github-green-hover transition-colors"
        >
          Start with Path A →
        </a>
        <a
          href="#path-b"
          className="border border-github-border text-github-text hover:border-github-muted px-[18px] py-2 rounded-md text-[13px] font-semibold transition-colors"
        >
          Start with Path B →
        </a>
      </div>
    </section>
  )
}
