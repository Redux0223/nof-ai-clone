/**
 * Layout Types for Alpha Arena
 * Defines types for layout preferences and state management
 */

export type LayoutMode = 'sidebar' | 'resizable' | 'grid' | 'tabbed' | 'floating'

export interface SidebarPreferences {
  collapsed: boolean
  width: number // in pixels
}

export interface PanelSizes {
  chart: number // Percentage (0-100)
  tradeFeed: number // Percentage (0-100)
}

export interface VerticalPanelSizes {
  topArea: number // Percentage (0-100)
  bottomPanel: number // Percentage (0-100)
}

export interface HorizontalPanelSizes {
  chart: number // Percentage (0-100)
  tradeFeed: number // Percentage (0-100)
}

export interface LayoutPreferences {
  version: '1.0'
  mode: LayoutMode
  sidebar?: SidebarPreferences
  panelSizes?: PanelSizes
  verticalPanelSizes?: VerticalPanelSizes
  horizontalPanelSizes?: HorizontalPanelSizes
  timestamp: number
}

export const DEFAULT_LAYOUT_PREFERENCES: LayoutPreferences = {
  version: '1.0',
  mode: 'sidebar',
  sidebar: {
    collapsed: false,
    width: 220, // Default expanded width
  },
  panelSizes: {
    chart: 65,
    tradeFeed: 35,
  },
  timestamp: Date.now(),
}

export const SIDEBAR_COLLAPSED_WIDTH = 60 // Icon-only mode
export const SIDEBAR_EXPANDED_WIDTH = 220 // Full mode

// Panel constraints - Horizontal (Chart | Trade Feed)
export const PANEL_CHART_DEFAULT = 65 // Default chart panel size (%)
export const PANEL_CHART_MIN = 40 // Minimum chart panel size (%)
export const PANEL_CHART_MIN_PX = 500 // Minimum chart panel size (px)
export const PANEL_TRADE_FEED_DEFAULT = 35 // Default trade feed panel size (%)
export const PANEL_TRADE_FEED_MIN = 20 // Minimum trade feed panel size (%)
export const PANEL_TRADE_FEED_MIN_PX = 300 // Minimum trade feed panel size (px)

// Panel constraints - Vertical (Top Area | Bottom Panel)
export const PANEL_TOP_AREA_DEFAULT = 55 // Default top area size (%)
export const PANEL_TOP_AREA_MIN = 35 // Minimum top area size (%)
export const PANEL_BOTTOM_PANEL_DEFAULT = 45 // Default bottom panel size (%)
export const PANEL_BOTTOM_PANEL_MIN = 25 // Minimum bottom panel size (%)
export const PANEL_BOTTOM_PANEL_MAX = 65 // Maximum bottom panel size (%)

// LocalStorage key
export const LAYOUT_STORAGE_KEY = 'alpha-arena:layout-v1'

