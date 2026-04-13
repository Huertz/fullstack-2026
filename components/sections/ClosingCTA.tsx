export default function ClosingCTA() {
  return (
    <section id="starter-stack" className="mb-12">
      <div className="bg-gradient-to-br from-[#1b2a3b] to-github-surface border border-github-accent/20 rounded-xl p-8 text-center">
        <h2 className="text-[20px] font-bold mb-2">Ready to Start?</h2>
        <p className="text-github-muted text-[13px] mb-6">Choose your path and ship your first project.</p>
        <div className="flex gap-3 justify-center flex-wrap">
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
      </div>
    </section>
  )
}
