import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { useTypingEffect } from '../hooks/useTypingEffect'
import ParticleCanvas from './ParticleCanvas'

const PHRASES = [
  'Full-stack developer',
  'Angular · NestJS · MongoDB',
  'Spring Boot & React Engineer',
  'Cloud-Native Builder',
]

const STATS = [
  { label: 'Projects Shipped', value: '10+' },
  { label: 'Technologies', value: '20+' },
  { label: 'Industry Roles', value: '2' },
  { label: 'Full-Time Ready', value: 'YES' },
]

export default function Hero() {
  const typed = useTypingEffect(PHRASES)

  return (
    <div className="relative overflow-hidden">
      {/* Subtle atmospheric coastal glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 78% 18%, rgb(139 92 246 / 0.24) 0%, transparent 65%), radial-gradient(ellipse 65% 40% at 88% 82%, rgb(255 122 89 / 0.16) 0%, transparent 65%)',
        }}
      />
      <div className="absolute inset-0 opacity-60">
        <ParticleCanvas />
      </div>

      <div className="container-responsive relative z-10 py-14 sm:py-20 bp:py-24">
        <div className="grid grid-cols-1 bp:grid-cols-12 gap-10 bp:gap-12 items-center">
          {/* Left: Title & Bio */}
          <div className="bp:col-span-7">
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-sand-muted/40 bg-surface text-xs font-medium text-sand mb-6">
              <span
                className="w-2 h-2 rounded-full bg-sunset inline-block"
                aria-hidden="true"
              />
              Graduated Software Engineer · Available for Full-Time Roles
            </p>

            <h1
              className="font-display text-sand leading-[0.94] mb-4"
              style={{ fontSize: 'var(--text-hero)' }}
            >
              Abdennebi
              <br />
              <span className="text-sunset">Souhail</span>
            </h1>

            <div className="text-lg sm:text-xl font-medium text-sand mb-5 min-h-[2rem] flex items-center gap-1.5">
              <span>{typed}</span>
              <span
                aria-hidden="true"
                className="inline-block w-0.5 h-5 bg-sunset animate-pulse"
              />
            </div>

            <p className="text-base text-sand-muted max-w-xl leading-relaxed mb-8">
              Building production-grade web apps with{' '}
              <strong className="text-sand font-semibold">React</strong>,{' '}
              <strong className="text-sand font-semibold">Angular</strong>,{' '}
              <strong className="text-sand font-semibold">NestJS</strong>, and{' '}
              <strong className="text-sand font-semibold">Spring Boot</strong>. Focused on
              scalable architectures, clean code, and calm, accessible user experiences.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="#projects" className="btn btn-primary">
                View Projects <FiArrowRight aria-hidden="true" />
              </a>
              <a
                href="/assets/Abdennebi_Souhail_CV.pdf"
                download
                className="btn btn-secondary"
              >
                <FiDownload aria-hidden="true" /> Resume PDF
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {[
                { href: 'https://github.com/souhail210301', icon: FiGithub, label: 'GitHub' },
                {
                  href: 'https://www.linkedin.com/in/souhail-abdennebi-856541229/',
                  icon: FiLinkedin,
                  label: 'LinkedIn',
                },
                { href: 'mailto:souhailabdennebi2@gmail.com', icon: FiMail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="btn btn-secondary p-2.5"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
              <span className="hidden sm:inline-block h-5 w-px bg-sand/15 mx-1" aria-hidden="true" />
              <span className="text-sm text-sand-muted">souhailabdennebi2@gmail.com</span>
            </div>
          </div>

          {/* Right: Character portrait over coastal dusk horizon + stats */}
          <div className="bp:col-span-5 flex flex-col gap-5">
            <div className="relative pt-8">
              <div
                className="card overflow-hidden relative"
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                {/* Coastal dusk sky + striped retro sun backdrop */}
                <div
                  className="relative aspect-[4/3] w-full pt-3 flex items-end justify-center overflow-hidden"
                  style={{ background: 'var(--gradient-sky)' }}
                >
                  {/* Striped sunset sun behind shoulders */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full"
                    style={{
                      background:
                        'linear-gradient(180deg, var(--sand) 0%, var(--sunset) 75%)',
                      boxShadow: 'var(--shadow-glow)',
                      maskImage:
                        'linear-gradient(to bottom, black 0%, black 58%, transparent 58%, transparent 62%, black 62%, black 72%, transparent 72%, transparent 76%, black 76%, black 86%, transparent 86%, transparent 90%, black 90%, black 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 0%, black 58%, transparent 58%, transparent 62%, black 62%, black 72%, transparent 72%, transparent 76%, black 76%, black 86%, transparent 86%, transparent 90%, black 90%, black 100%)',
                    }}
                  />

                  {/* Subtle horizon silhouette strip */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-14 bg-night/75 border-t border-sunset/60"
                  />

                  {/* Character cutout — upper half only */}
                  <img
                    src="/assets/souhail-character.png"
                    alt="Illustrated upper-body portrait of Abdennebi Souhail"
                    className="relative z-10 w-full h-full object-cover object-top float-slow select-none"
                    style={{
                      filter:
                        'drop-shadow(0 16px 28px rgb(20 18 43 / 0.6)) drop-shadow(0 0 22px rgb(255 122 89 / 0.25))',
                    }}
                  />
                </div>

                <div className="p-4 flex items-center justify-between text-xs font-mono border-t border-sand/10 bg-surface">
                  <span className="text-sand-muted">const dev = &quot;Souhail&quot;;</span>
                  <span className="text-sunset font-semibold">// ESPRIT · Tunisia</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {STATS.map(stat => (
                <div key={stat.label} className="card p-4 text-center">
                  <div className="font-display text-3xl text-sunset leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-sand-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
