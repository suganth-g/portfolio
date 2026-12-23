import React, { useState } from 'react'
import BackgroundFX from './BackgroundFX'

export default function SplashS({ onComplete }) {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedMobile = mobile.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedMobile || !trimmedEmail) {
      setError('Please enter your name, mobile number, and email ID to continue.')
      return
    }

    const digitsOnly = trimmedMobile.replace(/\D/g, '')
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setError('Please enter a valid mobile number.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    localStorage.setItem(
      'portfolio-visitor',
      JSON.stringify({
        name: trimmedName,
        mobile: trimmedMobile,
        email: trimmedEmail,
        submittedAt: new Date().toISOString(),
      })
    )
    onComplete()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white px-4 py-8 overflow-y-auto">
      <BackgroundFX />
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        <img
          src="/sp-logo.jpg"
          alt="SP Logo"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain rounded-full shadow-sm ring-1 ring-[#111111]/10 mb-4"
        />

        <h1 className="text-xl sm:text-2xl font-bold font-heading text-[#111111] tracking-tight">
          Suganth G
        </h1>

        <p className="text-xs text-[#555555] mt-1 mb-6 text-center">
          To view Suganth&apos;s portfolio, please enter your details below.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full border border-[#E5E7EB] rounded-xl bg-white p-5 sm:p-6 shadow-sm space-y-4"
        >
          <div>
            <label
              htmlFor="visitor-name"
              className="block text-xs font-medium text-[#111111] mb-1"
            >
              Name
            </label>
            <input
              id="visitor-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="Your name"
              className="w-full px-3 py-2 text-sm text-[#111111] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label
              htmlFor="visitor-mobile"
              className="block text-xs font-medium text-[#111111] mb-1"
            >
              Mobile Number
            </label>
            <input
              id="visitor-mobile"
              type="tel"
              required
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value)
                if (error) setError('')
              }}
              placeholder="Your mobile number"
              className="w-full px-3 py-2 text-sm text-[#111111] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label
              htmlFor="visitor-email"
              className="block text-xs font-medium text-[#111111] mb-1"
            >
              Email ID
            </label>
            <input
              id="visitor-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setError('')
              }}
              placeholder="Your email address"
              className="w-full px-3 py-2 text-sm text-[#111111] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#111111]"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#111111] text-white py-2.5 px-4 rounded-lg text-sm font-medium hover:bg-[#333333] transition-colors"
          >
            Next
          </button>
        </form>
      </div>
    </div>
  )
}
