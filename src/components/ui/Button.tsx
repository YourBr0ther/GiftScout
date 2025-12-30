'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary: `
    bg-[var(--sage)] text-white
    hover:bg-[var(--sage-dark)]
    shadow-[var(--shadow-md)]
    hover:shadow-[var(--shadow-lg)]
  `,
  secondary: `
    bg-[var(--terracotta)] text-white
    hover:bg-[var(--terracotta-dark)]
    shadow-[var(--shadow-md)]
    hover:shadow-[var(--shadow-lg)]
  `,
  ghost: `
    bg-transparent text-[var(--charcoal)]
    hover:bg-[var(--cream-dark)]
  `,
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-[var(--radius-sm)]',
  md: 'px-6 py-3 text-base rounded-[var(--radius-md)]',
  lg: 'px-8 py-4 text-lg rounded-[var(--radius-lg)]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2
          font-[var(--font-display)] font-semibold
          transition-colors duration-200
          cursor-pointer
          ${variants[variant]}
          ${sizes[size]}
          ${className}
        `}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 17,
        }}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button
