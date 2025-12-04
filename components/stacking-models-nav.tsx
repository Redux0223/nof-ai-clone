"use client"

import Link from "next/link"
import Image from "next/image"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AI_MODELS } from "@/lib/mock-data"

export function StackingModelsNav() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="flex items-center gap-x-1"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <span className="text-sm lg:text-base font-semibold tracking-wide hover:text-primary transition-colors duration-200 ease-in-out cursor-default">
        MODELS
      </span>
      <AnimatePresence>
        {expanded && AI_MODELS.map((model, index) => (
          <StackingModelItem
            key={model.id}
            href={`/models/${model.id}`}
            index={index}
            model={model}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

const StackingModelItem = ({
  href,
  model,
  index,
}: {
  href: string
  model: { id: string; name: string; logo: string | null }
  index: number
}) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0,
        x: -10,
        scale: 0.7
      }}
      animate={{ 
        opacity: 1,
        x: 0,
        scale: 1
      }}
      exit={{ 
        opacity: 0,
        x: -10,
        scale: 0.7
      }}
      transition={{
        duration: 0.35,
        ease: [0.34, 1.56, 0.64, 1], // 弹性缓动，创造"跳出"效果
        delay: 0.04 * index,
      }}
    >
      <Link href={href} className="block group">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-2 text-[11px] px-3 py-2 rounded-lg font-semibold backdrop-blur-xl transition-all duration-300 ease-in-out hover:shadow-lg dark:bg-gradient-to-br dark:from-primary/5 dark:via-primary/10 dark:to-transparent bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/20 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 overflow-hidden"
        >
          {/* 闪光动画层 */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent animate-shimmer" />
          
          <Image
            src={model.logo || "/placeholder.svg"}
            alt={model.name}
            width={16}
            height={16}
            className="rounded-sm flex-shrink-0 relative z-10"
          />
          <span className="relative z-10 font-bold tracking-wide whitespace-nowrap bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent group-hover:from-primary group-hover:via-foreground group-hover:to-primary transition-all duration-500">
            {model.name}
          </span>
        </motion.div>
      </Link>
    </motion.div>
  )
}
