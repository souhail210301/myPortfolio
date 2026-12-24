import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const links = [
  { href: 'https://github.com/souhail210301', icon: FiGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/souhail-abdennebi-856541229/', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:souhailabdennebi2@gmail.com', icon: FiMail, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-sand/10 bg-night pt-10 pb-8 mt-8">
      <div className="container-responsive">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 text-center sm:text-left">
          <div>
            <p className="font-display text-2xl tracking-wider text-sand">
              Souhail<span className="text-sunset">.</span>
              <span className="font-sans text-xs font-medium tracking-normal text-sand-muted ml-1">
                dev
              </span>
            </p>
            <p className="text-sm text-sand-muted mt-0.5">
              Software Engineer · Full Stack Developer · Tunisia
            </p>
          </div>
          <div className="flex items-center gap-3">
            {links.map(({ href, icon: Icon, label }) => (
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
          </div>
        </div>

        <div className="border-t border-sand/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sand-muted">
          <p>© {new Date().getFullYear()} Abdennebi Souhail. All rights reserved.</p>
          <p>Coastal Dusk · Built with React, TypeScript &amp; Vite</p>
        </div>
      </div>
    </footer>
  )
}
