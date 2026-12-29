import { type CSSProperties } from 'react'
import './featured-projects.css'

type ProjectImage = {
  src: string
  alt: string
  width: number
  height: number
}

type Project = {
  number: string
  name: string
  description: string
  contribution: string
  image?: ProjectImage
  role?: string
  status: string
  technologies: string[]
  visual: 'reliability' | 'forecast' | 'mapping'
  featured?: boolean
}

const projects: Project[] = [
  {
    number: '01',
    name: 'AI Reliability & Evaluation Platform',
    description: 'Combined evaluation scores can hide LLM performance regressions. This research platform evaluates LLM reliability by comparing automated judges with human labels and reviewing answerable and unanswerable questions separately.',
    contribution: 'Tested on 150 questions, the separate-view evaluation can surface regressions hidden by combined scores. Current work focuses on improving human-label reliability and expanding validation.',
    status: 'Research in progress',
    technologies: ['Python', 'LLM Evaluation', 'AI Reliability'],
    visual: 'reliability',
    featured: true,
  },
  {
    number: '02',
    name: 'SPredicty',
    description: 'SPredicty addresses the problem of anticipating emerging technology skill demand from job-market data. It analyses job-market postings to predict which technology skills are emerging in demand.',
    contribution: 'Built around approximately 30,000 job postings, 24 skills and 14 features, using LightGBM to forecast demand across multiple horizons.',
    image: {
      src: '/images/spredicty-predictions.jpg',
      alt: 'SPredicty command-line output showing its top five predicted skills for 25 June 2026 — Python, Git, Scala, TensorFlow and Java — with recursive backtest metrics.',
      width: 1200,
      height: 750,
    },
    status: 'Forecasting project',
    technologies: ['Python', 'LightGBM', 'Machine Learning', 'Feature Engineering', 'Time Series Forecasting'],
    visual: 'forecast',
  },
  {
    number: '03',
    name: 'Way_Able',
    description: 'Way_Able addresses accessibility in mapping and navigation, built collaboratively as a shared effort.',
    contribution: 'Contributed to the shared implementation, which combines React, Vite and Tailwind CSS with Leaflet, OpenStreetMap and OSRM for open mapping and routing, alongside Supabase.',
    image: {
      src: '/images/wayable-home.jpg',
      alt: 'WayAble landing page with the headline "Don\'t just find the destination. Make the whole journey accessible." and buttons to check a journey or find nearby hospitals.',
      width: 1200,
      height: 750,
    },
    role: 'Contributor \u00b7 Collaborative project',
    status: 'Collaborative work',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Leaflet', 'OpenStreetMap', 'OSRM', 'Supabase'],
    visual: 'mapping',
  },
]

function ProjectVisual({ project }: { project: Project }) {
  const { image, number, visual: kind } = project

  return (
    <div
      className={`project-visual project-visual--${kind}${image ? ' project-visual--image' : ''}`}
      aria-hidden={image ? undefined : true}
    >
      <span className="project-visual__index" aria-hidden="true">FIELD NOTE / {number}</span>
      {image ? (
        <img
          className="project-visual__image"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <>
          {kind === 'reliability' && <div className="reliability-visual"><span className="reliability-visual__axis">EVALUATION / TWO QUESTION TYPES</span><div className="reliability-visual__columns"><span><i /><i /><i /></span><span><i /><i /><i /></span></div><div className="reliability-visual__labels"><span>ANSWERABLE</span><span>UNANSWERABLE</span></div><b>Separate views.<br />Clearer signals.</b></div>}
          {kind === 'forecast' && <div className="forecast-visual"><span>SKILL DEMAND / HORIZONS</span><div className="forecast-visual__lines"><i /><i /><i /><i /><i /><i /></div><div className="forecast-visual__ticks"><span>NOW</span><span>HORIZON 01</span><span>HORIZON 02</span><span>HORIZON 03</span></div><b>24 <small>SKILLS</small></b></div>}
          {kind === 'mapping' && <div className="mapping-visual"><span className="mapping-visual__route mapping-visual__route--one" /><span className="mapping-visual__route mapping-visual__route--two" /><span className="mapping-visual__route mapping-visual__route--three" /><i className="mapping-visual__point mapping-visual__point--one" /><i className="mapping-visual__point mapping-visual__point--two" /><i className="mapping-visual__point mapping-visual__point--three" /><b>ACCESS / ROUTE / PLACE</b></div>}
        </>
      )}
    </div>
  )
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={`project-entry scroll-reveal${project.featured ? ' project-entry--featured' : ''} project-entry--${project.visual}`}
      style={{ '--entry-delay': `${index * 90}ms` } as CSSProperties}
    >
      <div className="project-entry__visual-wrap"><ProjectVisual project={project} /></div>
      <div className="project-entry__content">
        <div className="project-entry__eyebrow"><span>PROJECT / {project.number}</span><span>{project.status}</span></div>
        <h3>{project.name}</h3>
        <p className="project-entry__description">{project.description}</p>
        <p className="project-entry__contribution"><span>Technical contribution</span>{project.contribution}</p>
        {project.role && <p className="project-entry__role">{project.role}</p>}
        <ul className="project-entry__stack" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
  )
}

export function FeaturedProjects() {
  return (
    <section className="projects-section" id="work" aria-labelledby="projects-title">
      <div className="projects-section__inner">
        <header className="projects-section__header">
          <div><p className="projects-section__eyebrow"><i /> Selected work <span>/ 03 studies</span></p><h2 id="projects-title">Research into<br /><em>working systems.</em></h2></div>
          <p className="projects-section__intro">A selection of work across evaluation, forecasting and accessible technology.</p>
        </header>
        <div className="projects-list">
          {projects.map((project, index) => <ProjectEntry key={project.number} project={project} index={index} />)}
        </div>
        <p className="projects-section__endmark"><span>KRISH / SELECTED WORK</span><span>01 &#8212; 03</span></p>
      </div>
    </section>
  )
}
