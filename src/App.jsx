import { useCallback, useState } from 'react'
import Header from './components/layout/Header'
import SideNav from './components/layout/SideNav'
import Intro from './components/sections/Intro'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Contact from './components/sections/Contact'
import { useTheme } from './hooks/useTheme'
import styles from './App.module.css'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [navOpen, setNavOpen] = useState(false)
  const closeNav = useCallback(() => setNavOpen(false), [])
  const toggleNav = useCallback(() => setNavOpen((open) => !open), [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header navOpen={navOpen} onToggleNav={toggleNav} />
      <SideNav
        open={navOpen}
        onClose={closeNav}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main" className={styles.main}>
        <Intro />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
