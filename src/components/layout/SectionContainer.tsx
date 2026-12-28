import type { HTMLAttributes, PropsWithChildren } from 'react'

type SectionContainerProps = PropsWithChildren<HTMLAttributes<HTMLElement> & {
  as?: 'main' | 'section'
}>

export function SectionContainer({
  as,
  className = '',
  children,
  ...props
}: SectionContainerProps) {
  const Element = as ?? 'section'
  return <Element className={`section-container ${className}`.trim()} {...props}>{children}</Element>
}
