"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const buttonRef = useRef<HTMLDivElement>(null)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const isDark = resolvedTheme === "dark"

  const handleThemeChange = async (event: React.MouseEvent<HTMLDivElement>) => {
    const newTheme = isDark ? "light" : "dark"

    // Check if browser supports View Transitions API
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      // Get the click position relative to the viewport
      const x = event.clientX
      const y = event.clientY
      
      // Calculate the maximum radius needed to cover the entire viewport
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      // @ts-ignore - View Transitions API
      const transition = document.startViewTransition(() => {
        setTheme(newTheme)
      })

      // Wait for the transition to be ready
      await transition.ready

      // Animate with a circular reveal effect
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`
      ]

      document.documentElement.animate(
        {
          clipPath: clipPath
        },
        {
          duration: 1000,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      )
    } else {
      // Fallback for browsers without View Transitions API
      // Create a ripple effect overlay
      const x = event.clientX
      const y = event.clientY
      
      const ripple = document.createElement("div")
      ripple.style.position = "fixed"
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`
      ripple.style.width = "0"
      ripple.style.height = "0"
      ripple.style.borderRadius = "50%"
      ripple.style.transform = "translate(-50%, -50%)"
      ripple.style.pointerEvents = "none"
      ripple.style.zIndex = "9999"
      ripple.style.transition = "width 1s cubic-bezier(0.4, 0, 0.2, 1), height 1s cubic-bezier(0.4, 0, 0.2, 1), opacity 1s cubic-bezier(0.4, 0, 0.2, 1)"
      
      // Set the background color based on the new theme
      ripple.style.backgroundColor = newTheme === "dark" 
        ? "oklch(0.12 0.01 270)" 
        : "oklch(0.985 0.005 85)"
      
      document.body.appendChild(ripple)
      
      // Trigger animation after a small delay
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const size = Math.max(window.innerWidth, window.innerHeight) * 2.5
          ripple.style.width = `${size}px`
          ripple.style.height = `${size}px`
        })
      })
      
      // Change theme after a slight delay for better visual effect
      setTimeout(() => {
        setTheme(newTheme)
      }, 100)
      
      // Remove the ripple after animation
      setTimeout(() => {
        ripple.style.opacity = "0"
        setTimeout(() => {
          document.body.removeChild(ripple)
        }, 200)
      }, 1000)
    }
  }

  return (
    <div
      ref={buttonRef}
      className={cn(
        "flex w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300",
        isDark 
          ? "bg-zinc-950 border border-zinc-800" 
          : "bg-white border border-zinc-200",
        className
      )}
      onClick={handleThemeChange}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          // Create a synthetic click event for keyboard users
          const rect = buttonRef.current?.getBoundingClientRect()
          if (rect) {
            const syntheticEvent = new MouseEvent("click", {
              clientX: rect.left + rect.width / 2,
              clientY: rect.top + rect.height / 2
            }) as any
            handleThemeChange(syntheticEvent)
          }
        }
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <div className="flex justify-between items-center w-full">
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300",
            isDark 
              ? "transform translate-x-0 bg-zinc-800" 
              : "transform translate-x-8 bg-gray-200"
          )}
        >
          {isDark ? (
            <Moon 
              className="w-4 h-4 text-white" 
              strokeWidth={1.5}
            />
          ) : (
            <Sun 
              className="w-4 h-4 text-gray-700" 
              strokeWidth={1.5}
            />
          )}
        </div>
        <div
          className={cn(
            "flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300",
            isDark 
              ? "bg-transparent" 
              : "transform -translate-x-8"
          )}
        >
          {isDark ? (
            <Sun 
              className="w-4 h-4 text-gray-500" 
              strokeWidth={1.5}
            />
          ) : (
            <Moon 
              className="w-4 h-4 text-black" 
              strokeWidth={1.5}
            />
          )}
        </div>
      </div>
    </div>
  )
}

