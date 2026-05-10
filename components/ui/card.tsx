import { type ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("bg-white border rounded-xl shadow-sm", className)}>
      {children}
    </div>
  )
}
