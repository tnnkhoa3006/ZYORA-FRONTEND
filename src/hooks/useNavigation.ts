"use client"

import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export function useNavigation() {
  const router = useRouter()
  const pathname = usePathname()
  const [canGoBack, setCanGoBack] = useState(false)

  useEffect(() => {
    // Check if we can go back (if there's history)
    setCanGoBack(window.history.length > 1)
  }, [pathname])

  const goBack = () => {
    if (canGoBack) {
      router.back()
    } else {
      // Fallback to home if no history
      router.push('/')
    }
  }

  const goHome = () => {
    router.push('/')
  }

  const goTo = (path: string) => {
    router.push(path)
  }

  return {
    goBack,
    goHome,
    goTo,
    canGoBack,
    currentPath: pathname
  }
}
