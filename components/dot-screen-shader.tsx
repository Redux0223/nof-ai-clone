'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

export function DotScreenShader() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          // Warm deep gray - matching new design system
          bgColor: 'oklch(0.15 0.01 270)',
        }
      case 'light':
        return {
          // Warm cream background - matching new design system (Cursor style)
          bgColor: 'oklch(0.985 0.005 85)',
        }
      default:
        return {
          bgColor: 'oklch(0.15 0.01 270)',
        }
    }
  }

  const themeColors = getThemeColors()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    // Apply background color directly to the div
    const bgDiv = document.getElementById('static-bg-layer')
    if (bgDiv) {
      bgDiv.style.backgroundColor = themeColors.bgColor
    }
  }, [mounted, themeColors.bgColor])

  return (
    <div
      id="static-bg-layer"
      className="pointer-events-none fixed inset-0 -z-10 bg-background"
      style={mounted ? { backgroundColor: themeColors.bgColor } : undefined}
    />
  )
}
