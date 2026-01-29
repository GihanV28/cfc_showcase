'use client'

import { cn } from '@/lib/utils/cn'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  glow?: boolean
}

export default function Card({ 
  className, 
  hover = false, 
  glow = false,
  children, 
  ...props 
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-background-card rounded-xl border border-primary/10 shadow-card overflow-hidden',
        hover && 'transition-all duration-300 hover:border-primary/30 hover:shadow-glow-sm hover:-translate-y-1 cursor-pointer',
        glow && 'shadow-glow',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Card Header
interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div className={cn('p-6 border-b border-primary/10', className)} {...props}>
      {children}
    </div>
  )
}

// Card Content
interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return (
    <div className={cn('p-6', className)} {...props}>
      {children}
    </div>
  )
}

// Card Footer
interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  )
}
