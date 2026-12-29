import type { PropsWithChildren } from 'react'
import { CustomCursor } from '../effects/CustomCursor'
import { ScrollOrchestrator } from '../effects/ScrollOrchestrator'
import { Navigation } from './Navigation'

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <CustomCursor />
      <ScrollOrchestrator />
      <Navigation />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__main">
            <a className="site-footer__brand" href="#top" aria-label="KRISH, home">KRISH<span>.</span></a>
            <p className="site-footer__position">Building at the intersection of AI &amp; Engineering.</p>
            <nav className="site-footer__nav" aria-label="Footer navigation">
              <a href="#top">Home</a>
              <a href="#work">Selected Work</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </nav>
            <a className="site-footer__back-top" href="#top"><span>Back to top</span><span aria-hidden="true">&#8593;</span></a>
          </div>
          <div className="site-footer__base">
            <span>Copyright &copy; 2026 Krish</span>
            <span>Independent practice / AI &amp; Engineering</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
