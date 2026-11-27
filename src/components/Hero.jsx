import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const roles = ['developer', 'Java developer', 'problem solver']

function DeveloperIllustration() {
  return (
    <svg
      viewBox="0 0 260 280"
      className="w-52 h-56 sm:w-60 sm:h-64 md:w-64 md:h-72 mx-auto select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Developer illustration"
    >
      {/* Shoulders / Hoodie */}
      <path
        d="M52 252C56 210 86 192 130 192C174 192 204 210 208 252"
        fill="#111111"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      {/* Inner T-shirt */}
      <path
        d="M96 196C106 218 154 218 164 196L154 252H106L96 196Z"
        fill="#FFFFFF"
      />
      <path
        d="M104 202C116 220 144 220 156 202"
        stroke="#000000"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Hoodie collar */}
      <path
        d="M84 198C92 216 106 232 114 252M176 198C168 216 154 232 146 252"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Neck */}
      <path
        d="M112 168V198C112 206 148 206 148 198V168H112Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3.5"
      />
      {/* Ears */}
      <path
        d="M78 122C70 122 68 138 76 144C79 146 82 146 84 144"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M182 122C190 122 192 138 184 144C181 146 178 146 176 144"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Face */}
      <path
        d="M82 104C82 78 102 64 130 64C158 64 178 78 178 104V136C178 162 158 182 130 182C102 182 82 162 82 136V104Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3.5"
      />
      {/* Hair */}
      <path
        d="M78 112C76 88 86 64 106 54C114 50 124 44 136 46C146 48 152 54 162 56C178 60 186 78 182 112C176 92 162 82 130 82C98 82 84 92 78 112Z"
        fill="#111111"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <path
        d="M94 60C102 44 124 38 144 42C158 45 168 54 172 64"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Eyebrows */}
      <path
        d="M98 106C104 102 114 102 120 106"
        stroke="#000000"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M140 106C146 102 156 102 162 106"
        stroke="#000000"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx="109" cy="118" r="4" fill="#000000" />
      <circle cx="151" cy="118" r="4" fill="#000000" />
      {/* Nose */}
      <path
        d="M130 116V134C130 137 126 139 124 138"
        stroke="#000000"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Subtle chin/beard shadow */}
      <path
        d="M84 142C86 164 104 182 130 182C156 182 174 164 176 142C170 158 154 170 130 170C106 170 90 158 84 142Z"
        fill="#111111"
      />
      <path
        d="M114 148C122 157 138 157 146 148Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 90)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1))
      }, 50)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <motion.div
      className="max-w-4xl mx-auto w-full px-4 sm:px-6 pt-16 pb-20 md:pt-24 md:pb-28"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-12">
        {/* Left Column */}
        <div className="w-full md:w-3/5 text-left">
          <motion.p variants={fadeUp} className="text-xs sm:text-sm text-[#B3B3B3] font-medium mb-2">
            Hi, my name is
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight leading-tight mb-2"
          >
            Suganth G
          </motion.h1>

          <motion.h2
            variants={fadeUp}
            className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-[#B3B3B3] mb-5 leading-snug"
          >
            I&apos;m a{' '}
            <span className="text-blue-500">
              {displayed}
            </span>
            <span className="text-blue-500 animate-pulse font-normal">|</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm sm:text-base text-[#B3B3B3] leading-relaxed max-w-lg mb-7"
          >
            Aspiring Software Engineer with strong foundations in Core Java and Data
            Structures &amp; Algorithms. Passionate about problem solving and writing
            optimized code.
          </motion.p>

          {/* Social Icons + Resume Button */}
          <motion.div variants={fadeUp} className="flex items-center gap-4">
            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/suganth--g/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-7 h-7 bg-white text-black rounded-sm flex items-center justify-center hover:opacity-85 transition-opacity"
            >
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/suganth--g"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-7 h-7 bg-white text-black rounded-sm flex items-center justify-center hover:opacity-85 transition-opacity"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:suagnthg73@gmail.com"
              aria-label="Email"
              className="w-7 h-7 bg-white text-black rounded-sm flex items-center justify-center hover:opacity-85 transition-opacity"
            >
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/Suganth_G_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#444444] bg-black text-white px-3.5 py-1 text-xs font-medium uppercase tracking-wider rounded-sm hover:border-white hover:bg-white hover:text-black transition-colors duration-200 ml-1"
            >
              Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Floating Profile Illustration with Orbital Halo */}
        <motion.div
          variants={fadeUp}
          className="w-full md:w-2/5 flex justify-center md:justify-end relative"
        >
          <div className="relative flex items-center justify-center">
            {/* Rotating dashed white orbital ring */}
            <motion.div
              className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-white/20 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white" />
            </motion.div>

            {/* Pulsing outer white ring */}
            <motion.div
              className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/10 pointer-events-none"
              animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <DeveloperIllustration />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Subtle animated scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="hidden md:flex justify-center mt-14"
      >
        <motion.button
          onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[11px] font-mono text-[#666666] hover:text-white tracking-widest uppercase transition-colors"
        >
          Scroll &darr;
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
