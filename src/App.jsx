import { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Internship from './components/Internship'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certificates from './components/Certificates'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useScrollReveal from './hooks/useScrollReveal'
import AuthProvider from './context/AuthContext'
import AdminApp from './admin/pages/AdminApp'
import { trackVisit } from './services/api'

export const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)

function Portfolio() {
  useScrollReveal()

  useEffect(() => {
    trackVisit().catch(() => {})
  }, [])

  return (
    <div className="bg-primary text-slate-200 font-sans">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Internship />
      <Projects />
      <Achievements />
      <Certificates />
      <CodingProfiles />
      <Contact />
      <Footer />
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const isAdmin = window.location.pathname.startsWith('/admin')

  useEffect(() => {
    document.documentElement.classList.toggle('light', !dark)
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <AuthProvider>
        {isAdmin ? <AdminApp /> : <Portfolio />}
      </AuthProvider>
    </ThemeContext.Provider>
  )
}
