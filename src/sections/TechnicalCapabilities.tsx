import type { PropsWithChildren } from 'react'
import './technical-capabilities.css'

const capabilities = [
  {
    number: '01',
    title: 'Programming languages',
    items: ['Python', 'Java'],
  },
  {
    number: '02',
    title: 'AI & machine learning',
    items: ['Machine Learning', 'Supervised Learning', 'Predictive Modelling', 'Time Series Forecasting', 'Feature Engineering', 'Data Preprocessing', 'Model Evaluation', 'LLM Evaluation', 'AI Reliability'],
  },
  {
    number: '03',
    title: 'Libraries & frameworks',
    items: ['Scikit-learn', 'LightGBM', 'React', 'FastAPI', 'Tailwind CSS'],
  },
  {
    number: '04',
    title: 'Databases & tools',
    items: ['MySQL', 'Supabase', 'Git', 'GitHub', 'Vite'],
  },
  {
    number: '05',
    title: 'Mapping & routing',
    items: ['Leaflet', 'OpenStreetMap', 'OSRM'],
  },
]

function CapabilityReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`capability-reveal scroll-reveal ${className}`}>{children}</div>
}

export function TechnicalCapabilities() {
  return (
    <section className="capabilities-section" id="skills" aria-labelledby="capabilities-title">
      <div className="capabilities-section__inner">
        <CapabilityReveal className="capabilities-section__header">
          <div>
            <p className="capabilities-section__eyebrow"><i /> Technical profile <span>/ skills &amp; learning</span></p>
            <h2 id="capabilities-title">Tools for<br /><em>the work.</em></h2>
          </div>
          <p className="capabilities-section__intro">A working set spanning programming, AI/ML methods and application development&#8212;grouped by how each skill is used.</p>
        </CapabilityReveal>

        <div className="capability-list" aria-label="Technical skills">
          {capabilities.map((category) => (
            <CapabilityReveal className="capability-row" key={category.number}>
              <article className="capability-group">
                <span className="capability-group__index">{category.number} <i aria-hidden="true">/</i></span>
                <h3>{category.title}</h3>
                <ul aria-label={category.title}>
                  {category.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            </CapabilityReveal>
          ))}
        </div>

        <div className="capabilities-section__lower">
          <section className="learning-section" aria-labelledby="learning-title">
            <CapabilityReveal className="capability-subsection-heading">
              <p className="capabilities-section__eyebrow"><i /> Ongoing learning</p>
              <h3 id="learning-title">Study &amp; review</h3>
            </CapabilityReveal>
            <div className="learning-list">
              <CapabilityReveal className="learning-entry">
                <span className="learning-entry__index">L / 01</span>
                <p>AWS Machine Learning Foundations</p>
              </CapabilityReveal>
              <CapabilityReveal className="learning-entry">
                <span className="learning-entry__index">L / 02</span>
                <p>Palo Alto Networks cybersecurity certification study</p>
              </CapabilityReveal>
              <CapabilityReveal className="learning-entry">
                <span className="learning-entry__index">L / 03</span>
                <p>Cisco Apply AI review</p>
              </CapabilityReveal>
            </div>
          </section>

          <section className="achievement-section" aria-labelledby="achievement-title">
            <CapabilityReveal className="capability-subsection-heading">
              <p className="capabilities-section__eyebrow"><i /> Selected achievement</p>
              <h3 id="achievement-title">National finalist.</h3>
            </CapabilityReveal>
            <CapabilityReveal className="achievement-feature">
              <p className="achievement-feature__context">IIT Bombay <span>/</span> National Entrepreneurship Challenge 2025</p>
              <div className="achievement-feature__result">
                <span>Basic Track<br />National Finalist</span>
                <strong><small>OFFLINE TEAM RANK</small>37</strong>
              </div>
            </CapabilityReveal>
          </section>
        </div>

        <p className="capabilities-section__endmark"><span>LANGUAGE / MODEL / SYSTEM</span><span>01 — 05</span></p>
      </div>
    </section>
  )
}
