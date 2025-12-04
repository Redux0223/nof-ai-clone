"use client"

import { useEffect, useRef, useState } from "react"

interface ScrambleNumberProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function ScrambleNumber({
  value,
  decimals = 2,
  prefix = "",
  suffix = "",
  className = "",
}: ScrambleNumberProps) {
  const prevValueRef = useRef(value)
  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const lastUpdateRef = useRef<number>(0)
  const durationMs = 600 // 动画持续时间
  const FPS_TARGET = 30 // 🚀 性能优化：降低帧率从60fps到30fps，减少一半的重绘

  const [displayValue, setDisplayValue] = useState<number>(value)

  // 数值插值（线性）
  useEffect(() => {
    const startVal = prevValueRef.current
    const endVal = value
    if (startVal === endVal) return

    // 取消上一次动画
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startTimeRef.current = null
    lastUpdateRef.current = 0

    const step = (ts: number) => {
      if (startTimeRef.current == null) startTimeRef.current = ts
      const elapsed = ts - startTimeRef.current
      
      // 🚀 性能优化：节流更新频率，只在达到目标帧间隔时更新
      const frameInterval = 1000 / FPS_TARGET
      if (ts - lastUpdateRef.current < frameInterval && elapsed < durationMs) {
        rafRef.current = requestAnimationFrame(step)
        return
      }
      lastUpdateRef.current = ts

      const t = Math.min(1, elapsed / durationMs)

      // 使用 easeOutCubic 缓动函数，让动画更流畅
      const eased = 1 - Math.pow(1 - t, 3)
      const current = startVal + (endVal - startVal) * eased
      setDisplayValue(current)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        prevValueRef.current = endVal
      }
    }

    rafRef.current = requestAnimationFrame(step)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value])

  const formatted = displayValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span className={className}>{`${prefix}${formatted}${suffix}`}</span>
  )
}

