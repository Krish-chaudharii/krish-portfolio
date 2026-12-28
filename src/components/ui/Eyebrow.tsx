import type { PropsWithChildren } from 'react'

export function Eyebrow({ children }: PropsWithChildren) {
  return <p className="eyebrow"><span className="eyebrow__rule" aria-hidden="true" />{children}</p>
}
