'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const data = new FormData(e.currentTarget)

    const res = await fetch('https://formspree.io/f/mnjyleon', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })

    setStatus(res.ok ? 'success' : 'error')
  }

  if (status === 'success') {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-10 shadow-card text-center space-y-3">
        <p className="font-heading text-3xl text-brand-text">We got your message!</p>
        <p className="text-brand-muted">We'll be in touch within 24 hours.</p>
      </div>
    )
  }

  return (
    <form
      className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-10 shadow-card space-y-5"
      onSubmit={handleSubmit}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-brand-text mb-1.5" htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            required
            className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-text mb-1.5" htmlFor="business">
            Business name
          </label>
          <input
            id="business"
            name="business"
            type="text"
            autoComplete="organization"
            placeholder="Jane's Cafe"
            className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-text mb-1.5" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@janescafe.com.au"
          required
          className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-text mb-1.5" htmlFor="message">
          Tell us about your business
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What do you do, and what's your biggest challenge getting found online?"
          required
          className="w-full bg-brand-surface border border-brand-border rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent transition-all resize-none text-sm"
        />
      </div>

      {status === 'error' && (
        <p className="text-red-500 text-sm text-center">
          Something went wrong — please try again or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-brand-accent text-white font-medium py-3.5 rounded-xl hover:bg-brand-accent-dark hover:scale-[1.01] transition-all duration-150 shadow-btn disabled:opacity-60 disabled:scale-100"
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>

      <p className="text-center text-brand-muted text-sm pt-1">
        Or reach us at{' '}
        <a
          href="mailto:hello@getonthemap.io"
          className="inline-flex items-center gap-1 text-brand-accent hover:underline"
        >
          <Mail size={13} />
          hello@getonthemap.io
        </a>
      </p>
    </form>
  )
}
