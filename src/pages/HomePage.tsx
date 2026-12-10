import { BuyTemplateButton } from '../components/BuyTemplateButton'
import { CredentialsSection } from '../components/CredentialsSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { Footer } from '../components/Footer'
import { GetInTouch } from '../components/GetInTouch'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { ImagesTicker } from '../components/ImagesTicker'
import { ImpactSection } from '../components/ImpactSection'
import { ProjectGrid } from '../components/ProjectGrid'
import ServicesSection from '../components/ServicesSection'
import { StarsBackground } from '../components/StarsBackground'
import { SpinRingStats } from '../components/ui/spin-ring-stats'

export function HomePage() {
  return (
    <div className="apollo-page">
      <StarsBackground />
      <Header />
      <Hero />
      <ImagesTicker />
      <div className="spacer-ticker-work" aria-hidden="true" />
      <ProjectGrid />
      <ServicesSection />
      <ExperienceSection />
      <CredentialsSection />
      <ImpactSection />
      <SpinRingStats />
      <div className="spacer-work-contact" aria-hidden="true" />
      <GetInTouch />
      <Footer />
      <BuyTemplateButton />
    </div>
  )
}
