"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface FlipNumberProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function FlipNumber({ value, decimals = 2, prefix = "", suffix = "", className = "" }: FlipNumberProps) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    if (value !== displayValue) {
      setDisplayValue(value)
    }
  }, [value, displayValue])

  const formattedOld = displayValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  const formattedNew = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  // Split into individual characters and detect which ones changed
  const oldChars = formattedOld.split("")
  const newChars = formattedNew.split("")

  // Pad arrays to same length
  const maxLength = Math.max(oldChars.length, newChars.length)
  while (oldChars.length < maxLength) oldChars.unshift(" ")
  while (newChars.length < maxLength) newChars.unshift(" ")

  return (
    <span className={`inline-flex ${className}`}>
      {prefix && <span>{prefix}</span>}
      {newChars.map((char, index) => {
        const oldChar = oldChars[index]
        const hasChanged = oldChar !== char
        const isDigit = /\d/.test(char)

        if (!hasChanged || !isDigit) {
          // Static character - no animation
          return (
            <span
              key={`${index}-static`}
              className="inline-block"
              style={{ minWidth: char === "," ? "0.3em" : char === "." ? "0.3em" : "0.6em" }}
            >
              {char}
            </span>
          )
        }

        const oldDigit = Number.parseInt(oldChar) || 0
        const newDigit = Number.parseInt(char) || 0
        const direction = newDigit > oldDigit ? 1 : -1

        return (
          <span
            key={`${index}-animated`}
            className="inline-block relative overflow-hidden"
            style={{
              minWidth: "0.6em",
              height: "1.2em",
              lineHeight: "1.2em",
            }}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                key={`${index}-${char}-${value}`}
                initial={{ y: direction * 100 + "%" }}
                animate={{ y: "0%" }}
                exit={{ y: direction * -100 + "%" }}
                transition={{
                  duration: 0.4,
                  ease: [0.4, 0.0, 0.2, 1],
                }}
                className="block absolute inset-0"
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        )
      })}
      {suffix && <span>{suffix}</span>}
    </span>
  )
}
