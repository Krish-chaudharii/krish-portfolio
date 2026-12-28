import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`button ${className}`.trim()} type="button" {...props}>
      <span>{children}</span><span className="button__arrow" aria-hidden="true">↗</span>
    </button>
  )
}
