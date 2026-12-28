import { useEffect, useRef, useState, type PropsWithChildren } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './technical-capabilities.css'

const capabilities = [
  {
    number: '01',
    title: 'Programming languages',
    items: ['Python', 'Java', 'C++'],
  },
  {
    number: '02',
    title: 'AI & machine learning',
    items: ['Machine Learning', 'Supervised Learning', 'Predictive Modelling', 'Feature Engineering', 'Data Preprocessing', 'Model Evaluation', 'LightGBM', 'Scikit-learn', 'Time Series Forecasting'],
  },
  {
    number: '03',
    title: 'Frameworks & development',
    items: ['React', 'Vite', 'Tailwind CSS', 'FastAPI'],
  },
  {
    number: '04',
    title: 'Databases & tools',
    items: ['MySQL', 'Supabase', 'Git', 'GitHub', 'Leaflet', 'OpenStreetMap', 'OSRM'],
  },
]

function CapabilityReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true)
      return
    }
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.unobserve(element)
      }
    }, { threshold: 0.12 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [reducedMotion])

  return <div ref={ref} className={`capability-reveal${visible ? ' is-visible' : ''}${reducedMotion ? ' is-still' : ''} ${className}`}>{children}</div>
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
          <p className="capabilities-section__intro">A working set across programming, machine learning and the systems used to build and evaluate applications.</p>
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
                <p>Palo Alto Networks cybersecurity certifications</p>
              </CapabilityReveal>
              <CapabilityReveal className="learning-entry">
                <span className="learning-entry__index">L / 03</span>
                <p>Cisco Apply AI reviews</p>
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
                <strong><small>ALL-INDIA RANK</small>37</strong>
              </div>
            </CapabilityReveal>
          </section>
        </div>

        <p className="capabilities-section__endmark"><span>LANGUAGE / MODEL / SYSTEM</span><span>01 — 04</span></p>
      </div>
    </section>
  )
}
