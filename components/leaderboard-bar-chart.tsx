"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { getAdaptiveColor } from "@/lib/utils"

interface ModelData {
  id: string
  name: string
  accountValue: number
  color: string
  logo?: string
}

interface LeaderboardBarChartProps {
  models: ModelData[]
}

const CustomLabel = (props: any) => {
  const { x, y, width, value } = props
  return (
    <text
      x={x + width / 2}
      y={y - 10}
      fill="hsl(var(--foreground))"
      textAnchor="middle"
      fontSize={12}
      fontFamily="monospace"
    >
      ${value.toLocaleString()}
    </text>
  )
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          {data.logo && (
            <Image src={data.logo} alt={data.name} width={24} height={24} />
          )}
          <p className="font-semibold">{data.name}</p>
        </div>
        <p className="text-sm font-mono">
          Account Value: <span className="text-primary">${data.accountValue.toLocaleString()}</span>
        </p>
      </div>
    )
  }
  return null
}

export function LeaderboardBarChart({ models }: LeaderboardBarChartProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"

  // Create stable chart data with theme-adjusted colors
  const chartData = models.map((model, index) => ({
    name: model.name,
    shortName: model.name.split(" ").map(w => w[0]).join(""),
    accountValue: model.accountValue,
    color: getAdaptiveColor(model.color, isDark),
    originalColor: model.color,
    logo: model.logo,
    id: model.id,
    rank: index + 1,
  }))

  if (!mounted) {
    return <div className="w-full h-full flex items-center justify-center text-muted-foreground">Loading chart...</div>
  }

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 30, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              vertical={false}
              opacity={0.3}
            />
            <XAxis
              dataKey="shortName"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              domain={[0, 'auto']}
            />
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={false}
            />
            <Bar
              dataKey="accountValue"
              radius={[8, 8, 0, 0]}
              isAnimationActive={true}
              animationDuration={1000}
              animationEasing="ease-in-out"
              animationBegin={0}
            >
              <LabelList content={<CustomLabel />} position="top" />
              {chartData.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 mt-4 pt-4 border-t border-border flex-shrink-0">
        {models.map((model, index) => (
          <div key={model.id} className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {model.logo && (
                <Image 
                  src={model.logo} 
                  alt={model.name} 
                  width={20} 
                  height={20}
                  className="rounded"
                />
              )}
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: getAdaptiveColor(model.color, isDark) }}
              />
            </div>
            <span className="text-xs font-medium">
              #{index + 1} {model.name}
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              ${(model.accountValue / 1000).toFixed(1)}K
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

