import { FiCode, FiGlobe, FiAward, FiHeart } from 'react-icons/fi'

const traits = [
  {
    icon: FiCode,
    title: 'Clean Code Advocate',
    desc: 'Writes maintainable, well-documented code following SOLID principles and design patterns.',
  },
  {
    icon: FiGlobe,
    title: 'Multilingual',
    desc: 'Communicates fluently in English, French, and Arabic — bridging global teams easily.',
  },
  {
    icon: FiAward,
    title: 'Fast Learner',
    desc: 'Adapts quickly to new frameworks and technologies, delivering production-ready results.',
  },
  {
    icon: FiHeart,
    title: 'UX-Driven',
    desc: 'Passionate about crafting calm, accessible interfaces that users love to use.',
  },
]

const languages = [
  { lang: 'English', level: 'Professional', pct: 85 },
  { lang: 'French', level: 'Fluent', pct: 90 },
  { lang: 'Arabic', level: 'Native', pct: 100 },
]

export default function About() {
  return (
    <div className="container-responsive">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Who I am beyond the code.</p>
      </div>

      <div className="grid grid-cols-1 bp:grid-cols-2 gap-8 items-start">
        {/* Bio Column */}
        <div className="space-y-5">
          <div className="card p-6 border-l-4 border-l-sunset">
            <p className="text-sand leading-relaxed">
              I&apos;m <strong className="font-semibold text-sand">Abdennebi Souhail</strong>, a
              graduated Software Engineer from{' '}
              <strong className="text-sunset font-semibold">ESPRIT, Tunisia</strong>, specializing
              in full-stack web development, microservices, and cloud-native architecture.
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sand-muted leading-relaxed text-sm">
              With hands-on experience building microservices at scale, containerizing applications
              with Docker, and automating CI/CD pipelines using Jenkins and GitHub Actions, I bring
              both depth and breadth to engineering teams. I&apos;m driven by the challenge of
              solving real-world problems with clear, performant software.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card p-5">
              <h3 className="font-display text-xl text-sand tracking-wide mb-3">Education</h3>
              <p className="text-sm font-semibold text-sunset">ESPRIT</p>
              <p className="text-sm text-sand mt-0.5">Software Engineering Degree</p>
              <p className="text-xs text-sand-muted mt-1">Graduated Software Engineer</p>
            </div>

            <div className="card p-5">
              <h3 className="font-display text-xl text-sand tracking-wide mb-3">Languages</h3>
              <div className="space-y-2.5">
                {languages.map(l => (
                  <div key={l.lang}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-sand">{l.lang}</span>
                      <span className="text-sand-muted">{l.level}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-night overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${l.pct}%`,
                          background: 'linear-gradient(90deg, var(--dusk), var(--sunset))',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Traits Column */}
        <div className="space-y-4">
          {traits.map(trait => (
            <div key={trait.title} className="card p-5 flex items-start gap-4">
              <div className="p-2.5 rounded-sm bg-night border border-sunset/40 text-sunset shrink-0">
                <trait.icon size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-sand text-sm mb-1">{trait.title}</h3>
                <p className="text-sm text-sand-muted leading-relaxed">{trait.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
