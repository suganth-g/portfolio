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
        duration: 4 + (i % 3) * 1.2,
        delay: i * 0.18,
      })),
    []
  )

  const roles = ['Software Engineer', 'Java Developer', 'Problem Solver']
  const nameText = 'Suganth Portfolio'

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 w-full h-screen bg-black flex flex-col items-center justify-center px-6 overflow-hidden select-none z-50"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Animated perspective grid */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, #222222 1px, transparent 1px), linear-gradient(to bottom, #222222 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
        initial={{ scale: 1.25, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.25 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      {/* Mouse-following white ambient spotlight */}
      <motion.div
        className="absolute w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          x: smoothX,
          y: smoothY,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 40%, transparent 70%)',
        }}
      />

      {/* Expanding white sonar pulse waves */}
      {[0, 1, 2].map((wave) => (
        <motion.div
          key={wave}
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/25 pointer-events-none"
          initial={{ scale: 0.4, opacity: 0.7 }}
          animate={{ scale: 2.4, opacity: 0 }}
          transition={{
            duration: 3,
            delay: wave * 0.9,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Floating white particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full pointer-events-none bg-white"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: 0, y: 24, scale: 0 }}
          animate={{
            opacity: [0, 0.9, 0.25, 0.85, 0],
            y: [24, -45],
            scale: [0, 1.2, 0.8, 1.3, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Floating code tokens */}
      {floatingTokens.map((item, idx) => (
        <motion.span
          key={idx}
          className="hidden sm:inline-block absolute font-mono text-[11px] text-[#444444] pointer-events-none"
          style={{ left: item.left, top: item.top }}
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: [0, 0.75, 0.25, 0.65, 0],
            y: [15, -25, 10],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.token}
        </motion.span>
      ))}

      {/* Triple-layer white orbital rings */}
      <motion.div
        className="absolute w-80 h-80 sm:w-[480px] sm:h-[480px] rounded-full border border-white/15 pointer-events-none"
        initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 0.75, rotate: 360 }}
        transition={{
          scale: { duration: 1.2, ease: 'easeOut' },
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
        }}
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/70" />
        <span className="absolute -bottom-1 left-1/4 -translate-x-1/2 w-2 h-2 rounded-full bg-white/70" />
        <span className="absolute -bottom-1 left-3/4 -translate-x-1/2 w-2 h-2 rounded-full bg-white/70" />
        <span className="absolute -bottom-1 right-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-white/70" />
        <span className="absolute top-1/2 right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-white/70" />
      </motion.div>

      <motion.div
        className="absolute w-64 h-64 sm:w-[390px] sm:h-[390px] rounded-full border border-dashed border-white/20 pointer-events-none"
        initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 0.8, rotate: -360 }}
        transition={{
          scale: { duration: 1.1, ease: 'easeOut' },
          rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
        }}
      >
        <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-white" />
      </motion.div>

      <motion.div
        className="absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full border border-white/20 pointer-events-none"
        initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 0.8, rotate: 360 }}
        transition={{
          scale: { duration: 1, ease: 'easeOut' },
          rotate: { duration: 11, repeat: Infinity, ease: 'linear' },
        }}
      />

      {/* Dual sweeping white laser scanlines */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none"
        initial={{ top: '10%', opacity: 0 }}
        animate={{ top: ['10%', '90%', '50%'], opacity: [0, 0.9, 0] }}
        transition={{ duration: 2.5, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/35 to-transparent pointer-events-none"
        initial={{ left: '15%', opacity: 0 }}
        animate={{ left: ['15%', '85%', '50%'], opacity: [0, 0.65, 0] }}
        transition={{ duration: 2.8, ease: 'easeInOut' }}
      />

      {/* 3D Tiltable Center HUD Frame */}
      <motion.div
        className="relative z-10 text-center max-w-2xl px-6 py-8 sm:px-12 sm:py-11 bg-black/50 backdrop-blur-[2px]"
        style={{ rotateX, rotateY }}
      >
        {/* Animated white HUD corner brackets */}
        <motion.span
          className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white"
          initial={{ opacity: 0, x: -20, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        />
        <motion.span
          className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white"
          initial={{ opacity: 0, x: 20, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        />
        <motion.span
          className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white"
          initial={{ opacity: 0, x: -20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        />
        <motion.span
          className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white"
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        />

        {/* Animated white equalizer bars + System Online */}
        <motion.div
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#333333] bg-[#0A0A0A] rounded-sm mb-5"
          initial={{ opacity: 0, scale: 0.8, y: -14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, type: 'spring' }}
        >
          <div className="flex items-end gap-0.5 h-3">
            {[0.4, 0.9, 0.6, 1].map((h, idx) => (
              <motion.span
                key={idx}
                className="w-0.5 bg-white rounded-full"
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
          <span className="text-[11px] font-mono uppercase tracking-widest text-white">
            System Online
          </span>
        </motion.div>

        {/* "Welcome to" */}
        <motion.div
          className="text-base sm:text-xl font-spacegrotesk text-[#B3B3B3] tracking-[0.25em] uppercase mb-2"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Welcome to
        </motion.div>

        {/* "Suganth Portfolio" 3D spring + continuous subtle wave */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight overflow-hidden py-1">
          {nameText.split('').map((char, i) => (
            <motion.span
              key={i}
              className={char === ' ' ? 'inline-block w-3' : 'inline-block'}
              initial={{ opacity: 0, y: 50, rotateX: -90, scale: 0.8 }}
              animate={{ opacity: 1, y: [0, -4, 0], rotateX: 0, scale: 1 }}
              transition={{
                opacity: { duration: 0.35, delay: 0.45 + i * 0.03 },
                rotateX: { type: 'spring', stiffness: 200, damping: 14, delay: 0.45 + i * 0.03 },
                scale: { type: 'spring', stiffness: 200, damping: 14, delay: 0.45 + i * 0.03 },
                y: {
                  duration: 1.6,
                  delay: 1.2 + i * 0.05,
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

        {/* Expanding white laser divider */}
        <div className="relative flex items-center justify-center my-5">
          <motion.div
            className="h-0.5 bg-gradient-to-r from-transparent via-white to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '260px', opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          />
          <motion.span
            className="absolute w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.6, 1], x: [-90, 90, 0] }}
            transition={{ duration: 1.2, delay: 1.1, ease: 'easeInOut' }}
          />
        </div>

        {/* Staggered role badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-3">
          {roles.map((role, idx) => (
            <motion.span
              key={role}
              className="px-3 py-1 border border-[#333333] bg-[#0A0A0A] text-[11px] sm:text-xs font-spacegrotesk text-white rounded-sm"
              initial={{ opacity: 0, y: 14, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ borderColor: '#ffffff', y: -2 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 16,
                delay: 1.3 + idx * 0.14,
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
              className={i === bootLines.length - 1 ? 'text-white' : 'text-[#999999]'}
            >
              {line}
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
          <div className="w-56 h-1 bg-[#161616] overflow-hidden relative rounded-full border border-[#222222]">
            <motion.div
              className="absolute top-0 left-0 h-full bg-white"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.8, delay: 1.5, ease: 'easeInOut' }}
            />
          </div>

          <motion.button
            onClick={onComplete}
            whileHover={{ scale: 1.06, borderColor: '#ffffff', backgroundColor: '#ffffff', color: '#000000' }}
            whileTap={{ scale: 0.95 }}
            animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 18px rgba(255,255,255,0.3)', '0 0 0px rgba(255,255,255,0)'] }}
            transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
            className="px-5 py-2 border border-white/40 bg-black text-white text-xs font-mono tracking-wider uppercase rounded-sm transition-colors"
          >
            Enter Portfolio &rarr;
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
