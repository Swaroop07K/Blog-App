import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-[#1A1A1A] text-[#FDFCFB] hover:bg-neutral-800 uppercase tracking-widest",
      outline: "border border-[#1A1A1A] bg-transparent hover:bg-neutral-100 text-[#1A1A1A] uppercase tracking-widest",
      ghost: "hover:bg-neutral-100 text-[#1A1A1A]",
      destructive: "bg-red-600 text-white hover:bg-red-700 uppercase tracking-widest",
    }
    const sizes = {
      default: "h-11 px-6 py-2.5",
      sm: "h-9 px-4 text-[10px]",
      lg: "h-12 px-8 text-xs",
      icon: "h-10 w-10",
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center text-[11px] font-bold transition-colors focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
