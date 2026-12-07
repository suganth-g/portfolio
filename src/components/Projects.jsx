import React, { useState } from 'react'
import { motion } from 'framer-motion'

function ProjectPreview({ type }) {
  if (type === 'payroute') {
    return (
      <div className="w-full aspect-video bg-[#0A0A0A] border border-[#222222] p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-[#222222] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#333333]" />
            <span className="w-2 h-2 rounded-full bg-[#333333]" />
            <span className="w-2 h-2 rounded-full bg-[#333333]" />
          </div>
          <span className="text-[10px] font-mono text-[#B3B3B3]">payroute.engine · smart routing</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Gateways</div>
            <div className="text-sm font-bold text-white">Multi-GW</div>
          </div>
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Success Rate</div>
            <div className="text-sm font-bold text-blue-500">99.4%</div>
          </div>
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Failover</div>
            <div className="text-sm font-bold text-white">Safe Retry</div>
          </div>
        </div>
        <div className="space-y-1.5 border-t border-[#222222] pt-2">
          <div className="flex justify-between text-[9px] text-[#B3B3B3]">
            <span>Routing · Monitoring · Analytics</span>
            <span className="font-mono">Spring Boot · PostgreSQL</span>
          </div>
          <div className="w-full h-1.5 bg-[#222222]">
            <div className="w-5/6 h-full bg-blue-500" />
          </div>
        </div>
      </div>
    )
  }

  if (type === 'hireflow') {
    return (
      <div className="w-full aspect-video bg-[#0A0A0A] border border-[#222222] p-3 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-[#222222] pb-2">
          <span className="text-[10px] font-semibold text-white">HireFlow · AI Recruitment</span>
          <span className="text-[9px] font-mono text-[#B3B3B3] border border-[#222222] px-1.5 py-0.5">Unified Platform</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Screening</div>
            <div className="text-sm font-bold text-white">AI-Powered</div>
          </div>
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Assessments</div>
            <div className="text-sm font-bold text-blue-500">Integrated</div>
          </div>
          <div className="bg-[#111111] border border-[#222222] p-2">
            <div className="text-[9px] text-[#B3B3B3]">Portals</div>
            <div className="text-sm font-bold text-white">4 Roles</div>
          </div>
        </div>
        <div className="space-y-1.5 border-t border-[#222222] pt-2">
          <div className="flex justify-between text-[9px] text-[#B3B3B3]">
            <span>Companies · HR · Interviewers · Candidates</span>
            <span className="font-mono">Analytics</span>
          </div>
          <div className="w-full h-1.5 bg-[#222222]">
            <div className="w-4/5 h-full bg-white" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full aspect-video bg-[#0A0A0A] border border-[#222222] p-3 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between border-b border-[#222222] pb-2">
        <span className="text-[10px] font-semibold text-white">UniquePaths Visualizer</span>
        <span className="text-[9px] font-mono text-[#B3B3B3]">DP Grid</span>
      </div>
      <div className="grid grid-cols-6 gap-1 my-2 flex-1">
        {Array.from({ length: 18 }).map((_, idx) => {
          const onPath = [0, 1, 2, 8, 9, 15, 16, 17].includes(idx)
          return (
            <div
              key={idx}
              className={`border ${
                onPath ? 'bg-blue-500 border-blue-500' : 'bg-[#111111] border-[#222222]'
              }`}
            />
          )
        })}
      </div>
      <div className="text-[9px] font-mono text-[#B3B3B3] flex justify-between">
        <span>Start (0,0) → End (m,n)</span>
        <span>Tailwind CSS</span>
      </div>
    </div>
  )
}

const featuredProjects = [
  {
    id: 'payroute',
    category: 'Featured Project · In Development',
    title: 'PayRoute – Intelligent Payment Orchestration Engine',
    description:
      'A smart payment routing and gateway management platform acting as an intelligent layer between merchants and payment providers—selecting suitable gateways, tracking payment attempts, and handling gateway failures safely.',
    highlights: [
      'Smart Gateway Routing & Monitoring: Select gateways by availability and performance while tracking health, response time, and success rates.',
      'Payment Tracking & Failure Handling: Monitor attempt history with safe retry and fallback mechanisms to prevent duplicate processing.',
      'Analytics & Merchant Management: Visualize transaction volume, payment success rates, and merchant activity.',
      'Role & Architecture: Designed and developed the React/TypeScript frontend (dashboard layout, reusable UI, transaction monitoring) with planned Java Spring Boot & PostgreSQL integration (Redis, Apache Kafka, Docker).',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka', 'Docker'],
  },
  {
    id: 'hireflow',
    category: 'Featured Project',
    title: 'HireFlow – AI-Powered Recruitment Management Platform',
    description:
      'A unified recruitment ecosystem that brings together job postings, AI-assisted resume screening, integrated coding assessments, interview scheduling, candidate evaluation, and recruitment analytics for companies, HR teams, interviewers, and candidates.',
    highlights: [
      'Centralized Recruitment Hub: Unifies job openings, application management, interview scheduling, and scattered feedback into one integrated platform.',
      'Integrated Coding Assessments: Conducts programming challenges and tracks candidate programming histories without external tools.',
      'Company & HR Analytics: Evaluates candidate performance and measures recruitment performance with centralized dashboards.',
      'Candidate Portal: Enables candidates to build profiles, upload resumes, apply for jobs, solve coding challenges, attend interviews, and track application progress.',
    ],
    tech: ['AI Screening', 'Coding Assessments', 'Interview Scheduling', 'Analytics'],
  },
  {
    id: 'uniquepaths',
    category: 'Featured Project',
    title: 'UniquePaths – Algorithm Visualization Tool',
    description:
      'Created an interactive application to visualize grid-based pathfinding algorithms, implementing the Unique Paths problem with an intuitive interface.',
    highlights: [
      'Created an interactive application to visualize grid-based pathfinding algorithms.',
      'Implemented the Unique Paths problem.',
      'Designed an intuitive interface.',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
  },
]

const ongoingProjects = [
  {
    title: 'ClassNotes – Collaborative Note-Taking Platform',
    status: 'Currently Working On',
    points: [
      'Building a platform for students to share course notes in real time.',
      'Developing core functionality using React.',
      'Designing a Markdown renderer.',
    ],
    tech: ['React'],
  },
  {
    title: 'Stream – Platform Enhancements',
    status: 'Currently Working On',
    points: [
      'Refactoring the codebase for scalability and fixing edge-case bugs.',
      'Adding real-time chat moderation and optimizing Socket.IO event handling.',
      'Implementing user role-based permissions.',
    ],
    tech: ['React', 'Node.js', 'Socket.IO'],
  },
]

const achievements = [
  {
    title: '400+ LeetCode Problems Solved',
    subtitle: 'Data Structures & Algorithms',
    description: 'Solved 400+ LeetCode problems in Data Structures and Algorithms.',
  },
  {
    title: 'Mentored 50+ First-Year Students',
    subtitle: 'BIT Campus · Student Instructor',
    description: 'Conducted Fundamentals of Web Development training for first-year students.',
  },
  {
    title: '100% Training Completion Rate',
    subtitle: '15-Day Mentoring Program',
    description: 'Achieved 100% completion rate and positive feedback during the 15-day program.',
  },
]

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <div className="w-full space-y-20">
      {/* Some Things I've Built */}
      <div className="max-w-3xl mx-auto px-2 sm:px-4">
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mb-10">
          Some Things I&apos;ve Built
        </h2>

        <div className="space-y-16">
          {featuredProjects.map((project, index) => {
            const isReversed = index % 2 === 1
            const isExpanded = expandedId === project.id

            return (
              <motion.div
                key={project.id}
                className={`flex flex-col ${
                  isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-center gap-8`}
                initial={{ opacity: 0, x: isReversed ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                {/* Preview Image */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="w-full md:w-1/2"
                >
                  <ProjectPreview type={project.id} />
                </motion.div>

                {/* Details */}
                <div
                  className={`w-full md:w-1/2 ${
                    isReversed
                      ? 'md:border-l md:border-[#222222] md:pl-6'
                      : 'md:border-r md:border-[#222222] md:pr-6'
                  }`}
                >
                  <p className="text-[11px] text-[#B3B3B3] font-medium mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-bold font-heading text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {isExpanded && (
                    <ul className="list-disc pl-4 space-y-1 text-xs text-[#B3B3B3] mb-4">
                      {project.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-[#0A0A0A] border border-[#222222] text-[11px] text-[#B3B3B3] px-2 py-0.5 rounded-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className="border border-white bg-black text-white px-4 py-1.5 text-xs font-medium hover:bg-white hover:text-black transition-colors duration-200"
                    >
                      {isExpanded ? 'Hide Details' : 'Details'}
                    </button>

                    <a
                      href={project.url || '#'}
                      target={project.url ? '_blank' : undefined}
                      rel={project.url ? 'noopener noreferrer' : undefined}
                      className="border border-blue-500 bg-black text-blue-400 px-4 py-1.5 text-xs font-medium hover:bg-blue-500 hover:text-white transition-colors duration-200"
                    >
                      Visit Project
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Currently Working On */}
      <div className="max-w-5xl mx-auto px-2 sm:px-4">
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mb-6">
          Currently Working On
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ongoingProjects.map((item, idx) => (
            <motion.div
              key={item.title}
              className="border border-[#222222] bg-black p-5 flex flex-col justify-between hover:border-white/50 transition-colors"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-sm sm:text-base font-bold font-heading text-white">
                    {item.title}
                  </h3>
                  <span className="text-[11px] text-blue-500 font-medium whitespace-nowrap">
                    {item.status}
                  </span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-[#B3B3B3] leading-relaxed mt-3 mb-4">
                  {item.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-[#0A0A0A] border border-[#222222] text-[11px] text-[#B3B3B3] px-2 py-0.5 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="max-w-5xl mx-auto px-2 sm:px-4">
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mb-6">
          Achievements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              className="border border-[#222222] bg-black p-5 hover:border-white/50 transition-colors"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <h3 className="text-sm sm:text-base font-bold font-heading text-white mb-0.5">
                {item.title}
              </h3>
              <p className="text-[11px] text-[#B3B3B3] mb-3">{item.subtitle}</p>
              <p className="text-xs text-[#B3B3B3] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
