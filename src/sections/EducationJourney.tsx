import type { PropsWithChildren } from 'react'
import './education-journey.css'

function JourneyReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`journey-reveal scroll-reveal ${className}`}>{children}</div>
}

export function EducationJourney() {
  return (
    <section className="journey-section" id="about" aria-labelledby="journey-title">
      <div className="journey-section__inner">
        <JourneyReveal className="journey-section__header">
          <div>
            <p className="journey-section__eyebrow"><i /> Education &amp; journey <span>/ 03 chapters</span></p>
            <h2 id="journey-title">Learning in<br /><em>motion.</em></h2>
          </div>
          <p className="journey-section__intro">Formal study, student leadership and entrepreneurial exposure&#8212;shaping how I learn, collaborate and build.</p>
        </JourneyReveal>

        <section className="journey-education" aria-labelledby="journey-education-title">
          <JourneyReveal className="journey-category-heading">
            <span className="journey-category-heading__number">01</span>
            <h3 id="journey-education-title">Education</h3>
            <span className="journey-category-heading__rule" />
          </JourneyReveal>
          <div className="journey-timeline" role="list">
            <JourneyReveal className="journey-timeline__item">
              <div className="journey-timeline__row" role="listitem">
                <span className="journey-timeline__marker" aria-hidden="true" />
                <div className="journey-timeline__body">
                  <p className="journey-timeline__period">Graduation: 2028</p>
                  <h4>GL Bajaj Institute of Technology &amp; Management</h4>
                  <p className="journey-timeline__program">B.Tech <span>/</span> Computer Science Engineering (Artificial Intelligence)</p>
                  <p className="journey-timeline__detail">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
                </div>
                <span className="journey-timeline__index">01 / DEGREE</span>
              </div>
            </JourneyReveal>
            <JourneyReveal className="journey-timeline__item">
              <div className="journey-timeline__row" role="listitem">
                <span className="journey-timeline__marker" aria-hidden="true" />
                <div className="journey-timeline__body">
                  <p className="journey-timeline__period">August 2024 &#8212; February 2026</p>
                  <h4>Indian Institute of Technology Ropar</h4>
                  <p className="journey-timeline__program">Hybrid Course <span>/</span> Major in Artificial Intelligence</p>
                </div>
                <span className="journey-timeline__index">02 / PROGRAMME</span>
              </div>
            </JourneyReveal>
          </div>
        </section>

        <div className="journey-chapters">
          <section className="journey-leadership" aria-labelledby="journey-leadership-title">
            <JourneyReveal className="journey-category-heading">
              <span className="journey-category-heading__number">02</span>
              <h3 id="journey-leadership-title">Leadership</h3>
              <span className="journey-category-heading__rule" />
            </JourneyReveal>
            <JourneyReveal className="journey-feature-wrap">
              <ul className="journey-bullet-list">
                <li className="journey-feature">
                  <p className="journey-feature__period">2026 &#8212; 27 <span>/ President</span></p>
                  <h4>President, Vividhata Club (2026–27)</h4>
                  <p>Leading a departmental technical club focused on technology, collaboration, student engagement and initiatives.</p>
                </li>
              </ul>
            </JourneyReveal>
          </section>

          <div className="journey-exposure">
            <section aria-labelledby="journey-entrepreneurship-title">
              <JourneyReveal className="journey-category-heading">
                <span className="journey-category-heading__number">03</span>
                <h3 id="journey-entrepreneurship-title">Entrepreneurship</h3>
                <span className="journey-category-heading__rule" />
              </JourneyReveal>
              <JourneyReveal className="journey-compact-entry-wrap">
                <ul className="journey-bullet-list journey-bullet-list--compact">
                  <li className="journey-compact-entry">
                    <p className="journey-compact-entry__period">2025 <span>/ National challenge</span></p>
                    <h4>IIT Bombay &#8212; National Entrepreneurship Challenge</h4>
                    <p>Basic Track National Finalist</p>
                    <p className="journey-compact-entry__rank">Online rank <strong>27</strong>; the team finally secured rank <strong>37</strong> in the offline round.</p>
                  </li>
                </ul>
              </JourneyReveal>
            </section>

          </div>
        </div>

        <p className="journey-section__endmark"><span>STUDY / LEAD / PARTICIPATE</span><span>01 &#8212; 03</span></p>
      </div>
    </section>
  )
}
