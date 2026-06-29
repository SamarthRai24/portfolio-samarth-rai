import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Timeline from './components/Timeline'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import GitHub from './components/GitHub'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" />
      ) : (
        <div key="app" className="relative min-h-screen grid-bg">
          {/* Ambient glow effects */}
          <div className="radial-glow top-0 left-1/4 -translate-x-1/2" />
          <div className="radial-glow top-1/3 right-0 translate-x-1/4" />
          <div className="radial-glow bottom-1/4 left-0 -translate-x-1/4" />
          
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Timeline />
            <Achievements />
            <Certifications />
            <GitHub />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </AnimatePresence>
  )
}

export default App
