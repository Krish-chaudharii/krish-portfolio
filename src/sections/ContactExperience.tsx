import { useEffect, useRef, useState, type PropsWithChildren } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './contact-experience.css'

const email = 'connectkrishchaudhary@gmail.com'

function ContactReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const elementRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true)
      return
    }
    const element = elementRef.current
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

  return <div ref={elementRef} className={`contact-reveal${visible ? ' is-visible' : ''}${reducedMotion ? ' is-still' : ''} ${className}`}>{children}</div>
}

export function ContactExperience() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-section__inner">
        <ContactReveal className="contact-section__heading">
          <p className="contact-section__eyebrow"><i /> Open conversation <span>/ 07</span></p>
          <h2 id="contact-title">LET'S BUILD<br />SOMETHING<br /><em>MEANINGFUL.</em></h2>
        </ContactReveal>
        <div className="contact-section__lower">
          <ContactReveal className="contact-section__copy">
            <p>Interested in AI, machine learning, research or engineering? Let's connect and explore opportunities to build something meaningful.</p>
            <a className="button contact-cta" href={`mailto:${email}`}><span>GET IN TOUCH</span><span className="contact-cta__arrow" aria-hidden="true">↗</span></a>
            <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          </ContactReveal>
          <ContactReveal className="contact-socials">
            <a href="https://www.linkedin.com/in/krish-chaudharii2/" target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span><span className="contact-socials__detail">Professional profile</span><span className="contact-socials__arrow" aria-hidden="true">&#8599;</span>
            </a>
            <a href="https://github.com/Krish-chaudharii" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span><span className="contact-socials__detail">Code &amp; repositories</span><span className="contact-socials__arrow" aria-hidden="true">&#8599;</span>
            </a>
          </ContactReveal>
        </div>
      </div>
    </section>
  )
}
