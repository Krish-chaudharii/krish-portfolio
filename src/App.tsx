import { useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { SectionContainer } from './components/layout/SectionContainer'
import { AppShell } from './components/layout/AppShell'
import { useReducedMotion } from './hooks/useReducedMotion'
import { FeaturedProjects } from './sections/FeaturedProjects'

function App() {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const pointer = useRef({ x: 0, y: 0, frame: 0 })

  const movePointer = (event: ReactPointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current.x = event.clientX - bounds.left
    pointer.current.y = event.clientY - bounds.top
    if (pointer.current.frame) return
    pointer.current.frame = window.requestAnimationFrame(() => {
      const hero = heroRef.current
      if (hero) {
        hero.style.setProperty('--pointer-x', `${pointer.current.x}px`)
        hero.style.setProperty('--pointer-y', `${pointer.current.y}px`)
        hero.style.setProperty('--drift-x', `${(pointer.current.x / bounds.width - .5) * 12}px`)
        hero.style.setProperty('--drift-y', `${(pointer.current.y / bounds.height - .5) * 10}px`)
      }
      pointer.current.frame = 0
    })
  }

  return (
    <AppShell>
    <SectionContainer
      as="main"
      id="main"
      className={`hero${reducedMotion ? ' hero--still' : ''}`}
      aria-labelledby="hero-title"
      ref={heroRef}
      onPointerMove={movePointer}
      onPointerLeave={() => {
        heroRef.current?.style.setProperty('--pointer-x', '78%')
        heroRef.current?.style.setProperty('--pointer-y', '38%')
        heroRef.current?.style.setProperty('--drift-x', '0px')
        heroRef.current?.style.setProperty('--drift-y', '0px')
      }}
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

      <aside className="hero__portrait" aria-label="Personal profile mark">
        <div className="hero__portrait-frame" aria-hidden="true">
          <span className="hero__portrait-index">K / 01</span>
          <span className="hero__portrait-mark">K<span>.</span></span>
          <span className="hero__portrait-caption">Curiosity<br />in practice</span>
          <span className="hero__portrait-cross">+</span>
        </div>
        <p className="hero__specialisation"><span>Focus</span>Machine Learning<br />LLM Reliability<br />Applied Research</p>
      </aside>

      <div className="hero__edge hero__edge--left" aria-hidden="true">PERSONAL PORTFOLIO &#8212; 2026</div>
      <a className="hero__edge hero__edge--right" href="#work">Scroll to explore <span>↓</span></a>
    </SectionContainer>
    <FeaturedProjects />
    </AppShell>
  )
}

export default App
