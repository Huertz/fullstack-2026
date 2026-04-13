const SKIP_ITEMS = [
  'Months of vanilla DOM work before modern React patterns',
  'jQuery-first curricula',
  'Legacy CSS frameworks as your main styling strategy',
  'Building custom auth from scratch too early',
  'Pure tutorial-clone portfolios with no production concerns',
  'Using AI output without tests, logs, and verification',
]

export default function WhatToSkip() {
  return (
    <section id="skip" className="mb-12 pb-12 border-b border-github-border-muted">
      <h2 className="text-[20px] font-bold mb-1">What to Skip</h2>
      <p className="text-github-muted text-[12px] mb-5">High time-wasters in 2026.</p>
      <div className="flex flex-col gap-1.5">
        {SKIP_ITEMS.map((item) => (
          <div key={item} className="bg-github-surface border border-github-border rounded-md px-4 py-2 flex items-center gap-3 text-github-muted text-[12px]">
            <span className="text-github-danger font-bold text-[14px]">✗</span>
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
