import { useState, useEffect } from 'react'
import './styles.css'
import { THEMES } from './data.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import ThemeShowcase from './components/ThemeShowcase.jsx'
import Download from './components/Download.jsx'
import Privacy from './components/Privacy.jsx'
import Footer from './components/Footer.jsx'
import LegalDialog from './components/LegalDialog.jsx'

export default function App() {
  const [themeIndex, setThemeIndex] = useState(0)
  const [openDoc, setOpenDoc] = useState(null)

  // Apply the selected palette as CSS variables on <html>
  useEffect(() => {
    const [, bg, pri, prid, tx] = THEMES[themeIndex]
    const style = document.documentElement.style
    style.setProperty('--bg', bg)
    style.setProperty('--pri', pri)
    style.setProperty('--prid', prid)
    style.setProperty('--tx', tx)
  }, [themeIndex])

  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Features />
        <ThemeShowcase themeIndex={themeIndex} onChange={setThemeIndex} />
        <Download />
        <Privacy onOpen={setOpenDoc} />
      </main>
      <Footer onOpen={setOpenDoc} />
      <LegalDialog docKey={openDoc} onClose={() => setOpenDoc(null)} />
    </>
  )
}
