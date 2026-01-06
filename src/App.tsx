import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { WelcomeSection } from './components/WelcomeSection'
import { MeetDoctorSection } from './components/MeetDoctorSection'
import { ServicesSection } from './components/ServicesSection'
import { TechnologySection } from './components/TechnologySection'
import { SmilePlanSection } from './components/SmilePlanSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { InstagramSection } from './components/InstagramSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      {/* Skip to main content link */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded z-50"
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="content">
        <HeroSection />
        <WelcomeSection />
        <MeetDoctorSection />
        <ServicesSection />
        <TechnologySection />
        <SmilePlanSection />
        <TestimonialsSection />
        <InstagramSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
