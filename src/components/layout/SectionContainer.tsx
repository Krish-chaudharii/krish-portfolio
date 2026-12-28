import { forwardRef, type HTMLAttributes, type PropsWithChildren } from 'react'

type SectionContainerProps = PropsWithChildren<HTMLAttributes<HTMLElement> & {
  as?: 'main' | 'section'
}>

export const SectionContainer = forwardRef<HTMLElement, SectionContainerProps>(function SectionContainer({
  as,
  className = '',
  children,
  ...props
}: SectionContainerProps, ref) {
  const Element = as ?? 'section'
  return <Element ref={ref} className={`section-container ${className}`.trim()} {...props}>{children}</Element>
})
