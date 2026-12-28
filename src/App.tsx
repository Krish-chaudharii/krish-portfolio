import { SectionContainer } from './components/layout/SectionContainer'
import { AppShell } from './components/layout/AppShell'
import { useReducedMotion } from './hooks/useReducedMotion'
import { FeaturedProjects } from './sections/FeaturedProjects'
import { EducationJourney } from './sections/EducationJourney'
import { TechnicalCapabilities } from './sections/TechnicalCapabilities'
import { ContactExperience } from './sections/ContactExperience'

function App() {
  const reducedMotion = useReducedMotion()

  return (
    <AppShell>
    <SectionContainer
      as="section"
      className={`hero${reducedMotion ? ' hero--still' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero__ambient" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__intro rise rise--one">
          <span className="hero__kicker"><i /> Independent practice <span>/</span> 01</span>
          <span className="hero__availability"><i /> Current focus / intelligent systems</span>
        </div>

        <h1 className="hero__title rise rise--two" id="hero-title">
          <span className="hero__name">KRISH<span>.</span></span>
          <span className="hero__headline">Building at the<br className="desktop-break" /> intersection of <em>AI</em><br className="desktop-break" /> &amp; Engineering.</span>
        </h1>

        <div className="hero__lower rise rise--three">
          <p className="hero__description">I explore intelligent systems, machine learning and the reliability of AI applications.</p>
          <div className="hero__actions">
            <a className="button hero__button hero__button--primary" href="#work"><span>Explore Selected Work</span><span className="button__arrow" aria-hidden="true">↗</span></a>
            <a className="hero__contact" href="#contact">Get in Touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>

      <aside className="hero__portrait" aria-label="Portrait and personal quote">
        <div className="hero__portrait-frame">
          <img className="hero__portrait-image" src="/images/krish-profile.jpeg" alt="Krish speaking at an event while holding a microphone." />
          <span className="hero__portrait-index">K / 01</span>
          <span className="hero__portrait-caption">Curiosity<br />in practice</span>
          <span className="hero__portrait-cross">+</span>
        </div>
        <blockquote className="hero__quote">
          <p>“Things are simple, not easy.”</p>
          <cite>— Krish</cite>
        </blockquote>
        <p className="hero__specialisation"><span>Focus</span>Machine Learning<br />LLM Reliability<br />Applied Research</p>
      </aside>

      <div className="hero__edge hero__edge--left" aria-hidden="true">PERSONAL PORTFOLIO &#8212; 2026</div>
      <a className="hero__edge hero__edge--right" href="#work">Scroll to explore <span>↓</span></a>
    </SectionContainer>
    <FeaturedProjects />
    <EducationJourney />
    <TechnicalCapabilities />
    <ContactExperience />
    </AppShell>
  )
}

export default App
