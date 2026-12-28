import { Wordmark } from '../ui/Wordmark'

export function Navigation() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Krish, home"><Wordmark /></a>
      <span className="site-header__descriptor">Portfolio / 2025—26</span>
      <a className="site-header__index" href="#main">Index <span aria-hidden="true">↗</span></a>
    </header>
  )
}
