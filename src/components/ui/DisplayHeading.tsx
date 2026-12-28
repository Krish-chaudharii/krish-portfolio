import type { HTMLAttributes, PropsWithChildren } from 'react'

type DisplayHeadingProps = PropsWithChildren<HTMLAttributes<HTMLHeadingElement>> & {
  as?: 'h1' | 'h2' | 'h3'
}

export function DisplayHeading({ as: Tag = 'h2', className = '', children, ...props }: DisplayHeadingProps) {
  return <Tag className={`type-display ${className}`.trim()} {...props}>{children}</Tag>
}
