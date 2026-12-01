import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HomeSection } from './components/sections/HomeSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { NAV_ITEMS } from './data/portfolioData'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

/**
 * Root single-page portfolio application.
 * Combines sticky section-aware navigation with all five editorial sections
 * and accessible skip-to-content support.
 */
export default function App() {
  const { activeId, scrollToSection } = useActiveSection(SECTION_IDS)

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#1E1918]">
      {/* Accessible skip link for keyboard and screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#7D0A1E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FBF7F0] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar activeId={activeId} onNavigate={scrollToSection} />

      <main id="main-content">
        <HomeSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  )
}
