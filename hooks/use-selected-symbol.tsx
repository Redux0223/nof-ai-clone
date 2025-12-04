"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type SelectedSymbolContextValue = {
  selectedSymbol: string | null
  setSelectedSymbol: (symbol: string | null) => void
}

const SelectedSymbolContext = createContext<SelectedSymbolContextValue | undefined>(undefined)

export function SelectedSymbolProvider({ children }: { children: ReactNode }) {
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null)
  return (
    <SelectedSymbolContext.Provider value={{ selectedSymbol, setSelectedSymbol }}>
      {children}
    </SelectedSymbolContext.Provider>
  )
}

export function useSelectedSymbol(): SelectedSymbolContextValue {
  const ctx = useContext(SelectedSymbolContext)
  if (!ctx) throw new Error("useSelectedSymbol must be used within SelectedSymbolProvider")
  return ctx
}


