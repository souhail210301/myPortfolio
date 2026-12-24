import { ThemeProvider } from './theme/ThemeContext'
import { ToastProvider } from './components/ToastProvider'
import Intro from './components/Intro'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectsEnhanced from './components/ProjectsEnhanced'
import Skills from './components/Skills'
import About from './components/About'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import RecruiterChatbot from './components/RecruiterChatbot'
import ScrollProgress from './components/ScrollProgress'

function AppContent() {
  return (
    <>
      <Intro />
      <ScrollProgress />

      <div className="min-h-screen bg-night text-sand flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] btn btn-primary"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <section id="home" className="pt-4 pb-16 sm:pb-24">
            <Hero />
          </section>

          <section id="projects" className="section">
            <ProjectsEnhanced />
          </section>

          <section id="skills" className="section">
            <Skills />
          </section>

          <section id="about" className="section">
            <About />
            <div id="timeline" className="mt-16 sm:mt-20">
              <Timeline />
            </div>
          </section>

          <section id="contact" className="section">
            <Contact />
          </section>
        </main>

        <Footer />
        <BackToTop />
        <RecruiterChatbot />
      </div>
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  )
}
