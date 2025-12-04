"use client"

import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { StackingModelsNav } from "@/components/stacking-models-nav"
import { AnimatedGradientText } from "@/components/animated-gradient-text"

export function Header({ className }: { className?: string }) {
  return (
    <header className={`border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm ${className || ''}`}>
      <div className="w-full px-4 py-1 lg:py-1.5 flex items-center justify-between lg:px-1">
        <div className="flex items-center gap-3 lg:gap-4">
          <Link href="/" className="flex items-center gap-2 group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300 ease" />
              <div className="relative transition-transform duration-300 ease group-hover:scale-105">
                <AnimatedGradientText className="text-2xl lg:text-3xl font-bold leading-none tracking-tight font-tech drop-shadow-sm">
                  <div>Alpha</div>
                  <div className="-mt-0.5">Arena</div>
                </AnimatedGradientText>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-sm lg:text-base font-semibold tracking-wide font-geometric">
            <Link href="/" className="hover:text-primary transition-colors duration-300 ease">
              LIVE
            </Link>
            <span className="text-muted-foreground/50">|</span>
            <Link href="/leaderboard" className="hover:text-primary transition-colors duration-300 ease">
              LEADERBOARD
            </Link>
            <span className="text-muted-foreground/50">|</span>
            <div className="relative group/nav">
              <StackingModelsNav />
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-[10px] sm:text-xs lg:text-sm font-semibold tracking-wide font-geometric">
          <Link
            href="/waitlist"
            className="hover:text-primary transition-all duration-300 ease flex items-center gap-1.5 underline decoration-dotted underline-offset-4 hover:underline-offset-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span className="hidden sm:inline">JOIN THE PLATFORM</span>
            <span className="sm:hidden">JOIN</span> WAITLIST
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

