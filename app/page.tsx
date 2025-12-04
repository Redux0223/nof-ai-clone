"use client"

import { useState, useMemo, useEffect, useCallback, useRef } from "react"
import { Header } from "@/components/header"
import { CryptoTicker } from "@/components/crypto-ticker"
import { TradeFeed } from "@/components/trade-feed"
import { MainChart } from "@/components/main-chart"
import { ModelCards } from "@/components/model-cards"
import { CryptoCandlestickChart } from "@/components/crypto-candlestick-chart"
import { SidebarLayout } from "@/components/layout/sidebar-layout"
import { VerticalModelCards } from "@/components/layout/vertical-model-cards"
import { ModelDetailView } from "@/components/model-detail-view"
import { ResizablePanelGroup, ResizablePanel } from "@/components/ui/resizable"
import { InteractiveResizableHandle } from "@/components/resizable-handle-interactive"
import { useLayoutPreferences } from "@/hooks/use-layout-preferences"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { generateAllMockCryptoData } from "@/lib/crypto-data"
import { AI_MODELS } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"
import type { ImperativePanelHandle } from "react-resizable-panels"
import {
  PANEL_CHART_DEFAULT,
  PANEL_TRADE_FEED_DEFAULT,
  PANEL_CHART_MIN,
  PANEL_TRADE_FEED_MIN,
  PANEL_TOP_AREA_DEFAULT,
  PANEL_BOTTOM_PANEL_DEFAULT,
  PANEL_TOP_AREA_MIN,
  PANEL_BOTTOM_PANEL_MIN,
  PANEL_BOTTOM_PANEL_MAX,
} from "@/lib/types/layout"

export default function HomePage() {
  const { toast } = useToast()
  // Bottom panel crypto (for K-line chart), default to BTC
  const [bottomPanelCrypto, setBottomPanelCrypto] = useState<{
    symbol: string
    icon: string
  }>({
    symbol: 'BTC',
    icon: '/bitcoin-icon.png'
  })
  const [hasSelectedCrypto, setHasSelectedCrypto] = useState(false)
  const [selectedModel, setSelectedModel] = useState<typeof AI_MODELS[0] | null>(null)
  const [isBottomPanelCollapsed, setIsBottomPanelCollapsed] = useState(false)
  const bottomPanelRef = useRef<ImperativePanelHandle | null>(null)

  // Animation state: 'idle' | 'fading-out' | 'fading-in'
  const [animationState, setAnimationState] = useState<'idle' | 'fading-out' | 'fading-in'>('idle')
  
  // Store pending model selection
  const [pendingModel, setPendingModel] = useState<typeof AI_MODELS[0] | null>(null)

  // Layout preferences
  const { preferences, isLoaded, updateVerticalPanelSizes, updateHorizontalPanelSizes } = useLayoutPreferences()
  
  // Vertical panel sizes (top area | bottom panel)
  const [currentVerticalPanelSizes, setCurrentVerticalPanelSizes] = useState({
    topArea: preferences.verticalPanelSizes?.topArea ?? PANEL_TOP_AREA_DEFAULT,
    bottomPanel: preferences.verticalPanelSizes?.bottomPanel ?? PANEL_BOTTOM_PANEL_DEFAULT,
  })
  
  // Horizontal panel sizes (chart | trade feed)
  const [currentHorizontalPanelSizes, setCurrentHorizontalPanelSizes] = useState({
    chart: preferences.horizontalPanelSizes?.chart ?? PANEL_CHART_DEFAULT,
    tradeFeed: preferences.horizontalPanelSizes?.tradeFeed ?? PANEL_TRADE_FEED_DEFAULT,
  })

  // Generate mock data for all cryptocurrencies (cached with useMemo)
  // This ensures the data is only generated once and remains consistent
  const cryptoData = useMemo(() => generateAllMockCryptoData(), [])

  // Collapse bottom panel on initial mount to keep chart hidden
  useEffect(() => {
    bottomPanelRef.current?.collapse()
    setIsBottomPanelCollapsed(true)
  }, [])

  // Handle transition animations for model selection
  useEffect(() => {
    if (animationState === 'fading-out') {
      // Wait for fade-out animation to complete (300ms)
      const timer = setTimeout(() => {
        // Switch to the pending model or null
        setSelectedModel(pendingModel)
        setPendingModel(null)
        setAnimationState('fading-in')
      }, 300)
      
      return () => clearTimeout(timer)
    } else if (animationState === 'fading-in') {
      // After fade-in starts, return to idle state
      const timer = setTimeout(() => {
        setAnimationState('idle')
      }, 400)
      
      return () => clearTimeout(timer)
    }
  }, [animationState, pendingModel])

  const handleCryptoSelect = (symbol: string, icon: string) => {
    // Update bottom panel crypto directly (no animation needed)
    setBottomPanelCrypto({ symbol, icon })
    setHasSelectedCrypto(true)
    
    // Show toast notification (0.7s duration, auto dismiss to the right)
    toast({
      title: "K-Line Chart Updated",
      description: `Now showing ${symbol} chart`,
      duration: 700,
    })

    // Expand bottom panel smoothly when a crypto is selected first time
    if (isBottomPanelCollapsed) {
      // First, resize to the target size
      bottomPanelRef.current?.resize(PANEL_BOTTOM_PANEL_DEFAULT)
      // Then update state to trigger chart render after a brief delay
      setTimeout(() => {
        setIsBottomPanelCollapsed(false)
      }, 100)
    }
  }
  
  const handleModelSelect = (model: typeof AI_MODELS[0]) => {
    // If already showing this model, do nothing
    if (selectedModel?.id === model.id) return
    
    // Start fade-out animation
    setPendingModel(model)
    setAnimationState('fading-out')
  }

  const handleCloseChart = () => {
    // If already on main chart, do nothing
    if (!selectedModel) return
    
    // Start fade-out animation to return to main chart
    setPendingModel(null)
    setAnimationState('fading-out')
  }

  const safeModel = useMemo(() => {
    if (!selectedModel) return null
    const extended = AI_MODELS.find((m) => m.id === selectedModel.id)
    if (!extended) return selectedModel
    return { ...extended, ...selectedModel }
  }, [selectedModel])

  // Handle vertical panel resize (top area | bottom panel)
  const handleVerticalPanelLayout = useCallback((sizes: number[]) => {
    if (sizes.length === 2) {
      const newSizes = {
        topArea: sizes[0],
        bottomPanel: sizes[1],
      }
      setCurrentVerticalPanelSizes(newSizes)
      // Save to localStorage
      updateVerticalPanelSizes(newSizes)
    }
  }, [updateVerticalPanelSizes])

  // Handle horizontal panel resize (chart | trade feed)
  const handleHorizontalPanelLayout = useCallback((sizes: number[]) => {
    if (sizes.length === 2) {
      const newSizes = {
        chart: sizes[0],
        tradeFeed: sizes[1],
      }
      setCurrentHorizontalPanelSizes(newSizes)
      // Save to localStorage
      updateHorizontalPanelSizes(newSizes)
    }
  }, [updateHorizontalPanelSizes])

  // Handle double-click to reset horizontal panels
  const handleResetHorizontalPanels = useCallback(() => {
    const defaultSizes = {
      chart: PANEL_CHART_DEFAULT,
      tradeFeed: PANEL_TRADE_FEED_DEFAULT,
    }
    setCurrentHorizontalPanelSizes(defaultSizes)
    updateHorizontalPanelSizes(defaultSizes)
  }, [updateHorizontalPanelSizes])

  // Handle double-click to reset vertical panels
  const handleResetVerticalPanels = useCallback(() => {
    const defaultSizes = {
      topArea: PANEL_TOP_AREA_DEFAULT,
      bottomPanel: PANEL_BOTTOM_PANEL_DEFAULT,
    }
    setCurrentVerticalPanelSizes(defaultSizes)
    updateVerticalPanelSizes(defaultSizes)
  }, [updateVerticalPanelSizes])

  // Toggle bottom panel collapse state
  const handleToggleBottomPanel = useCallback(() => {
    setIsBottomPanelCollapsed(prev => !prev)
  }, [])

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onModelSelect: (index) => {
      if (index < AI_MODELS.length) {
        handleModelSelect(AI_MODELS[index])
      }
    },
    onToggleBottomPanel: handleToggleBottomPanel,
    onCloseView: handleCloseChart,
    onCommandPalette: () => {
      toast({
        title: "Command Palette",
        description: "Coming soon! Press Ctrl+K to open.",
      })
    },
  })

  return (
    <div className="min-h-screen lg:h-screen lg:flex lg:flex-col lg:overflow-hidden">
      <Header className="flex-none" />
      <CryptoTicker className="flex-none" onCryptoSelect={handleCryptoSelect} />

      {/* Mobile: Vertical stacking (< 1024px) */}
      <div className="lg:hidden w-full px-2 sm:px-4 py-1.5 flex flex-col gap-2 sm:gap-3">
        <div className={`chart-transition-container min-h-[400px] ${
          animationState === 'fading-out' ? 'chart-fade-out' : 
          animationState === 'fading-in' ? 'chart-fade-in' : ''
        }`}>
          {safeModel ? (
            <ModelDetailView
              model={safeModel}
              onClose={handleCloseChart}
            />
          ) : (
            <MainChart />
          )}
        </div>
        <TradeFeed />
        {/* Mobile model cards - original horizontal layout */}
        <ModelCards onModelSelect={handleModelSelect} />
        {/* Mobile: K-Line Chart */}
        {hasSelectedCrypto && (
          <CryptoCandlestickChart
            symbol={bottomPanelCrypto.symbol}
            icon={bottomPanelCrypto.icon}
            data={cryptoData[bottomPanelCrypto.symbol] || []}
            onClose={undefined}
            showCloseButton={false}
          />
        )}
      </div>

      {/* Desktop: Sidebar layout (≥ 1024px) */}
      <div className="hidden lg:flex lg:flex-1 lg:overflow-hidden">
        <SidebarLayout sidebar={<VerticalModelCards onModelSelect={handleModelSelect} />}>
          <div className="h-full flex flex-col px-1 py-2 overflow-hidden">
            <div className="flex-1 min-h-0">
              {/* Outer Vertical Panel Group: Top Area | Bottom Panel */}
              <ResizablePanelGroup
                direction="vertical"
                onLayout={handleVerticalPanelLayout}
                className="gap-3 h-full"
              >
                {/* Top Area - Contains horizontal panels (Chart | Trade Feed) */}
                <ResizablePanel
                  defaultSize={currentVerticalPanelSizes.topArea}
                  minSize={PANEL_TOP_AREA_MIN}
                  className="overflow-hidden"
                >
                  {/* Inner Horizontal Panel Group: Chart | Trade Feed */}
                  <ResizablePanelGroup
                    direction="horizontal"
                    onLayout={handleHorizontalPanelLayout}
                    className="gap-3 h-full"
                  >
                    {/* Chart Panel */}
                    <ResizablePanel
                      defaultSize={currentHorizontalPanelSizes.chart}
                      minSize={PANEL_CHART_MIN}
                      className="overflow-hidden"
                    >
                      <div className={`chart-transition-container h-full min-h-0 min-w-0 ${
                        animationState === 'fading-out' ? 'chart-fade-out' : 
                        animationState === 'fading-in' ? 'chart-fade-in' : ''
                      }`}>
                        {safeModel ? (
                          <ModelDetailView
                            model={safeModel}
                            onClose={handleCloseChart}
                          />
                        ) : (
                          <MainChart />
                        )}
                      </div>
                    </ResizablePanel>

                    {/* Horizontal Handle */}
                    <InteractiveResizableHandle
                      onDoubleClick={handleResetHorizontalPanels}
                      panelSizes={currentHorizontalPanelSizes}
                    />

                    {/* Trade Feed Panel */}
                    <ResizablePanel
                      defaultSize={currentHorizontalPanelSizes.tradeFeed}
                      minSize={PANEL_TRADE_FEED_MIN}
                      className="min-w-[300px] max-w-[600px] overflow-hidden"
                    >
                      <TradeFeed />
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </ResizablePanel>

                {/* Vertical Handle with double-click reset */}
                <InteractiveResizableHandle
                  onDoubleClick={handleResetVerticalPanels}
                  panelSizes={currentVerticalPanelSizes}
                />

                {/* Bottom Panel - Crypto K-Line Chart (collapsible) */}
                <ResizablePanel
                  ref={bottomPanelRef}
                  defaultSize={currentVerticalPanelSizes.bottomPanel}
                  minSize={PANEL_BOTTOM_PANEL_MIN}
                  maxSize={PANEL_BOTTOM_PANEL_MAX}
                  collapsible={true}
                  collapsedSize={0}
                  onCollapse={() => setIsBottomPanelCollapsed(true)}
                  onExpand={() => setIsBottomPanelCollapsed(false)}
                  className="overflow-hidden"
                >
                  {!isBottomPanelCollapsed && (
                    <CryptoCandlestickChart
                      symbol={bottomPanelCrypto.symbol}
                      icon={bottomPanelCrypto.icon}
                      data={cryptoData[bottomPanelCrypto.symbol] || []}
                      onClose={undefined}
                      showCloseButton={false}
                    />
                  )}
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </div>
        </SidebarLayout>
      </div>
    </div>
  )
}
