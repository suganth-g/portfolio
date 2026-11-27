import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const experienceTabs = [
  {
    id: 'bit-campus',
    label: 'BIT Campus',
    role: 'Student Instructor',
    organization: 'BIT Campus',
    duration: '15-Day Mentoring Program · Campus Experience',
    points: [
      'Mentored 50 first-year students in Fundamentals of Web Development.',
      'Conducted structured hands-on training sessions over a 15-day duration.',
      'Achieved a 100% training completion rate and positive student feedback.',
    ],
  },
  {
    id: 'btech',
    label: 'B.Tech AIML',
    role: 'B.Tech – Artificial Intelligence & Machine Learning',
    organization: 'Bannari Amman Institute of Technology',
    duration: '2024 – Present · CGPA: 7.5 (Till S3)',
    points: [
      'Pursuing Bachelor of Technology in Artificial Intelligence & Machine Learning.',
      'Building strong foundations in Core Java, Data Structures & Algorithms, and full-stack web development.',
      'Solved 400+ LeetCode problems in Data Structures and Algorithms.',
    ],
  },
  {
    id: 'schooling',
    label: 'Schooling',
    role: 'HSC & SSLC',
    organization: 'Sri Vinayaga International School',
    duration: '2021 – 2024 · Vaiyappamalai',
    points: [
      'HSC (Higher Secondary Certificate): 2023–2024 | 60%.',
      'SSLC (Secondary School Leaving Certificate): 2021–2022 | 67%.',
    ],
  },
]

export default function Experience() {
  const [activeId, setActiveId] = useState(experienceTabs[0].id)
  const current = experienceTabs.find((t) => t.id === activeId) || experienceTabs[0]

  return (
    <motion.div
      className="max-w-3xl mx-auto w-full px-2 sm:px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mb-8">
        Where I&apos;ve Worked
      </h2>

      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        {/* Left Column: Vertical Tab List */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible md:w-44 flex-shrink-0 border-b md:border-b-0 border-[#222222]">
          {experienceTabs.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`relative text-left px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#111111] text-white font-medium'
                    : 'bg-black text-[#B3B3B3] hover:text-white hover:bg-[#0A0A0A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeExpIndicator"
                    className="hidden md:block absolute left-0 top-0 bottom-0 w-0.5 bg-white"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Right Column: Selected Details */}
        <div className="flex-1 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-lg sm:text-xl font-semibold font-heading text-[#B3B3B3] mb-1">
                {current.role}{' '}
                <span className="text-white font-bold">at {current.organization}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B3B3] font-medium mb-4">
                {current.duration}
              </p>
              <ul className="space-y-2.5">
                {current.points.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B3B3B3] leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
