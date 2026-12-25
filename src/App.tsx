import { useState } from 'react'
import type { Project } from './data/content'
import { PreloaderCurtain } from './components/PreloaderCurtain'
import { ScrollTraceRail } from './components/ScrollTraceRail'
import { Navbar } from './components/Navbar'
import { HeroMonograph } from './components/HeroMonograph'
import { MarqueeRule } from './components/MarqueeRule'
import { AboutBenchStage } from './components/AboutBenchStage'
import { BuildsAtelier } from './components/BuildsAtelier'
import { ProjectDossierModal } from './components/ProjectDossierModal'
import { SkillsBench } from './components/SkillsBench'
import { AchievementsLedger } from './components/AchievementsLedger'
import { ContactColophon } from './components/ContactColophon'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="min-h-screen bg-[#120D0E] text-[#EFE6DC] relative">
      <div className="lab-grain" aria-hidden="true" />
      <PreloaderCurtain />
      <ScrollTraceRail />
      <Navbar />

      <main>
        <HeroMonograph />
        <MarqueeRule />
        <AboutBenchStage />
        <BuildsAtelier onSelectProject={setSelectedProject} />
        <SkillsBench />
        <AchievementsLedger />
      </main>

      <ContactColophon />
      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
