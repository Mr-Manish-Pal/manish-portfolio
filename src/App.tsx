import { useState } from 'react'
import type { Project } from './data/content'
import { SignalProgressBar } from './components/SignalProgressBar'
import { MagneticReticle } from './components/MagneticReticle'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { MarqueeRule } from './components/MarqueeRule'
import { WorkSection } from './components/WorkSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { AchievementsSection } from './components/AchievementsSection'
import { ContactSection } from './components/ContactSection'
import { ProjectDossierModal } from './components/ProjectDossierModal'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="min-h-screen bg-[#F7ECEF] text-[#260D14] relative">
      <SignalProgressBar />
      <MagneticReticle />
      <Navbar />

      <main>
        <Hero />
        <MarqueeRule />
        <WorkSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <SkillsSection />
        <AchievementsSection />
      </main>

      <ContactSection />
      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
