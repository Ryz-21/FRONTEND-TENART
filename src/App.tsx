import { useEffect, useState } from 'react'
import { FiStar } from 'react-icons/fi'
import './App.css'
import { Chapters } from './components/Chapters'
import { ContactFooter } from './components/ContactFooter'
import { HeroTenant } from './components/HeroTenant'
import { Navbar } from './components/Navbar'
import { Reveal } from './components/Reveal'
import { WhatsAppButton } from './components/WhatsAppButton'
import { ThemeProvider, useTheme } from './context/ThemeContext'

function Landing() {
  const { language, theme, copy, transitionPhase, changeLanguage, changeTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('inicio')
  const themeName = ['streetwear', 'luxury', 'minimal'][theme]
  useEffect(() => {
    const sections = ['inicio', 'producto', 'pagos', 'proceso', 'contacto'].map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target.id) setActiveSection(visible.target.id)
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4, 0.8] })
    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <main className={`landing locale-${language} theme-${themeName} language-${transitionPhase}`}>
      <Navbar copy={copy} language={language} activeSection={activeSection} onLanguageChange={changeLanguage} />
      <Reveal className="hero-reveal">
        <HeroTenant copy={copy} index={theme} onThemeChange={changeTheme} />
      </Reveal>
      <section className="marquee">
        <span>NO MÁS TIENDAS IGUALES</span><FiStar /><span>HECHA PARA TU MARCA</span>
        <FiStar /><span>VENDE CON INTENCIÓN</span>
      </section>
      <Chapters copy={copy} language={language} />
      <Reveal className="scroll-contact"><ContactFooter copy={copy} /></Reveal>
      <WhatsAppButton contact={copy.contact} />
    </main>
  )
}
function App() { return <ThemeProvider><Landing /></ThemeProvider> }
export default App
