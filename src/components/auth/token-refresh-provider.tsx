"use client"

import { useTokenRefresh } from '@/hooks'
import { useAuth } from './auth-context'
import { useEffect } from 'react'

export function TokenRefreshProvider({ children }: { children: React.ReactNode }) {
  const { refreshToken } = useAuth()
  const { isTokenExpired } = useTokenRefresh()

  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (!document.hidden && isTokenExpired()) {
        console.log('Page became visible and token is expired, refreshing...')
        await refreshToken()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [refreshToken, isTokenExpired])

  return <>{children}</>
}
