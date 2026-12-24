import { useState } from 'react'
import { IconType } from 'react-icons'
import { FiCloud, FiChevronDown } from 'react-icons/fi'
import {
  SiReact,
  SiAngular,
  SiNextdotjs,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiPython,
  SiMysql,
  SiMongodb,
  SiDocker,
  SiJenkins,
  SiGithubactions,
  SiGit,
  SiPostman,
} from 'react-icons/si'

type Skill = {
  name: string
  icon: IconType
  level: number
  years: number
  description: string
}

const categories: { title: string; items: Skill[] }[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: SiReact, level: 92, years: 4, description: 'Hooks, Context, Redux, Next.js' },
      { name: 'Angular', icon: SiAngular, level: 80, years: 2, description: 'Components, Services, RxJS' },
      { name: 'Next.js', icon: SiNextdotjs, level: 78, years: 2, description: 'SSR, API Routes, App Router' },
      { name: 'TypeScript', icon: SiTypescript, level: 85, years: 3, description: 'Types, Generics, Utilities' },
      { name: 'JavaScript', icon: SiJavascript, level: 90, years: 5, description: 'ES6+, Async/Await, DOM' },
      { name: 'HTML5', icon: SiHtml5, level: 95, years: 6, description: 'Semantic HTML, Accessibility' },
      { name: 'CSS3', icon: SiCss3, level: 90, years: 6, description: 'Flexbox, Grid, Animations' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot, level: 85, years: 3, description: 'REST APIs, Security, JPA' },
      { name: 'Node.js', icon: SiNodedotjs, level: 80, years: 4, description: 'Express, Fastify, APIs' },
      { name: 'Express', icon: SiExpress, level: 78, years: 4, description: 'Middleware, Routing' },
      { name: 'PHP', icon: SiPhp, level: 72, years: 3, description: 'Laravel, PDO' },
      { name: 'Python', icon: SiPython, level: 75, years: 3, description: 'Django, Flask, Scripts' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MySQL', icon: SiMysql, level: 82, years: 4, description: 'Queries, Optimization, Replication' },
      { name: 'MongoDB', icon: SiMongodb, level: 75, years: 3, description: 'Aggregation, Atlas' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    items: [
      { name: 'Docker', icon: SiDocker, level: 83, years: 3, description: 'Containers, Compose, Swarm' },
      { name: 'Jenkins', icon: SiJenkins, level: 76, years: 2, description: 'CI/CD Pipelines' },
      { name: 'Azure', icon: FiCloud, level: 70, years: 2, description: 'App Services, Functions' },
      { name: 'GitHub Actions', icon: SiGithubactions, level: 78, years: 2, description: 'Workflows, Automation' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit, level: 90, years: 5, description: 'Branching, Rebasing, Hooks' },
      { name: 'Postman', icon: SiPostman, level: 85, years: 4, description: 'API Testing, Collections' },
    ],
  },
]

function CircularSkill({ skill }: { skill: Skill }) {
  const { name, icon: Icon, level, years, description } = skill
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (level / 100) * circumference

  return (
    <div
      className="card p-4 flex flex-col items-center text-center group"
      title={`${name}: ${description} (${years} yrs)`}
    >
      <div className="relative w-20 h-20 mb-2">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--bg-night)"
            strokeWidth="7"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--sunset)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-sand">
          <Icon className="text-xl" aria-hidden="true" />
        </div>
      </div>

      <span className="text-sm font-semibold text-sand">{name}</span>
      <span className="text-xs text-sand-muted mt-0.5">
        {level}% · {years}y
      </span>
    </div>
  )
}

function CategoryAccordion({ category }: { category: (typeof categories)[0] }) {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="card p-5">
      <button
        type="button"
        onClick={() => setExpanded(e => !e)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="font-display text-2xl text-sand tracking-wide">
          {category.title}
        </h3>
        <FiChevronDown
          aria-hidden="true"
          className={`text-sand-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {expanded && (
        <div className="pt-4 mt-3 border-t border-sand/10 space-y-3.5">
          {category.items.map(skill => (
            <div key={skill.name}>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="flex items-center gap-2 font-medium text-sand">
                  <skill.icon className="text-sunset" aria-hidden="true" />
                  {skill.name}
                </span>
                <span className="text-xs text-sand-muted">
                  {skill.level}% · {skill.years}y
                </span>
              </div>
              <div className="h-2 rounded-full bg-night overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${skill.level}%`,
                    background: 'linear-gradient(90deg, var(--dusk), var(--sunset))',
                  }}
                />
              </div>
              <p className="text-xs text-sand-muted mt-1">{skill.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Skills() {
  const [viewMode, setViewMode] = useState<'grid' | 'detailed'>('grid')

  return (
    <div className="container-responsive">
      <div className="flex flex-col bp:flex-row bp:items-end bp:justify-between gap-4 mb-10">
        <div className="section-header mb-0">
          <h2 className="section-title">Skills &amp; Expertise</h2>
          <p className="section-subtitle">Technologies I use to design, build, and ship.</p>
        </div>

        <div className="inline-flex self-start rounded-sm border border-sand/20 bg-surface p-1 gap-1" role="group" aria-label="Skills view mode">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`px-4 py-1.5 rounded-sm text-xs font-semibold transition-colors ${
              viewMode === 'grid'
                ? 'bg-sunset text-night'
                : 'text-sand-muted hover:text-sand'
            }`}
          >
            Visual
          </button>
          <button
            type="button"
            onClick={() => setViewMode('detailed')}
            aria-pressed={viewMode === 'detailed'}
            className={`px-4 py-1.5 rounded-sm text-xs font-semibold transition-colors ${
              viewMode === 'detailed'
                ? 'bg-sunset text-night'
                : 'text-sand-muted hover:text-sand'
            }`}
          >
            Detailed
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="space-y-10">
          {categories.map(category => (
            <div key={category.title}>
              <h3 className="font-display text-2xl text-sand tracking-wide mb-4">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 bp:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.items.map(skill => (
                  <CircularSkill key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 bp:grid-cols-2 gap-6">
          {categories.map(category => (
            <CategoryAccordion key={category.title} category={category} />
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-12 grid grid-cols-2 bp:grid-cols-4 gap-4">
        {[
          { label: 'Total Skills', value: categories.reduce((acc, c) => acc + c.items.length, 0) },
          { label: 'Categories', value: categories.length },
          { label: 'Years Coding', value: '6+' },
          { label: 'Projects Built', value: '20+' },
        ].map(stat => (
          <div key={stat.label} className="card p-4 text-center">
            <div className="font-display text-3xl text-sunset leading-none mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-sand-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
