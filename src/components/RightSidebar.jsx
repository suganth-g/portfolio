import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.3 } },
  exit: { opacity: 0, x: 16 },
}

export default function RightSidebar({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="hidden md:block fixed right-6 bottom-0 z-40"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variants}
        >
          <a href="mailto:suagnthg73@gmail.com" className="hover:opacity-60 transition-opacity">
            <div className="flex flex-col items-center gap-3">
              <div
                className="text-[#555555] hover:text-[#111111] text-xs font-spacegrotesk transition-colors"
                style={{
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  letterSpacing: '1.5px',
                }}
              >
                suagnthg73@gmail.com
              </div>
              <div className="w-px h-16 bg-[#444444]" />
            </div>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
