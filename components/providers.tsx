"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { SelectedSymbolProvider } from "@/hooks/use-selected-symbol"
import type { ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <SelectedSymbolProvider>
        {children}
      </SelectedSymbolProvider>
    </ThemeProvider>
  )
}

