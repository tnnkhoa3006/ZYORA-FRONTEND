"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { authService, type User } from "@/services"
import { tokenManager } from "@/lib/token-manager"

interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>
  register: (username: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>
  logout: () => Promise<void>
  fetchUserProfile: () => Promise<void>
  updateProfile: (userData: Partial<User>) => Promise<{ success: boolean; message?: string }>
  isLoading: boolean
  refreshToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for existing token on mount
  useEffect(() => {
    const savedToken = tokenManager.getAccessToken()
    const savedUser = localStorage.getItem("auth_user")

    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const fetchUserProfile = async () => {
    if (!token) return

    try {
      const response = await authService.getUserProfile(token)
      
      if (response.success && response.data) {
        setUser(response.data)
        localStorage.setItem("auth_user", JSON.stringify(response.data))
      }
    } catch (error) {
      console.error("Error fetching user profile:", error)
    }
  }

  const updateProfile = async (userData: Partial<User>) => {
    if (!token) {
      return { success: false, message: "Chưa đăng nhập" }
    }

    try {
      const response = await authService.updateUserProfile(token, userData)
      
      if (response.success && response.data) {
        setUser(response.data)
        localStorage.setItem("auth_user", JSON.stringify(response.data))
        return { success: true, message: response.message }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: `Lỗi kết nối: ${error.message}` }
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await authService.login({ email, password })

      if (response.success && response.accessToken && response.refreshToken) {
        // Store tokens using token manager
        tokenManager.setTokens(response.accessToken, response.refreshToken, response.expiresIn)
        setToken(response.accessToken)

        // Fetch user profile
        const userResponse = await authService.getUserProfile(response.accessToken)
        
        if (userResponse.success && userResponse.data) {
          setUser(userResponse.data)
          localStorage.setItem("auth_user", JSON.stringify(userResponse.data))
        } else {
          // Fallback: decode từ JWT token
          const userData = authService.decodeJWT(response.accessToken)
          const fallbackUser: User = {
            id: userData.id || "unknown",
            username: userData.username || "User",
            email: email,
            roles: userData.roles || [],
          }
          setUser(fallbackUser)
          localStorage.setItem("auth_user", JSON.stringify(fallbackUser))
        }

        return { success: true, message: response.message }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: `Lỗi kết nối: ${error.message}` }
    }
  }

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await authService.register({ username, email, password })
      return { success: response.success, message: response.message }
    } catch (error: any) {
      return { success: false, message: `Lỗi kết nối: ${error.message}` }
    }
  }

  const logout = async () => {
    try {
      if (token) {
        const refreshToken = tokenManager.getRefreshToken()
        await authService.logout(token, refreshToken || undefined)
      }
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setUser(null)
      setToken(null)
      tokenManager.clearTokens()
      localStorage.removeItem("auth_user")
    }
  }

  const refreshToken = async (): Promise<string | null> => {
    return await tokenManager.refreshAccessToken()
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, fetchUserProfile, updateProfile, isLoading, refreshToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
