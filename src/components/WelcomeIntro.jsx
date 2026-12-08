import React, { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const codeTokens = ['{ }', '</>', '=>', '[ ]', '0x1A', 'Java', 'React', 'DSA', 'Node', '∞']
const bootLines = [
  '> Initializing runtime environment...',
  '> Loading Core Java & React modules...',
  '> Mounting portfolio components... OK',
]

export default function WelcomeIntro({ onComplete }) {
  const [bootStep, setBootStep] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 })
  const rotateX = useTransform(smoothY, [-300, 300], [6, -6])
  const rotateY = useTransform(smoothX, [-300, 300], [-6, 6])

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 4500)
    return () => clearTimeout(timer)
  }, [onComplete])

  useEffect(() => {
    const t1 = setTimeout(() => setBootStep(1), 450)
    const t2 = setTimeout(() => setBootStep(2), 1100)
    const t3 = setTimeout(() => setBootStep(3), 1750)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 94 + 3}%`,
        top: `${(i * 29 + 9) % 88 + 6}%`,
        size: i % 3 === 0 ? 4 : 2,
        duration: 2 + (i % 4) * 0.55,
        delay: (i % 6) * 0.14,
      })),
    []
  )

  const floatingTokens = useMemo(
    () =>
      codeTokens.map((token, i) => ({
        token,
        left: `${(i * 11 + 8) % 86 + 7}%`,
        top: `${(i * 17 + 12) % 78 + 10}%`,
        duration: 4 + (i % 4) * 1.2,
        delay: i * 0.18,
      })),
    []
  )

  const roles = ['Java Developer', 'Problem Solver']
  const nameText = 'Suganth Portfolio'

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 w-full h-screen bg-white flex flex-col items-center justify-center px-6 overflow-hidden select-none z-50"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 3D Tiltable Center HUD Frame */}
      <motion.div
        className="relative z-10 text-center max-w-2xl px-6 py-8 sm:px-12 sm:py-11 bg-white/50 backdrop-blur-[2px]"
        style={{ rotateX, rotateY }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Animated HUD corner brackets */}
        <motion.span
          className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#111111]/40"
          initial={{ opacity: 0, x: -20, y: -20 }}
          animate={{ opacity: 1, x: [0, -4, 0], y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#111111]/40"
          initial={{ opacity: 0, x: 20, y: -20 }}
          animate={{ opacity: 1, x: [0, 4, 0], y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#111111]/40"
          initial={{ opacity: 0, x: -20, y: 20 }}
          animate={{ opacity: 1, x: [0, -4, 0], y: [0, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#111111]/40"
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: [0, 4, 0], y: [0, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Animated equalizer bars + System Online */}
        <motion.div
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#D1D5DB] bg-[#F8F9FA] rounded-sm mb-5"
          initial={{ opacity: 0, scale: 0.8, y: -14 }}
          animate={{ opacity: 1, scale: [1, 1.03, 1], y: 0 }}
          transition={{
            opacity: { duration: 0.45, delay: 0.15 },
            y: { duration: 0.45, delay: 0.15, type: 'spring' },
            scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-emerald-500"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <div className="flex items-end gap-0.5 h-3">
            {[0.4, 0.9, 0.6, 1].map((h, idx) => (
              <motion.span
                key={idx}
                className="w-0.5 bg-blue-600 rounded-full"
                animate={{ height: ['25%', `${h * 100}%`, '30%'] }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#111111]">
            System Online
          </span>
        </motion.div>

        {/* "Welcome to" */}
        <motion.div
          className="text-base sm:text-xl font-spacegrotesk text-[#555555] uppercase mb-2"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)', letterSpacing: '0.25em' }}
          animate={{
            opacity: [0.7, 1, 0.7],
            y: 0,
            filter: 'blur(0px)',
            letterSpacing: ['0.25em', '0.36em', '0.25em'],
          }}
          transition={{
            y: { duration: 0.6, delay: 0.3 },
            filter: { duration: 0.6, delay: 0.3 },
            opacity: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
            letterSpacing: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          Welcome to
        </motion.div>

        {/* "Suganth Portfolio" 3D spring + continuous subtle wave */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#111111] tracking-tight overflow-hidden py-1">
          {nameText.split('').map((char, i) => (
            <motion.span
              key={i}
              className={char === ' ' ? 'inline-block w-3' : 'inline-block'}
              initial={{ opacity: 0, y: 50, rotateX: -90, scale: 0.8 }}
              animate={{ opacity: 1, y: [0, -8, 0], rotateZ: [-2, 2, -2], rotateX: 0, scale: 1 }}
              transition={{
                opacity: { duration: 0.35, delay: 0.45 + i * 0.03 },
                rotateX: { type: 'spring', stiffness: 200, damping: 14, delay: 0.45 + i * 0.03 },
                scale: { type: 'spring', stiffness: 200, damping: 14, delay: 0.45 + i * 0.03 },
                y: {
                  duration: 1.3,
                  delay: 1.0 + i * 0.06,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                },
                rotateZ: {
                  duration: 1.6,
                  delay: 1.0 + i * 0.06,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Expanding blue laser divider */}
        <div className="relative flex items-center justify-center my-5">
          <motion.div
            className="h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '260px', opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          />
          <motion.span
            className="absolute w-2.5 h-2.5 rounded-full bg-blue-600 shadow-[0_0_14px_rgba(37,99,235,0.7)]"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.4, 1], x: [-100, 100, -100] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Staggered role badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-3">
          {roles.map((role, idx) => (
            <motion.span
              key={role}
              className="px-3 py-1 border border-[#D1D5DB] bg-[#F8F9FA] text-[11px] sm:text-xs font-spacegrotesk text-[#111111] rounded-sm"
              initial={{ opacity: 0, y: 14, scale: 0.85 }}
              animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
              whileHover={{ borderColor: '#2563eb', y: -5, scale: 1.05 }}
              transition={{
                opacity: { duration: 0.35, delay: 1.3 + idx * 0.14 },
                scale: { type: 'spring', stiffness: 220, damping: 16, delay: 1.3 + idx * 0.14 },
                y: {
                  duration: 2.2,
                  delay: 1.6 + idx * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              {role}
            </motion.span>
          ))}
        </div>

        {/* Live boot log */}
        <div className="mt-5 space-y-1 text-[11px] font-mono min-h-[48px]">
          {bootLines.slice(0, bootStep).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={i === bootLines.length - 1 ? 'text-[#111111]' : 'text-[#999999]'}
            >
              {line}
              {i === bootStep - 1 && (
                <motion.span
                  className="inline-block w-1.5 h-3 bg-blue-600 ml-1 align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress bar + Animated Enter Button */}
        <motion.div
          className="mt-6 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.5 }}
        >
          <div className="w-56 h-1.5 bg-[#E5E7EB] overflow-hidden relative rounded-full">
            <motion.div
              className="absolute top-0 left-0 h-full bg-blue-600 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.8, delay: 1.5, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute top-0 h-full w-14 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              animate={{ left: ['-25%', '115%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <motion.button
            onClick={onComplete}
            whileHover={{ scale: 1.08, backgroundColor: '#111111', color: '#ffffff' }}
            whileTap={{ scale: 0.95 }}
            animate={{
              scale: [1, 1.03, 1],
              boxShadow: [
                '0 0 0px rgba(37,99,235,0)',
                '0 0 22px rgba(37,99,235,0.35)',
                '0 0 0px rgba(37,99,235,0)',
              ],
            }}
            transition={{
              scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
              boxShadow: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="px-5 py-2 border border-[#D1D5DB] bg-white text-[#111111] text-xs font-mono tracking-wider uppercase rounded-sm transition-colors inline-flex items-center gap-2"
          >
            <span>Enter Portfolio</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              &rarr;
            </motion.span>
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
