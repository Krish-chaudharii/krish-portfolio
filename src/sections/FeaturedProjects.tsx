import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './featured-projects.css'

type Project = {
  number: string
  name: string
  description: string
  role?: string
  status: string
  technologies: string[]
  visual: 'reliability' | 'forecast' | 'mapping' | 'campfire'
  featured?: boolean
}

const projects: Project[] = [
  {
    number: '01',
    name: 'AI Reliability & Evaluation Platform',
    description: 'A research-oriented platform for evaluating LLM reliability, comparing automated judges with human labels, and surfacing performance regressions. Tested on 150 questions, it evaluates answerable and unanswerable cases separately\u2014a view that can reveal regressions hidden by combined scores. Current work focuses on improving human-label reliability and expanding validation.',
    status: 'Research in progress',
    technologies: ['Python', 'LLM Evaluation', 'Model Evaluation'],
    visual: 'reliability',
    featured: true,
  },
  {
    number: '02',
    name: 'SPredicty',
    description: 'An AI-based skill-demand forecasting project that analyses job-market data to predict emerging technology skill demand. Built around approximately 30,000 job postings, 24 skills and 14 features, with LightGBM forecasting across multiple horizons.',
    status: 'Forecasting project',
    technologies: ['Python', 'LightGBM', 'Machine Learning', 'Feature Engineering', 'Time Series Forecasting'],
    visual: 'forecast',
  },
  {
    number: '03',
    name: 'Way_Able',
    description: 'An accessibility-focused mapping and navigation project built collaboratively. Contribution to a shared effort using open mapping and routing tools.',
    role: 'Contributor \u00b7 Collaborative project',
    status: 'Collaborative work',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Leaflet', 'OpenStreetMap', 'OSRM', 'Supabase'],
    visual: 'mapping',
  },
  {
    number: '04',
    name: 'Campfire AI',
    description: 'An AI-powered moderation and recommendation concept developed as a college mini project.',
    role: 'College mini project',
    status: 'Concept',
    technologies: ['Python', 'FastAPI', 'AI'],
    visual: 'campfire',
  },
]

function ProjectVisual({ kind, number, reducedMotion }: { kind: Project['visual']; number: string; reducedMotion: boolean }) {
  const visualRef = useRef<HTMLDivElement>(null)

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    visualRef.current?.style.setProperty('--visual-x', `${x * 8}px`)
    visualRef.current?.style.setProperty('--visual-y', `${y * 8}px`)
  }

  const reset = () => {
    visualRef.current?.style.setProperty('--visual-x', '0px')
    visualRef.current?.style.setProperty('--visual-y', '0px')
  }

  return (
    <div
      className={`project-visual project-visual--${kind}`}
      ref={visualRef}
      onPointerMove={move}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <span className="project-visual__index">FIELD NOTE / {number}</span>
      {kind === 'reliability' && <div className="reliability-visual"><span className="reliability-visual__axis">EVALUATION / TWO QUESTION TYPES</span><div className="reliability-visual__columns"><span><i /><i /><i /></span><span><i /><i /><i /></span></div><div className="reliability-visual__labels"><span>ANSWERABLE</span><span>UNANSWERABLE</span></div><b>Separate views.<br />Clearer signals.</b></div>}
      {kind === 'forecast' && <div className="forecast-visual"><span>SKILL DEMAND / HORIZONS</span><div className="forecast-visual__lines"><i /><i /><i /><i /><i /><i /></div><div className="forecast-visual__ticks"><span>NOW</span><span>HORIZON 01</span><span>HORIZON 02</span><span>HORIZON 03</span></div><b>24 <small>SKILLS</small></b></div>}
      {kind === 'mapping' && <div className="mapping-visual"><span className="mapping-visual__route mapping-visual__route--one" /><span className="mapping-visual__route mapping-visual__route--two" /><span className="mapping-visual__route mapping-visual__route--three" /><i className="mapping-visual__point mapping-visual__point--one" /><i className="mapping-visual__point mapping-visual__point--two" /><i className="mapping-visual__point mapping-visual__point--three" /><b>ACCESS / ROUTE / PLACE</b></div>}
      {kind === 'campfire' && <div className="campfire-visual"><span>MODERATION<br />RECOMMENDATION</span><i /><i /><i /><b>CONCEPT STUDY</b></div>}
    </div>
  )
}

function ProjectEntry({ project, index, reducedMotion }: { project: Project; index: number; reducedMotion: boolean }) {
  const entryRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true)
      return
    }
    const entry = entryRef.current
    if (!entry) return
    const observer = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) {
        setVisible(true)
        observer.unobserve(entry)
      }
    }, { threshold: 0.12 })
    observer.observe(entry)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <article
      ref={entryRef}
      className={`project-entry${project.featured ? ' project-entry--featured' : ''} project-entry--${project.visual}${visible ? ' is-visible' : ''}${reducedMotion ? ' is-still' : ''}`}
      style={{ '--entry-delay': `${index * 90}ms` } as CSSProperties}
    >
      <div className="project-entry__visual-wrap"><ProjectVisual kind={project.visual} number={project.number} reducedMotion={reducedMotion} /></div>
      <div className="project-entry__content">
        <div className="project-entry__eyebrow"><span>PROJECT / {project.number}</span><span>{project.status}</span></div>
        <h3>{project.name}</h3>
        <p className="project-entry__description">{project.description}</p>
        {project.role && <p className="project-entry__role">{project.role}</p>}
        <ul className="project-entry__stack" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
  )
}

export function FeaturedProjects() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="projects-section" id="work" aria-labelledby="projects-title">
      <div className="projects-section__inner">
        <header className="projects-section__header">
          <div><p className="projects-section__eyebrow"><i /> Selected work <span>/ 04 studies</span></p><h2 id="projects-title">Research into<br /><em>working systems.</em></h2></div>
          <p className="projects-section__intro">A selection of work across evaluation, forecasting and accessible technology.</p>
        </header>
        <div className="projects-list">
          {projects.map((project, index) => <ProjectEntry key={project.number} project={project} index={index} reducedMotion={reducedMotion} />)}
        </div>
        <p className="projects-section__endmark"><span>KRISH / SELECTED WORK</span><span>01 &#8212; 04</span></p>
      </div>
    </section>
  )
}
