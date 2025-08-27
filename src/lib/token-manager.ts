import { authService } from "@/services"

interface TokenData {
  accessToken: string
  refreshToken: string
  expiresAt: number
}

class TokenManager {
  private static instance: TokenManager
  private refreshPromise: Promise<TokenData | null> | null = null

  private constructor() {}

  static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager()
    }
    return TokenManager.instance
  }

  // Store tokens
  setTokens(accessToken: string, refreshToken: string, expiresIn: number = 900): void {
    const expiresAt = Date.now() + (expiresIn * 1000)
    
    localStorage.setItem('auth_token', accessToken)
    localStorage.setItem('refresh_token', refreshToken)
    localStorage.setItem('token_expires_at', expiresAt.toString())
  }

  // Get access token
  getAccessToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  // Get refresh token
  getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token')
  }

  // Get token expiration time
  getTokenExpiresAt(): number | null {
    const expiresAt = localStorage.getItem('token_expires_at')
    return expiresAt ? parseInt(expiresAt) : null
  }

  // Check if token is expired or will expire soon (within 1 minute)
  isTokenExpired(): boolean {
    const expiresAt = this.getTokenExpiresAt()
    if (!expiresAt) return true
    
    // Consider token expired if it expires within 1 minute
    return Date.now() >= (expiresAt - 60000)
  }

  // Clear all tokens
  clearTokens(): void {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('token_expires_at')
  }

  // Refresh access token
  async refreshAccessToken(): Promise<string | null> {
    const refreshToken = this.getRefreshToken()
    if (!refreshToken) {
      this.clearTokens()
      return null
    }

    // Prevent multiple simultaneous refresh requests
    if (this.refreshPromise) {
      const result = await this.refreshPromise
      return result?.accessToken || null
    }

    this.refreshPromise = this.performRefresh(refreshToken)
    const result = await this.refreshPromise
    this.refreshPromise = null

    return result?.accessToken || null
  }

  private async performRefresh(refreshToken: string): Promise<TokenData | null> {
    try {
      const response = await authService.refreshToken(refreshToken)
      
      if (response.success && response.accessToken) {
        const tokenData: TokenData = {
          accessToken: response.accessToken,
          refreshToken: refreshToken, // Keep the same refresh token
          expiresAt: Date.now() + ((response.expiresIn || 900) * 1000)
        }
        
        // Update stored tokens
        this.setTokens(tokenData.accessToken, tokenData.refreshToken, response.expiresIn)
        
        return tokenData
      } else {
        // Refresh failed, clear tokens
        this.clearTokens()
        return null
      }
    } catch (error) {
      console.error('Token refresh failed:', error)
      this.clearTokens()
      return null
    }
  }

  // Get valid access token (refresh if needed)
  async getValidAccessToken(): Promise<string | null> {
    const accessToken = this.getAccessToken()
    
    if (!accessToken) {
      return null
    }

    if (this.isTokenExpired()) {
      return await this.refreshAccessToken()
    }

    return accessToken
  }
}

export const tokenManager = TokenManager.getInstance()
