import { useState, useEffect } from 'react'
import { FiGithub, FiX, FiExternalLink, FiSearch } from 'react-icons/fi'
import { projects, Project } from '../data/projects'

function ProjectArtwork({ id }: { id: string }) {
  switch (id) {
    case 'kaddem':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-full block" aria-hidden="true">
          <rect width="360" height="170" fill="var(--bg-night)" />
          <rect x="0" y="128" width="360" height="42" fill="var(--dusk)" fillOpacity="0.22" />
          <circle cx="290" cy="48" r="24" fill="var(--sunset)" opacity="0.85" />
          {/* Campus pillars */}
          <polygon points="90,62 180,32 270,62" fill="var(--bg-surface)" stroke="var(--sand)" strokeWidth="2" />
          <rect x="102" y="62" width="156" height="12" fill="var(--sunset)" />
          <rect x="114" y="74" width="16" height="58" fill="var(--sand)" opacity="0.9" />
          <rect x="150" y="74" width="16" height="58" fill="var(--sand)" opacity="0.9" />
          <rect x="194" y="74" width="16" height="58" fill="var(--sand)" opacity="0.9" />
          <rect x="230" y="74" width="16" height="58" fill="var(--sand)" opacity="0.9" />
          <rect x="96" y="132" width="168" height="10" rx="2" fill="var(--sand-muted)" />
        </svg>
      )
    case 'hotel-microservices':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-full block" aria-hidden="true">
          <rect width="360" height="170" fill="var(--bg-night)" />
          <rect x="0" y="132" width="360" height="38" fill="var(--sunset)" fillOpacity="0.18" />
          {/* Gateway & connected service blocks */}
          <rect x="52" y="54" width="66" height="78" rx="6" fill="var(--bg-surface)" stroke="var(--dusk)" strokeWidth="2" />
          <rect x="147" y="34" width="66" height="98" rx="6" fill="var(--bg-surface)" stroke="var(--sunset)" strokeWidth="2.5" />
          <rect x="242" y="64" width="66" height="68" rx="6" fill="var(--bg-surface)" stroke="var(--sand)" strokeWidth="2" />
          <rect x="64" y="68" width="12" height="10" rx="2" fill="var(--sand)" />
          <rect x="84" y="68" width="12" height="10" rx="2" fill="var(--sunset)" />
          <rect x="160" y="50" width="16" height="12" rx="2" fill="var(--sunset)" />
          <rect x="184" y="50" width="16" height="12" rx="2" fill="var(--sand)" />
          <rect x="160" y="72" width="16" height="12" rx="2" fill="var(--sand)" />
          <rect x="184" y="72" width="16" height="12" rx="2" fill="var(--dusk)" />
          <rect x="256" y="78" width="38" height="8" rx="3" fill="var(--sand-muted)" />
          <rect x="256" y="96" width="26" height="8" rx="3" fill="var(--sunset)" />
          <line x1="118" y1="92" x2="147" y2="92" stroke="var(--sunset)" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="213" y1="92" x2="242" y2="92" stroke="var(--sand)" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      )
    case 'odc-platform':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-full block" aria-hidden="true">
          <rect width="360" height="170" fill="var(--bg-night)" />
          <rect x="44" y="28" width="272" height="114" rx="10" fill="var(--bg-surface)" stroke="var(--sand)" strokeWidth="2" />
          <rect x="44" y="28" width="272" height="22" rx="10" fill="var(--dusk)" fillOpacity="0.4" />
          {/* Dashboard bar chart */}
          <rect x="74" y="96" width="24" height="30" rx="3" fill="var(--dusk)" />
          <rect x="110" y="74" width="24" height="52" rx="3" fill="var(--sand-muted)" />
          <rect x="146" y="84" width="24" height="42" rx="3" fill="var(--sunset)" />
          <rect x="182" y="62" width="24" height="64" rx="3" fill="var(--sunset)" />
          <circle cx="262" cy="92" r="24" stroke="var(--dusk)" strokeWidth="6" fill="none" />
          <path d="M262 68 A24 24 0 0 1 286 92" stroke="var(--sunset)" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'nutrilife':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-full block" aria-hidden="true">
          <rect width="360" height="170" fill="var(--bg-night)" />
          <circle cx="180" cy="86" r="56" fill="var(--dusk)" fillOpacity="0.22" />
          {/* Stylized botanical leaf + node graph */}
          <path
            d="M180 132 C136 122 126 70 180 34 C234 70 224 122 180 132 Z"
            fill="var(--bg-surface)"
            stroke="var(--sunset)"
            strokeWidth="2.5"
          />
          <line x1="180" y1="54" x2="180" y2="128" stroke="var(--sand)" strokeWidth="2" />
          <circle cx="180" cy="68" r="5" fill="var(--sunset)" />
          <circle cx="158" cy="88" r="4" fill="var(--sand)" />
          <circle cx="202" cy="88" r="4" fill="var(--sand)" />
          <line x1="180" y1="88" x2="158" y2="88" stroke="var(--sand-muted)" strokeWidth="1.5" />
          <line x1="180" y1="88" x2="202" y2="88" stroke="var(--sand-muted)" strokeWidth="1.5" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 360 170" className="w-full h-full block" aria-hidden="true">
          <rect width="360" height="170" fill="var(--bg-night)" />
          <rect x="0" y="130" width="360" height="40" fill="var(--dusk)" fillOpacity="0.2" />
          {/* Stylized recycling loop triangle */}
          <polygon
            points="180,34 240,126 120,126"
            fill="var(--bg-surface)"
            stroke="var(--sunset)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="180" cy="34" r="7" fill="var(--sand)" />
          <circle cx="240" cy="126" r="7" fill="var(--sunset)" />
          <circle cx="120" cy="126" r="7" fill="var(--dusk)" />
          <circle cx="180" cy="96" r="14" fill="var(--bg-night)" stroke="var(--sand-muted)" strokeWidth="2" />
        </svg>
      )
  }
}

export default function ProjectsEnhanced() {
  const [active, setActive] = useState<Project | null>(null)
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  useEffect(() => {
    if (!active) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])

  const allTags = Array.from(new Set(projects.flatMap(p => p.tech)))

  const filtered = projects.filter(p => {
    const q = search.toLowerCase()
    const matchesSearch =
      p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)
    const matchesTag = !selectedTag || p.tech.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  return (
    <div className="container-responsive">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Selected full-stack, microservices, and cloud-native builds.
        </p>
      </div>

      {/* Search & Tag Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-sm">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <FiSearch
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sand-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="field-input pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            aria-pressed={selectedTag === null}
            className={`px-3 py-1 rounded-sm text-xs font-medium border transition-colors ${
              selectedTag === null
                ? 'bg-sunset text-night border-sunset'
                : 'bg-transparent text-sand-muted border-sand-muted/50 hover:border-sand hover:text-sand'
            }`}
          >
            All ({projects.length})
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
              aria-pressed={selectedTag === tag}
              className={`px-3 py-1 rounded-sm text-xs font-medium border transition-colors ${
                selectedTag === tag
                  ? 'bg-sunset text-night border-sunset'
                  : 'bg-transparent text-sand-muted border-sand-muted/50 hover:border-sand hover:text-sand'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-sand-muted mb-5">
        Showing <strong className="text-sand">{filtered.length}</strong> of {projects.length} projects
      </p>

      {/* Responsive Grid: 1 col below 700px */}
      <div className="grid grid-cols-1 bp:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <article key={p.id} className="card card-interactive flex flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => setActive(p)}
              className="text-left focus:outline-none w-full group"
              aria-label={`View details for ${p.title}`}
            >
              <div className="aspect-[360/170] w-full overflow-hidden border-b border-sand/10">
                <ProjectArtwork id={p.id} />
              </div>
            </button>

            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-display text-2xl tracking-wide text-sand mb-2 leading-tight">
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="text-left hover:text-sunset transition-colors"
                >
                  {p.title}
                </button>
              </h3>
              <p className="text-sm text-sand-muted leading-relaxed mb-4 flex-1">
                {p.short}
              </p>

              {/* Static outlined tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.tech.map(t => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-sand/10 mt-auto">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary py-1.5 px-3 text-xs"
                >
                  <FiGithub aria-hidden="true" /> Code
                </a>
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary py-1.5 px-3 text-xs"
                  >
                    <FiExternalLink aria-hidden="true" /> Live
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="ml-auto text-xs font-semibold text-sunset hover:underline"
                >
                  Details
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-14 card mt-6">
          <p className="text-sand-muted mb-4">No projects match your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('')
              setSelectedTag(null)
            }}
            className="btn btn-secondary"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="fixed inset-0 bg-night/80 backdrop-blur-sm"
            onClick={() => setActive(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 card max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto border-sand/20 shadow-glow">
            <div className="aspect-[360/150] w-full relative border-b border-sand/10">
              <ProjectArtwork id={active.id} />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project details"
                className="btn btn-secondary p-2 absolute top-3 right-3 bg-night/80"
              >
                <FiX size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <h3 id="project-modal-title" className="font-display text-3xl text-sand mb-3">
                {active.title}
              </h3>
              <p className="text-sand-muted leading-relaxed mb-6">{active.description}</p>

              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-sand-muted mb-2">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.tech.map(t => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={active.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <FiGithub aria-hidden="true" /> View on GitHub
                </a>
                {active.demo && (
                  <a
                    href={active.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <FiExternalLink aria-hidden="true" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
