import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ children, className, type = 'button', ...props }: ButtonProps) {
  const classes = className ? `button ${className}` : 'button'

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
