export const dynamic = 'force-dynamic'

import { ArrowRight, Globe, Smartphone, TrendingUp, MapPin } from 'lucide-react'
import Navbar from './components/Navbar'
import Reveal from './components/Reveal'
import ContactForm from './components/ContactForm'
import EarthPin from './components/EarthPin'
import HeroIllustration from './components/HeroIllustration'

const services = [
  {
    icon: Globe,
    title: 'Website Design & Development',
    description:
      'Beautiful, fast websites built to convert visitors into customers. Mobile-first, SEO-ready, and designed around your business — not a template.',
    tags: ['Custom Design', 'Mobile Ready', 'SEO Optimised', 'Fast Loading'],
    wide: true,
    bg: 'bg-brand-surface',
    iconBg: 'bg-brand-bg',
    iconColor: 'text-brand-accent',
    border: 'border-brand-border',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'iOS and Android apps that give your customers a reason to come back. Built for real local businesses, not tech startups.',
    tags: [],
    wide: false,
    bg: 'bg-brand-peach-soft',
    iconBg: 'bg-brand-peach/40',
    iconColor: 'text-orange-500',
    border: 'border-brand-peach/40',
  },
  {
    icon: TrendingUp,
    title: 'Local Visibility',
    description:
      'Google Business, local SEO, and online presence — we make sure customers in your area find you first.',
    tags: [],
    wide: false,
    bg: 'bg-brand-accent-soft',
    iconBg: 'bg-brand-accent/15',
    iconColor: 'text-brand-accent',
    border: 'border-brand-accent/20',
  },
]

const stats = [
  { number: '20+', label: 'Local businesses helped' },
  { number: '3×',  label: 'Average visibility increase' },
  { number: '100%', label: 'Client satisfaction' },
  { number: '2wks', label: 'Average time to launch' },
]

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-brand-cream to-brand-bg min-h-dvh flex items-center pt-16">
        <div className="max-w-6xl mx-auto px-6 py-20 w-full grid md:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/50 text-brand-accent text-sm font-medium px-4 py-1.5 rounded-full border border-brand-border">
              <MapPin size={13} strokeWidth={2.5} />
              Local Business Growth
            </div>

            <h1 className="font-heading text-5xl md:text-[58px] text-brand-text leading-[1.1] text-balance">
              We build websites and apps that put local businesses{' '}
              <span className="text-brand-accent">on the map</span>
            </h1>

            <p className="text-brand-muted text-lg leading-relaxed max-w-[460px]">
              From cafes to tradies, we create digital experiences that bring customers to your door and keep them coming back.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-brand-accent text-white font-medium px-6 py-3.5 rounded-xl hover:bg-brand-accent-dark hover:scale-[1.03] transition-all duration-150 shadow-btn"
              >
                Get a Free Quote
                <ArrowRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-brand-text font-medium px-6 py-3.5 rounded-xl border border-brand-border hover:bg-white/40 transition-all duration-150"
              >
                See Our Services
              </a>
            </div>
          </div>

          {/* Right: illustration */}
          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[480px] motion-safe:animate-float">
              <HeroIllustration className="w-full h-auto drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section id="services" className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-brand-bg text-brand-accent text-sm font-medium px-4 py-1.5 rounded-full mb-4">
              What we build
            </div>
            <h2 className="font-heading text-4xl md:text-[42px] text-brand-text">
              Everything your business needs online
            </h2>
            <p className="text-brand-muted text-lg mt-3 max-w-lg mx-auto leading-relaxed">
              We handle the digital side so you can focus on what you do best.
            </p>
          </Reveal>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 80}
                className={s.wide ? 'md:col-span-2' : ''}
              >
                <div
                  className={`h-full ${s.bg} border ${s.border} rounded-3xl p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200`}
                >
                  <div className={`w-12 h-12 ${s.iconBg} rounded-2xl flex items-center justify-center mb-6`}>
                    <s.icon className={`w-6 h-6 ${s.iconColor}`} />
                  </div>
                  <h3 className="font-heading text-xl text-brand-text mb-3">
                    {s.title}
                  </h3>
                  <p className="text-brand-muted text-[15px] leading-relaxed">
                    {s.description}
                  </p>
                  {s.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-brand-accent bg-brand-bg px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}

            {/* CTA bento tile */}
            <Reveal delay={240} className="md:col-span-2">
              <div className="h-full bg-brand-bg border border-brand-border rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div>
                  <p className="font-heading text-2xl text-brand-text mb-1">
                    Ready to be found?
                  </p>
                  <p className="text-brand-muted text-sm">
                    No lock-in contracts. Just a free chat about your business.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="flex-shrink-0 inline-flex items-center gap-2 bg-brand-accent text-white font-medium px-6 py-3 rounded-xl hover:bg-brand-accent-dark transition-all duration-150 shadow-btn"
                >
                  Let's talk
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="h-full bg-brand-text rounded-3xl p-8 flex flex-col justify-between">
                <p className="font-heading text-3xl text-white leading-snug">
                  Your neighbours are already searching for you.
                </p>
                <p className="text-white/50 text-sm mt-4">
                  Let's make sure they find you first.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="bg-brand-surface py-24 border-t border-brand-border">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-brand-bg text-brand-accent text-sm font-medium px-4 py-1.5 rounded-full">
                About us
              </div>
              <h2 className="font-heading text-4xl md:text-[42px] text-brand-text leading-[1.15] text-balance">
                Built for the businesses that make our neighbourhoods special
              </h2>
              <p className="text-brand-muted leading-relaxed">
                We started On The Map because we kept seeing great local businesses lose customers to bigger competitors — not because they were worse, but because they were harder to find online.
              </p>
              <p className="text-brand-muted leading-relaxed">
                We're a small team that works closely with each client. No handoffs to juniors, no templated solutions. Just real work that gets real results for real local businesses.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-brand-accent font-medium hover:gap-3 transition-all duration-150"
              >
                Work with us <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ number, label }) => (
                <div
                  key={label}
                  className="bg-white border border-brand-border rounded-3xl p-6 hover:shadow-card transition-all duration-200"
                >
                  <p className="font-body font-bold text-4xl text-brand-accent">
                    {number}
                  </p>
                  <p className="text-brand-muted text-sm mt-1.5 leading-snug">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className="bg-brand-bg py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/50 text-brand-accent text-sm font-medium px-4 py-1.5 rounded-full border border-brand-border mb-4">
              Get in touch
            </div>
            <h2 className="font-heading text-4xl md:text-[42px] text-brand-text">
              Let's put your business on the map
            </h2>
            <p className="text-brand-muted text-lg mt-3 max-w-md mx-auto">
              Tell us about your business and we'll get back to you within 24 hours.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="bg-brand-bg border-t border-brand-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <EarthPin className="h-8 w-auto" />
            <span className="font-heading text-2xl text-brand-text">On The Map</span>
          </div>
          <p className="text-brand-muted text-sm">
            © {new Date().getFullYear()} On The Map. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
