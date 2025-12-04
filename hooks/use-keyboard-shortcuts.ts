/**
 * useKeyboardShortcuts Hook
 * Manages global keyboard shortcuts for navigation and actions
 */

'use client'

import { useEffect } from 'react'

export interface KeyboardShortcutHandlers {
  onModelSelect?: (index: number) => void
  onToggleBottomPanel?: () => void
  onCloseView?: () => void
  onCommandPalette?: () => void
}

export function useKeyboardShortcuts(handlers: KeyboardShortcutHandlers) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Safety check: ensure event exists
      if (!e) return

      // Check if user is typing in an input/textarea
      const target = e.target as HTMLElement
      const isInput = 
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      // Model selection shortcuts (1-5 keys)
      if (!isInput && handlers.onModelSelect) {
        const key = e.key
        if (['1', '2', '3', '4', '5'].includes(key)) {
          e.preventDefault?.()
          const index = parseInt(key) - 1
          handlers.onModelSelect(index)
        }
      }

      // Ctrl/Cmd+B: Toggle bottom panel
      if ((e.ctrlKey || e.metaKey) && e.key === 'b' && handlers.onToggleBottomPanel) {
        e.preventDefault?.()
        handlers.onToggleBottomPanel()
      }

      // ESC: Close view
      if (e.key === 'Escape' && handlers.onCloseView) {
        e.preventDefault?.()
        handlers.onCloseView()
      }

      // Ctrl/Cmd+K: Command palette (placeholder)
      if ((e.ctrlKey || e.metaKey) && e.key === 'k' && handlers.onCommandPalette) {
        e.preventDefault?.()
        handlers.onCommandPalette()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlers])
}

