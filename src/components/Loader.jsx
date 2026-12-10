import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const codeLines = [
  'import java.util.*;',
  '',
  'public class Portfolio {',
  '  private String owner = "Suganth";',
  '  private String role = "Java Developer";',
  '',
  '  public void load() {',
  '    System.out.println("Initializing " + owner + " Portfolio...");',
  '    List<String> modules = Arrays.asList("Hero", "Experience", "Skills", "Projects");',
  '    modules.forEach(m -> System.out.println("Loading module: " + m));',
  '    System.out.println("Access granted. Opening portfolio...");',
  '  }',
  '',
  '  public static void main(String[] args) {',
  '    Portfolio portfolio = new Portfolio();',
  '    portfolio.load();',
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
        setTimeout(() => onDone(), 900)
      }, 400)
      return () => clearTimeout(t)
    }

    if (charIndex < currentLine.length) {
      const t = setTimeout(() => {
        setCharIndex(c => c + 1)
      }, 12 + Math.random() * 10)
      return () => clearTimeout(t)
    }

    if (lineIndex < codeLines.length) {
      const t = setTimeout(() => {
        setLineIndex(l => l + 1)
        setCharIndex(0)
      }, 100)
      return () => clearTimeout(t)
    }
  }, [lineIndex, charIndex, currentLine.length, codeLines.length, onDone])

  const progress = Math.floor((lineIndex / codeLines.length) * 100)

  return (
    <div className="w-full h-screen bg-white flex flex-col items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl bg-white border border-[#E5E7EB] rounded shadow-lg overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Title bar */}
        <div className="bg-white border-b border-[#E5E7EB] px-4 py-2 flex items-center justify-between">
          <div className="text-[#111111] font-mono text-sm">Portfolio.java</div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full border border-[#444444]" />
            <div className="w-3 h-3 rounded-full border border-[#444444]" />
            <div className="w-3 h-3 rounded-full border border-[#444444]" />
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
                className="inline-block w-2 h-4 bg-white ml-1 relative -top-4"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white border-t border-[#E5E7EB] px-4 py-2 flex items-center justify-between">
          <div className="text-blue-500 font-mono text-xs">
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
          className="mt-6 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-[#111111] font-mono text-sm mb-2">Compiling...</div>
          <div className="w-32 h-px bg-[#E5E7EB] relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </motion.div>
      )}
    </div>
  )
}
