import type { PropsWithChildren } from 'react'
import './contact-experience.css'

const email = 'connectkrishchaudhary@gmail.com'

function ContactReveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`contact-reveal scroll-reveal ${className}`}>{children}</div>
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
            <p>Interested in AI, machine learning, research or engineering? Email me directly below, or connect through LinkedIn or GitHub.</p>
            <a className="button contact-cta" href={`mailto:${email}`} aria-label={`Email me at ${email}`}><span>EMAIL ME</span><span className="contact-cta__arrow" aria-hidden="true">↗</span></a>
            <a className="contact-email" href={`mailto:${email}`} aria-label={`Email ${email}`}>{email}</a>
          </ContactReveal>
          <ContactReveal className="contact-socials">
            <a href="https://www.linkedin.com/in/krish-chaudharii2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn: Professional profile (opens in new tab)">
              <span>LinkedIn</span><span className="contact-socials__detail">Professional profile</span><span className="contact-socials__arrow" aria-hidden="true">&#8599;</span>
            </a>
            <a href="https://github.com/Krish-chaudharii" target="_blank" rel="noopener noreferrer" aria-label="GitHub: Code &amp; repositories (opens in new tab)">
              <span>GitHub</span><span className="contact-socials__detail">Code &amp; repositories</span><span className="contact-socials__arrow" aria-hidden="true">&#8599;</span>
            </a>
          </ContactReveal>
        </div>
      </div>
    </section>
  )
}
