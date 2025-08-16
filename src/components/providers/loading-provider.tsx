"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { usePathname } from "next/navigation"

interface LoadingContextType {
  isLoading: boolean
  setLoading: (loading: boolean) => void
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined)

export function useLoading() {
  const context = useContext(LoadingContext)
  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider")
  }
  return context
}

interface LoadingProviderProps {
  children: ReactNode
}

export function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [loadingTimer, setLoadingTimer] = useState<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  const setLoading = (loading: boolean) => {
    if (loading) {
      setIsLoading(true)
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 2000)
      setLoadingTimer(timer)
    } else {
      if (loadingTimer) {
        // Không clear timer, để nó tự tắt sau 2 giây
      } else {
        setIsLoading(false)
      }
    }
  }

  useEffect(() => {
    setLoading(true)
  }, [pathname])

  useEffect(() => {
    return () => {
      if (loadingTimer) {
        clearTimeout(loadingTimer)
      }
    }
  }, [loadingTimer])

  return <LoadingContext.Provider value={{ isLoading, setLoading }}>{children}</LoadingContext.Provider>
}
