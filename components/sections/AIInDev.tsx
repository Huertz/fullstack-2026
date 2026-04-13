const USE_FOR = [
  'Scaffolding and rapid prototyping',
  'Reviewing edge cases and bugs',
  'Learning unfamiliar APIs quickly',
]

const DONT_USE_FOR = [
  'Replacing architectural reasoning',
  'Skipping tests and verification',
  'Blindly trusting generated code',
]

export default function AIInDev() {
  return (
    <section id="ai" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">AI in Full-Stack Development</h2>
      <p className="text-github-muted text-[12px] mb-5">Generate quickly, verify rigorously.</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-github-surface border border-github-border rounded-md p-[14px]">
          <p className="text-github-success text-[10px] font-bold uppercase tracking-widest mb-3">Use AI for</p>
          <ul className="space-y-1.5 list-none">
            {USE_FOR.map((item) => (
              <li key={item} className="text-github-subtle text-[12px] flex gap-2">
                <span className="text-github-success">✓</span>{item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-github-surface border border-github-border rounded-md p-[14px]">
          <p className="text-github-danger text-[10px] font-bold uppercase tracking-widest mb-3">{"Don't use AI for"}</p>
          <ul className="space-y-1.5 list-none">
            {DONT_USE_FOR.map((item) => (
              <li key={item} className="text-github-subtle text-[12px] flex gap-2">
                <span className="text-github-danger">✗</span>{item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
