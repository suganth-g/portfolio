import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import BackgroundFX from './BackgroundFX'

const codeLines = [
  'import java.util.*;',
  '',
  'public class Portfolio {',
  '  private String owner = "Suganth";',
  '  private List<String> skills = Arrays.asList("Java", "React");',
  '',
  '  public void load() {',
  '    System.out.println("Initializing " + owner + " Portfolio...");',
  '    skills.forEach(s -> System.out.println("Loaded: " + s));',
  '  }',
  '',
  '  public static void main(String[] args) {',
  '    Portfolio portfolio = new Portfolio();',
  '    portfolio.load();',
  '    System.out.println("Ready!");',
  '  }',
  '}',
]

export default function Loader({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [compiling, setCompiling] = useState(false)

  const currentLine = codeLines[lineIndex] || ''
  const displayedLines = codeLines
    .slice(0, lineIndex)
    .concat(currentLine.substring(0, charIndex))

  useEffect(() => {
    if (lineIndex >= codeLines.length) {
      const t = setTimeout(() => {
        setCompiling(true)
        setTimeout(() => onDone(), 700)
      }, 300)
      return () => clearTimeout(t)
    }

    if (charIndex < currentLine.length) {
      const t = setTimeout(() => {
        setCharIndex(c => c + 1)
      }, 6 + Math.random() * 4)
      return () => clearTimeout(t)
    }

    if (lineIndex < codeLines.length) {
      const t = setTimeout(() => {
        setLineIndex(l => l + 1)
        setCharIndex(0)
      }, 40)
      return () => clearTimeout(t)
    }
  }, [lineIndex, charIndex, currentLine.length, codeLines.length, onDone])

  const progress = Math.floor((lineIndex / codeLines.length) * 100)

  return (
    <div className="relative w-full h-screen bg-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <BackgroundFX />

      {/* Top & bottom sweeping black lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#111111] to-transparent z-10"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#111111] to-transparent z-10"
        initial={{ x: '100%' }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative z-10 w-full max-w-lg bg-white border border-[#E5E7EB] rounded shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Title bar */}
        <div className="bg-white border-b border-[#E5E7EB] px-4 py-2 flex items-center justify-between">
          <div className="text-[#111111] font-mono text-sm">Portfolio.java</div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
          </div>
        </div>

        {/* Code area */}
        <div className="bg-white p-4 font-mono text-sm h-96 overflow-hidden">
          <div className="h-full overflow-hidden">
            {displayedLines.map((line, i) => (
              <div key={i} className="flex">
                <div className="text-[#666666] w-8 flex-shrink-0 text-right pr-2 select-none">
                  {i + 1}
                </div>
                <div className="text-[#111111] whitespace-pre">{line}</div>
              </div>
            ))}
            {lineIndex < codeLines.length && (
              <motion.span
                className="inline-block w-2 h-4 bg-[#111111] ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            )}
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white border-t border-[#E5E7EB] px-4 py-2 flex items-center justify-between">
          <div className="text-pink-700 font-mono text-xs">
            {lineIndex >= codeLines.length ? 'Compiling: 100%' : `Typing: ${progress}%`}
          </div>
          <div className="text-[#555555] font-mono text-xs">
            {Math.floor(Math.random() * 100)}ms
          </div>
        </div>
      </motion.div>

      {/* Compiling bar */}
      {lineIndex >= codeLines.length && (
        <motion.div
          className="relative z-10 mt-6 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-[#111111] font-mono text-sm mb-2 flex items-center gap-2">
            <motion.span
              className="inline-block w-3 h-3 border-2 border-[#111111] border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
            />
            <span>Compiling...</span>
          </div>
          <div className="w-40 h-1 bg-[#E5E7EB] rounded-full overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#111111]"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </div>
  )
}
