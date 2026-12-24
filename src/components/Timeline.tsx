import { FiCalendar, FiMapPin, FiBriefcase, FiBook } from 'react-icons/fi'

type TimelineItem = {
  title: string
  organization: string
  location: string
  period: string
  description?: string
  type: 'education' | 'experience'
  achievements?: string[]
}

const items: TimelineItem[] = [
  {
    title: 'Software Engineering Degree (Graduated)',
    organization: 'ESPRIT',
    location: 'Tunisia',
    period: 'Graduated Software Engineer',
    description:
      'Earned National Engineering Diploma with specialization in full-stack web development, cloud computing, microservices, and DevOps methodologies.',
    type: 'education',
    achievements: ['Full-stack specialization', 'Cloud & DevOps focus', 'Full-Time Ready'],
  },
  {
    title: 'Full Stack Developer Intern',
    organization: 'ODC – Orange Digital Center',
    location: 'Tunisia',
    period: '2024',
    description:
      'Built training and certification management platform using React/Next.js and microservices (Node.js & Python). Designed analytics dashboards and optimized user flows for better UX.',
    type: 'experience',
    achievements: ['Training platform from scratch', 'Analytics dashboards', 'Microservices architecture'],
  },
  {
    title: 'Backend Developer Intern',
    organization: 'Kaddem University Platform',
    location: 'Tunisia',
    period: '2023',
    description:
      'Developed REST APIs with Spring Boot and implemented CI/CD pipelines with Jenkins and Docker. Containerized microservices and improved deployment speed by automating the build pipeline.',
    type: 'experience',
    achievements: ['REST API design', 'Jenkins CI/CD pipeline', 'Docker containerization'],
  },
]

export default function Timeline() {
  return (
    <div className="container-responsive">
      <div className="section-header">
        <h2 className="section-title">Experience &amp; Education</h2>
        <p className="section-subtitle">My engineering journey so far.</p>
      </div>

      <div className="relative">
        {/* Vertical dusk-to-sunset rail on desktop */}
        <div
          aria-hidden="true"
          className="hidden bp:block absolute left-5 top-0 bottom-0 w-px"
          style={{
            background: 'linear-gradient(180deg, var(--sunset) 0%, var(--dusk) 75%, transparent 100%)',
          }}
        />

        <div className="space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="relative bp:pl-14">
              {/* Node */}
              <div
                aria-hidden="true"
                className="hidden bp:flex absolute left-0 top-5 w-10 h-10 rounded-full items-center justify-center border-2 border-sunset bg-night text-sunset"
              >
                {item.type === 'education' ? (
                  <FiBook size={16} />
                ) : (
                  <FiBriefcase size={16} />
                )}
              </div>

              <article className="card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="tag">
                    {item.type === 'education' ? 'Education' : 'Experience'}
                  </span>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-sand-muted">
                    <span className="inline-flex items-center gap-1">
                      <FiCalendar aria-hidden="true" /> {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiMapPin aria-hidden="true" /> {item.location}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-2xl text-sand tracking-wide leading-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-sunset mb-3">{item.organization}</p>

                {item.description && (
                  <p className="text-sm text-sand-muted leading-relaxed mb-4">
                    {item.description}
                  </p>
                )}

                {item.achievements && (
                  <div className="flex flex-wrap gap-2">
                    {item.achievements.map(a => (
                      <span key={a} className="tag">
                        {a}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
