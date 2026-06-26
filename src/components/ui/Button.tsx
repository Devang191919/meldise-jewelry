import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'ghost' | 'outline'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  to?: string
  children: React.ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-black text-white hover:bg-neutral-800',
  ghost: 'border border-black text-black hover:bg-black hover:text-white',
  outline: 'border border-neutral-200 text-neutral-900 hover:bg-neutral-50',
}

export function Button({ variant = 'primary', to, children, className = '', ...props }: ButtonProps) {
  const classes = `inline-block font-label-lg px-10 py-4 transition-colors ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
