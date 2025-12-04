"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface AnimatedGradientTextProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedGradientText({
  children,
  className,
}: AnimatedGradientTextProps) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = textRef.current
    if (!element) return

    let animationFrame: number
    let time = 0

    const animate = () => {
      time += 0.01
      
      // 动态渐变色计算
      const hue1 = (time * 50) % 360
      const hue2 = (time * 50 + 120) % 360
      const hue3 = (time * 50 + 240) % 360

      element.style.setProperty(
        "--gradient-color-1",
        `hsl(${hue1}, 70%, 60%)`
      )
      element.style.setProperty(
        "--gradient-color-2",
        `hsl(${hue2}, 70%, 55%)`
      )
      element.style.setProperty(
        "--gradient-color-3",
        `hsl(${hue3}, 70%, 50%)`
      )

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [])

  return (
    <div
      ref={textRef}
      className={cn(
        "bg-clip-text text-transparent bg-gradient-to-r from-[var(--gradient-color-1)] via-[var(--gradient-color-2)] to-[var(--gradient-color-3)] animate-gradient-shift",
        className
      )}
      style={{
        backgroundSize: "200% 200%",
        "--gradient-color-1": "hsl(0, 70%, 60%)",
        "--gradient-color-2": "hsl(120, 70%, 55%)",
        "--gradient-color-3": "hsl(240, 70%, 50%)",
      } as React.CSSProperties}
    >
      {children}
    </div>
  )
}

