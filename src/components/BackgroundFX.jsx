import React from 'react'

export default function BackgroundFX() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(59, 130, 246, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.18) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(59, 130, 246, 0.12), transparent 60%)',
        }}
      />
    </div>
  )
}
