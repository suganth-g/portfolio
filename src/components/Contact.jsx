import React from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <motion.div
      className="max-w-3xl mx-auto w-full px-2 sm:px-4"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
    >
      <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#111111] mb-6">
        Reach me at
      </h2>

      <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12">
        {/* Left: Email & Phone */}
        <div className="space-y-3">
          <div>
            <p className="text-xs sm:text-sm text-[#555555]">Send me an email at</p>
            <a
              href="mailto:suagnthg73@gmail.com"
              className="text-sm sm:text-base font-bold text-[#111111] hover:text-blue-500 transition-colors"
            >
              suagnthg73@gmail.com
            </a>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-[#555555]">Contact Me</p>
            <a
              href="tel:9361872943"
              className="text-sm sm:text-base font-bold text-[#111111] hover:text-blue-500 transition-colors"
            >
              9361872943
            </a>
          </div>

          <p className="text-xs text-[#555555] leading-relaxed max-w-sm pt-1">
            Open to software engineering opportunities, internships, and collaborative projects.
          </p>
        </div>

        {/* Right: Social Links */}
        <div>
          <p className="text-xs text-[#555555] mb-3">Connect with me on social media</p>
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/suganth--g"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 border border-[#E5E7EB] bg-white flex items-center justify-center text-[#111111] hover:border-white hover:bg-white hover:text-black transition-colors"
            >
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/suganth--g/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 border border-[#E5E7EB] bg-white flex items-center justify-center text-[#111111] hover:border-white hover:bg-white hover:text-black transition-colors"
            >
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:suagnthg73@gmail.com"
              aria-label="Email"
              className="w-8 h-8 border border-[#E5E7EB] bg-white flex items-center justify-center text-[#111111] hover:border-white hover:bg-white hover:text-black transition-colors"
            >
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="tel:9361872943"
              aria-label="Phone"
              className="w-8 h-8 border border-[#E5E7EB] bg-white flex items-center justify-center text-[#111111] hover:border-white hover:bg-white hover:text-black transition-colors"
            >
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.11 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-14 pt-6 border-t border-[#E5E7EB] text-xs text-[#555555]">
        Copyright &copy; 2026 &middot; All rights reserved by Suganth G
      </div>
    </motion.div>
  )
}
