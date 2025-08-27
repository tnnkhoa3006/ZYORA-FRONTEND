import { useEffect, useRef } from 'react'
import { tokenManager } from '@/lib/token-manager'

export function useTokenRefresh() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const checkAndRefreshToken = async () => {
      const accessToken = tokenManager.getAccessToken()
      if (!accessToken) return

      if (tokenManager.isTokenExpired()) {
        console.log('Token expired, refreshing...')
        await tokenManager.refreshAccessToken()
      }
    }

    // Check token every 30 seconds
    intervalRef.current = setInterval(checkAndRefreshToken, 30000)

    // Initial check
    checkAndRefreshToken()

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return {
    refreshToken: tokenManager.refreshAccessToken.bind(tokenManager),
    isTokenExpired: tokenManager.isTokenExpired.bind(tokenManager),
  }
}
