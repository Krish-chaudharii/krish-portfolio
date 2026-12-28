import { Wordmark } from '../ui/Wordmark'

export function Navigation() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Krish, home"><Wordmark /><span className="site-header__brand-full">KRISH<span>.</span></span></a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#work">Selected Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <span className="site-header__index"><i /> AI / ENGINEERING</span>
    </header>
  )
}
