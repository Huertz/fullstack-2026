import Nav from '@/components/Nav'
import Sidebar from '@/components/Sidebar'
import Hero from '@/components/sections/Hero'
import QuickStart from '@/components/sections/QuickStart'
import WhatIsFullStack from '@/components/sections/WhatIsFullStack'
import LearningPaths from '@/components/sections/LearningPaths'
import ModernStack from '@/components/sections/ModernStack'
import WhatToSkip from '@/components/sections/WhatToSkip'
import PortfolioProjects from '@/components/sections/PortfolioProjects'
import AIInDev from '@/components/sections/AIInDev'
import ClosingCTA from '@/components/sections/ClosingCTA'

export default function Page() {
  return (
    <>
      <Nav />
      <div className="flex max-w-[1100px] mx-auto px-6">
        <Sidebar />
        <main className="flex-1 min-w-0 px-10 py-10 pb-20 border-l border-github-border-muted">
          <Hero />
          <QuickStart />
          <WhatIsFullStack />
          <LearningPaths />
          <ModernStack />
          <WhatToSkip />
          <PortfolioProjects />
          <AIInDev />
          <ClosingCTA />
        </main>
      </div>
    </>
  )
}
