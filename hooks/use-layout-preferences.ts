/**
 * useLayoutPreferences Hook
 * Manages layout preferences with localStorage persistence
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  LayoutPreferences,
  DEFAULT_LAYOUT_PREFERENCES,
  LAYOUT_STORAGE_KEY,
  PanelSizes,
  VerticalPanelSizes,
  HorizontalPanelSizes,
  PANEL_CHART_DEFAULT,
  PANEL_TRADE_FEED_DEFAULT,
  PANEL_TOP_AREA_DEFAULT,
  PANEL_BOTTOM_PANEL_DEFAULT,
} from '@/lib/types/layout'

export function useLayoutPreferences() {
  const [preferences, setPreferences] = useState<LayoutPreferences>(DEFAULT_LAYOUT_PREFERENCES)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LAYOUT_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as LayoutPreferences
        // Validate version
        if (parsed.version === '1.0') {
          setPreferences(parsed)
        } else {
          // Version mismatch, use defaults
          console.warn('[Layout] Version mismatch, using defaults')
        }
      } else {
        // First time visit: set sidebar to collapsed
        const firstTimePreferences: LayoutPreferences = {
          ...DEFAULT_LAYOUT_PREFERENCES,
          sidebar: {
            ...DEFAULT_LAYOUT_PREFERENCES.sidebar!,
            collapsed: true,
          },
          timestamp: Date.now(),
        }
        setPreferences(firstTimePreferences)
        // Save to localStorage
        localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(firstTimePreferences))
      }
    } catch (error) {
      console.error('[Layout] Failed to load preferences:', error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save preferences to localStorage
  const savePreferences = useCallback((newPreferences: LayoutPreferences) => {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(newPreferences))
      setPreferences(newPreferences)
    } catch (error) {
      // Handle QuotaExceededError gracefully
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.error('[Layout] localStorage quota exceeded')
        // Still update state, just don't persist
        setPreferences(newPreferences)
      } else {
        console.error('[Layout] Failed to save preferences:', error)
      }
    }
  }, [])

  // Toggle sidebar collapsed state
  const toggleSidebar = useCallback(() => {
    setPreferences((currentPreferences) => {
      const newPreferences: LayoutPreferences = {
        ...currentPreferences,
        sidebar: {
          ...currentPreferences.sidebar,
          collapsed: !currentPreferences.sidebar?.collapsed,
        } as any,
        timestamp: Date.now(),
      }
      
      // Save to localStorage
      try {
        localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(newPreferences))
      } catch (error) {
        if (error instanceof Error && error.name === 'QuotaExceededError') {
          console.error('[Layout] localStorage quota exceeded')
        } else {
          console.error('[Layout] Failed to save preferences:', error)
        }
      }
      
      return newPreferences
    })
  }, [])

  // Update panel sizes
  const updatePanelSizes = useCallback((sizes: PanelSizes) => {
    // Validate sizes
    const validatedSizes: PanelSizes = {
      chart: Math.max(0, Math.min(100, Math.round(sizes.chart))),
      tradeFeed: Math.max(0, Math.min(100, Math.round(sizes.tradeFeed))),
    }

    // Ensure sizes add up to roughly 100% (allow small tolerance)
    const total = validatedSizes.chart + validatedSizes.tradeFeed
    if (Math.abs(total - 100) > 2) {
      console.warn('[Layout] Panel sizes do not add up to 100%, using defaults', validatedSizes)
      validatedSizes.chart = PANEL_CHART_DEFAULT
      validatedSizes.tradeFeed = PANEL_TRADE_FEED_DEFAULT
    }

    const newPreferences: LayoutPreferences = {
      ...preferences,
      panelSizes: validatedSizes,
      timestamp: Date.now(),
    }
    savePreferences(newPreferences)
  }, [preferences, savePreferences])

  // Update vertical panel sizes (top area | bottom panel)
  const updateVerticalPanelSizes = useCallback((sizes: VerticalPanelSizes) => {
    // Validate sizes
    const validatedSizes: VerticalPanelSizes = {
      topArea: Math.max(0, Math.min(100, Math.round(sizes.topArea))),
      bottomPanel: Math.max(0, Math.min(100, Math.round(sizes.bottomPanel))),
    }

    // Ensure sizes add up to roughly 100% (allow small tolerance)
    const total = validatedSizes.topArea + validatedSizes.bottomPanel
    if (Math.abs(total - 100) > 2) {
      console.warn('[Layout] Vertical panel sizes do not add up to 100%, using defaults', validatedSizes)
      validatedSizes.topArea = PANEL_TOP_AREA_DEFAULT
      validatedSizes.bottomPanel = PANEL_BOTTOM_PANEL_DEFAULT
    }

    const newPreferences: LayoutPreferences = {
      ...preferences,
      verticalPanelSizes: validatedSizes,
      timestamp: Date.now(),
    }
    savePreferences(newPreferences)
  }, [preferences, savePreferences])

  // Update horizontal panel sizes (chart | trade feed)
  const updateHorizontalPanelSizes = useCallback((sizes: HorizontalPanelSizes) => {
    // Validate sizes
    const validatedSizes: HorizontalPanelSizes = {
      chart: Math.max(0, Math.min(100, Math.round(sizes.chart))),
      tradeFeed: Math.max(0, Math.min(100, Math.round(sizes.tradeFeed))),
    }

    // Ensure sizes add up to roughly 100% (allow small tolerance)
    const total = validatedSizes.chart + validatedSizes.tradeFeed
    if (Math.abs(total - 100) > 2) {
      console.warn('[Layout] Horizontal panel sizes do not add up to 100%, using defaults', validatedSizes)
      validatedSizes.chart = PANEL_CHART_DEFAULT
      validatedSizes.tradeFeed = PANEL_TRADE_FEED_DEFAULT
    }

    const newPreferences: LayoutPreferences = {
      ...preferences,
      horizontalPanelSizes: validatedSizes,
      timestamp: Date.now(),
    }
    savePreferences(newPreferences)
  }, [preferences, savePreferences])

  // Reset to defaults
  const resetLayout = useCallback(() => {
    try {
      localStorage.removeItem(LAYOUT_STORAGE_KEY)
      setPreferences(DEFAULT_LAYOUT_PREFERENCES)
    } catch (error) {
      console.error('[Layout] Failed to reset preferences:', error)
    }
  }, [])

  return {
    preferences,
    isLoaded,
    toggleSidebar,
    updatePanelSizes,
    updateVerticalPanelSizes,
    updateHorizontalPanelSizes,
    resetLayout,
    savePreferences,
  }
}

