import React, { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import Loader from './components/Loader'
import WelcomeIntro from './components/WelcomeIntro'
import BackgroundFX from './components/BackgroundFX'
import Navbar from './components/Navbar'
import LeftSidebar from './components/LeftSidebar'
import RightSidebar from './components/RightSidebar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function MainLayout() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      className="relative flex flex-col text-white min-h-screen w-full bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <BackgroundFX />

      {/* Top white scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar onNavigate={scrollTo} />

      <LeftSidebar />
      <RightSidebar show={true} />

      <main className="relative z-10 w-full flex-1 px-4 sm:px-8 md:px-16">
        <section id="home">
          <Hero />
        </section>

        <section id="experience" className="py-16 md:py-20">
          <Experience />
        </section>

        <section id="skills" className="py-16 md:py-20">
          <Skills />
        </section>

        <section id="projects" className="py-16 md:py-20">
          <Projects />
        </section>

        <section id="contact" className="pt-16 pb-10 md:pt-20">
          <Contact />
        </section>
      </main>
    </motion.div>
  )
}

export default function App() {
  const [stage, setStage] = useState('loader')

  return (
    <AnimatePresence mode="wait">
      {stage === 'loader' && (
        <Loader key="loader" onDone={() => setStage('welcome')} />
      )}
      {stage === 'welcome' && (
        <WelcomeIntro key="welcome" onComplete={() => setStage('main')} />
      )}
      {stage === 'main' && <MainLayout key="main" />}
    </AnimatePresence>
  )
}
