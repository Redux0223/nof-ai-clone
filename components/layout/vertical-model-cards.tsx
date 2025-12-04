'use client'

import { Card } from '@/components/ui/card'
import { AI_MODELS } from '@/lib/mock-data'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { ScrambleNumber } from '../scramble-number'
import { useLayoutPreferences } from '@/hooks/use-layout-preferences'

function VerticalModelCard({
  model,
  accountValue,
  previousValue,
  isCollapsed,
  onClick,
}: {
  model: any
  accountValue: number
  previousValue: number
  isCollapsed: boolean
  onClick: () => void
}) {
  const safeAccountValue = typeof accountValue === 'number' && Number.isFinite(accountValue) ? accountValue : 0
  const safePrevious = typeof previousValue === 'number' && Number.isFinite(previousValue) ? previousValue : safeAccountValue

  const isUp = safeAccountValue > safePrevious
  const isDown = safeAccountValue < safePrevious
  const trendColor = isUp ? 'text-green-500' : isDown ? 'text-red-500' : ''
  const displayName = model.name ?? model.id ?? 'Model'
  const logo = model.logo || '/placeholder.svg'

  if (isCollapsed) {
    // Icon-only mode
    return (
      <button
        onClick={onClick}
        className="block p-2 hover:bg-accent/30 transition-all duration-200 ease-in-out cursor-pointer group w-full"
        title={`${displayName}: $${safeAccountValue.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`}
      >
        <div className="flex justify-center">
          <Image
            src={logo}
            alt={displayName}
            width={32}
            height={32}
            className="rounded transition-transform duration-200 ease-in-out group-hover:scale-110"
          />
        </div>
      </button>
    )
  }

  // Expanded mode
  return (
    <button onClick={onClick} className="block w-full text-left">
      <Card className="model-card-gradient enhanced-card mx-2 mb-2 p-2.5 transition-all duration-300 ease-in-out cursor-pointer hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 group/card overflow-hidden">
        <div className="absolute inset-0 z-40 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-400">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/15 to-transparent dark:via-purple-500/10 animate-gradient-sweep" />
        </div>
        <div className="relative z-10 flex items-center gap-2.5">
          <Image
            src={logo}
            alt={displayName}
            width={32}
            height={32}
            className="rounded transition-transform duration-200 ease-in-out group-hover/card:scale-110 flex-shrink-0"
          />
          <div className="flex flex-col justify-center min-w-0 flex-1">
            <h3 className="text-[10px] font-bold leading-tight font-geometric transition-colors duration-200 ease-in-out group-hover/card:text-primary truncate">
              {displayName}
            </h3>
            <p className={`text-sm font-mono font-bold ${trendColor} leading-tight`}>
              <ScrambleNumber value={safeAccountValue} decimals={2} prefix="$" />
            </p>
          </div>
        </div>
      </Card>
    </button>
  )
}

interface VerticalModelCardsProps {
  onModelSelect?: (model: typeof AI_MODELS[0]) => void
}

const getNumber = (value: unknown, fallback = 0) => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function VerticalModelCards({ onModelSelect }: VerticalModelCardsProps) {
  const [modelData, setModelData] = useState(AI_MODELS)
  const [previousValues, setPreviousValues] = useState<Record<string, number>>({})
  const { preferences } = useLayoutPreferences()

  const isCollapsed = preferences.sidebar?.collapsed ?? false
  
  const handleModelClick = (model: typeof AI_MODELS[0]) => {
    onModelSelect?.(model)
  }

  useEffect(() => {
    // Initialize previous values
    const initial: Record<string, number> = {}
    AI_MODELS.forEach((model) => {
      const value = typeof model.accountValue === 'number' ? model.accountValue : getNumber(model.accountValue)
      initial[model.id] = value
    })
    setPreviousValues(initial)

    const interval = setInterval(() => {
      setModelData((prev) => {
        // Save old values before updating
        const oldValues: Record<string, number> = {}
        prev.forEach((model) => {
          oldValues[model.id] = typeof model.accountValue === 'number' ? model.accountValue : getNumber(model.accountValue)
        })

        const updated = prev.map((model) => {
          const currentValue = typeof model.accountValue === 'number' ? model.accountValue : getNumber(model.accountValue)
          return {
            ...model,
            accountValue: currentValue * (1 + (Math.random() - 0.5) * 0.002),
          }
        })

        // Update previous values with the old values (before this update)
        setPreviousValues(oldValues)

        return updated
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-0">
      {modelData.map((model) => (
        <VerticalModelCard
          key={model.id}
          model={model}
          accountValue={getNumber(model.accountValue)}
          previousValue={previousValues[model.id] ?? getNumber(model.accountValue)}
          isCollapsed={isCollapsed}
          onClick={() => handleModelClick(model)}
        />
      ))}
    </div>
  )
}

