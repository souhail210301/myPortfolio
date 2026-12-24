import { useState, useEffect } from 'react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'

const nav = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(nav.map(n => n.id))

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="navbar">
      <div className="container-responsive flex items-center justify-between py-3 gap-4">
        {/* Brand mark */}
        <a
          href="#home"
          className="font-display text-2xl sm:text-3xl tracking-wider text-sand flex items-baseline gap-1 no-underline"
        >
          <span>Souhail</span>
          <span className="text-sunset">.</span>
          <span className="hidden sm:inline font-sans text-xs font-medium tracking-normal text-sand-muted ml-1">
            dev
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden bp:flex items-center gap-6">
          {nav.map(n => {
            const isActive = active === n.id
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                {n.label}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            className="hidden sm:inline-flex btn btn-primary"
            href="/assets/Abdennebi_Souhail_CV.pdf"
            download
          >
            <FiDownload aria-hidden="true" /> CV
          </a>
          <button
            type="button"
            className="bp:hidden btn btn-secondary p-2.5"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <FiX size={18} aria-hidden="true" /> : <FiMenu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="bp:hidden bg-night border-t border-sand/10"
        >
          <div className="container-responsive py-3 flex flex-col gap-1">
            {nav.map(n => {
              const isActive = active === n.id
              return (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`nav-link py-2 w-fit ${isActive ? 'is-active' : ''}`}
                >
                  {n.label}
                </a>
              )
            })}
            <a
              className="btn btn-primary mt-3 w-full"
              href="/assets/Abdennebi_Souhail_CV.pdf"
              download
              onClick={() => setOpen(false)}
            >
              <FiDownload aria-hidden="true" /> Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
