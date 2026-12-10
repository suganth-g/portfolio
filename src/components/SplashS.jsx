import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

const sideBars = [0, 1, 2, 3, 4, 5, 6]
const topBottomTicks = [0, 1, 2, 3, 4, 5, 6, 7, 8]

export default function SplashS({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2600)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      onClick={onComplete}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white cursor-pointer select-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.45 }}
    >
      {/* Diagonal sweeping light streaks */}
      <motion.div
        className="absolute -inset-1/2 bg-gradient-to-r from-transparent via-[#111111]/12 to-transparent rotate-45 pointer-events-none"
        animate={{ x: ['-60%', '60%'] }}
        transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -inset-1/2 bg-gradient-to-r from-transparent via-[#111111]/10 to-transparent -rotate-45 pointer-events-none"
        animate={{ x: ['60%', '-60%'] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top edge sweeping laser line + pulse ticks */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#111111] to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-2">
        {topBottomTicks.map((i) => (
          <motion.div
            key={`t-${i}`}
            className="w-1.5 rounded-full bg-[#111111]/70"
            animate={{ height: ['4px', '14px', '4px'], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Bottom edge sweeping laser line + pulse ticks */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#111111] to-transparent"
        initial={{ x: '100%' }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {topBottomTicks.map((i) => (
          <motion.div
            key={`b-${i}`}
            className="w-1.5 rounded-full bg-[#111111]/70"
            animate={{ height: ['4px', '14px', '4px'], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: (8 - i) * 0.1, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Left edge vertical pulse bars */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {sideBars.map((i) => (
          <motion.div
            key={`l-${i}`}
            className="w-1.5 rounded-full bg-[#111111]/80"
            animate={{ height: ['10px', '38px', '10px'], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.0, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Right edge vertical pulse bars */}
      <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {sideBars.map((i) => (
          <motion.div
            key={`r-${i}`}
            className="w-1.5 rounded-full bg-[#111111]/80"
            animate={{ height: ['10px', '38px', '10px'], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.0, repeat: Infinity, delay: (6 - i) * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* 4 Animated Corner Brackets */}
      <motion.div
        className="absolute top-5 left-5 w-10 h-10 border-t-[3px] border-l-[3px] border-[#111111]/85"
        initial={{ opacity: 0, x: -18, y: -18 }}
        animate={{ opacity: [0.5, 1, 0.5], x: 0, y: 0, scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-5 right-5 w-10 h-10 border-t-[3px] border-r-[3px] border-[#111111]/85"
        initial={{ opacity: 0, x: 18, y: -18 }}
        animate={{ opacity: [0.5, 1, 0.5], x: 0, y: 0, scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, delay: 0.2, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-5 left-5 w-10 h-10 border-b-[3px] border-l-[3px] border-[#111111]/85"
        initial={{ opacity: 0, x: -18, y: 18 }}
        animate={{ opacity: [0.5, 1, 0.5], x: 0, y: 0, scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, delay: 0.4, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-5 right-5 w-10 h-10 border-b-[3px] border-r-[3px] border-[#111111]/85"
        initial={{ opacity: 0, x: 18, y: 18 }}
        animate={{ opacity: [0.5, 1, 0.5], x: 0, y: 0, scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
      />

      {/* Expanding black ripple shockwaves */}
      {[0, 0.65, 1.3].map((delay, idx) => (
        <motion.div
          key={idx}
          className="absolute w-44 h-44 rounded-full border-2 border-[#111111]/40"
          initial={{ scale: 0.4, opacity: 0.85 }}
          animate={{ scale: 3.2, opacity: 0 }}
          transition={{
            duration: 2.0,
            repeat: Infinity,
            delay,
            ease: 'easeOut',
          }}
        />
      ))}

      <div className="relative flex items-center justify-center w-80 h-80">
        {/* Rotating geometric squares/diamonds */}
        <motion.div
          className="absolute inset-4 border border-[#111111]/25 rounded-2xl"
          animate={{ rotate: [0, 360], scale: [0.95, 1.05, 0.95] }}
          transition={{
            rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
        <motion.div
          className="absolute inset-10 border border-[#111111]/30 rounded-xl"
          animate={{ rotate: [45, -315] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Multi-layered pulsing aura */}
        <motion.div
          className="absolute inset-6 rounded-full bg-[#111111]/20 blur-3xl"
          animate={{
            scale: [0.8, 1.4, 0.9],
            opacity: [0.35, 0.85, 0.4],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Outer rotating dashed ring */}
        <motion.div
          className="absolute inset-1 rounded-full border-2 border-dashed border-[#111111]/45"
          initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: 360 }}
          transition={{
            scale: { duration: 0.6, ease: 'easeOut' },
            opacity: { duration: 0.6 },
            rotate: { duration: 8, repeat: Infinity, ease: 'linear' },
          }}
        />

        {/* Middle counter-rotating dual-arc ring */}
        <motion.div
          className="absolute inset-8 rounded-full border-2 border-transparent border-t-[#111111] border-b-[#111111]/70"
          initial={{ scale: 0.3, opacity: 0, rotate: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: -360 }}
          transition={{
            scale: { duration: 0.55, ease: 'easeOut', delay: 0.1 },
            opacity: { duration: 0.55, delay: 0.1 },
            rotate: { duration: 2.4, repeat: Infinity, ease: 'linear' },
          }}
        />

        {/* Inner fast-spinning accent ring */}
        <motion.div
          className="absolute inset-14 rounded-full border-2 border-transparent border-l-[#111111]/80 border-r-[#111111]/80"
          initial={{ scale: 0.2, opacity: 0, rotate: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: 360 }}
          transition={{
            scale: { duration: 0.5, ease: 'easeOut', delay: 0.15 },
            opacity: { duration: 0.5, delay: 0.15 },
            rotate: { duration: 1.5, repeat: Infinity, ease: 'linear' },
          }}
        />

        {/* Animated SP Logo */}
        <motion.img
          src="/sp-logo.jpg"
          alt="SP Logo"
          className="relative w-36 h-36 sm:w-44 sm:h-44 object-contain rounded-full shadow-xl"
          initial={{ scale: 0.2, opacity: 0, rotateY: -90 }}
          animate={{
            scale: [0.2, 1.12, 0.96, 1],
            opacity: 1,
            rotateY: 0,
            y: [0, -7, 0],
          }}
          exit={{ scale: 1.4, opacity: 0, filter: 'blur(6px)' }}
          transition={{
            scale: { duration: 0.75, ease: 'easeOut' },
            rotateY: { duration: 0.7, ease: 'easeOut' },
            opacity: { duration: 0.4 },
            y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.75 },
          }}
        />
      </div>
    </motion.div>
  )
}
