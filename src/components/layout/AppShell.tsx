import type { PropsWithChildren } from 'react'
import { Navigation } from './Navigation'

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell" id="top">
      <Navigation />
      {children}
      <footer className="site-footer" aria-label="Site status">
        <span>Independent mind. Open questions.</span>
        <span className="site-footer__status"><i aria-hidden="true" /> System online</span>
      </footer>
    </div>
  )
}
