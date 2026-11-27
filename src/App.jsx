import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import LeftSidebar from './components/LeftSidebar'
import RightSidebar from './components/RightSidebar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function MainLayout() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      className="flex flex-col text-white min-h-screen w-full bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Navbar onNavigate={scrollTo} />

      <LeftSidebar />
      <RightSidebar show={true} />

      <main className="w-full flex-1 px-4 sm:px-8 md:px-16">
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
  const [loading, setLoading] = useState(true)

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" onDone={() => setLoading(false)} />
      ) : (
        <MainLayout key="main" />
      )}
    </AnimatePresence>
  )
}
