import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Adapts colors for dark/light theme to ensure visibility
 * Converts black colors to zinc-400 in dark mode for better contrast
 */
export function getAdaptiveColor(color: string, isDark: boolean): string {
  // Convert black (#000000) to a visible color in dark mode
  if (color.toLowerCase() === "#000000" || color.toLowerCase() === "#000") {
    return isDark ? "#a1a1aa" : "#000000" // zinc-400 in dark mode, black in light mode
  }
  return color
}

/**
 * Adapts colors for chart lines in dark/light theme
 * Uses white instead of zinc-400 for better visibility on charts
 */
export function getAdaptiveChartColor(color: string, isDark: boolean): string {
  // Convert black (#000000) to white in dark mode for chart lines
  if (color.toLowerCase() === "#000000" || color.toLowerCase() === "#000") {
    return isDark ? "#ffffff" : "#000000" // white in dark mode, black in light mode
  }
  return color
}
