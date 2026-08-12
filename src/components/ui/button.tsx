import * as React from "react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: 'default' | 'outline' | 'ghost' | 'accent' | 'success';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-magenta disabled:pointer-events-none disabled:opacity-50"
    const variants = {
      default: "bg-white/10 border border-white/15 text-white backdrop-blur-md shadow-lg hover:bg-white/15 hover:border-white/25",
      accent: "bg-gradient-to-r from-[#e91e8c] to-[#3b82f6] text-white shadow-[0_0_24px_rgba(233,30,140,0.35)] hover:shadow-[0_0_36px_rgba(233,30,140,0.5)] hover:opacity-95 active:scale-[0.98]",
      success: "bg-green-500/20 border border-green-500/30 text-green-300 backdrop-blur-md hover:bg-green-500/30",
      outline: "border border-white/20 bg-white/5 text-white backdrop-blur-md hover:bg-white/10 hover:border-white/30",
      ghost: "hover:bg-white/10 text-white/80 hover:text-white",
    }
    const sizes = {
      default: "h-10 px-5 py-2",
      sm: "h-8 rounded-lg px-3 text-xs",
      lg: "h-12 rounded-xl px-8 text-base",
      icon: "h-10 w-10",
    }
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
