import { authApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"

// Types
export interface User {
  id: string
  username: string
  email: string
  roles?: string[]
  location?: string
  bio?: string
  avatar?: string
  createdAt?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  accessToken?: string
  message?: string
}

export interface UserProfileResponse {
  success: boolean
  data?: User
  message?: string
}

// Auth Service Class
class AuthService {
  // Login user
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await authApiClient.post<{ accessToken: string; message: string }>(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials
      )

      if (response.success && response.data?.accessToken) {
        return {
          success: true,
          accessToken: response.data.accessToken,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Đăng nhập thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi đăng nhập",
      }
    }
  }

  // Register new user
  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      const response = await authApiClient.post<{ message: string }>(
        API_ENDPOINTS.AUTH.REGISTER,
        userData
      )

      return {
        success: response.success,
        message: response.message || response.error,
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi đăng ký",
      }
    }
  }

  // Logout user
  async logout(token: string): Promise<AuthResponse> {
    try {
      const response = await authApiClient.post(
        API_ENDPOINTS.AUTH.LOGOUT,
        {},
        { token }
      )

      return {
        success: response.success,
        message: response.message,
      }
    } catch (error) {
      // Even if logout fails on server, we should still clear local storage
      return {
        success: true,
        message: "Đăng xuất thành công",
      }
    }
  }

  // Get user profile
  async getUserProfile(token: string): Promise<UserProfileResponse> {
    try {
      const response = await authApiClient.get<any>(
        API_ENDPOINTS.USER.ME,
        { token }
      )

      if (response.success && response.data) {
        // Transform API response to match our User interface
        const userData = response.data
        const transformedUser: User = {
          id: userData._id || userData.id,
          username: userData.username || userData.name,
          email: userData.email,
          roles: userData.roles || (userData.role ? [userData.role] : []),
          location: userData.location,
          bio: userData.bio,
          avatar: userData.avatar,
          createdAt: userData.createdAt,
        }

        return {
          success: true,
          data: transformedUser,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Không thể lấy thông tin người dùng",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lấy thông tin người dùng",
      }
    }
  }

  // Update user profile
  async updateUserProfile(token: string, userData: Partial<User>): Promise<UserProfileResponse> {
    try {
      const response = await authApiClient.patch<any>(
        API_ENDPOINTS.USER.ME,
        userData,
        { token }
      )

      if (response.success && response.data) {
        // Transform API response to match our User interface
        const apiUserData = response.data
        const transformedUser: User = {
          id: apiUserData._id || apiUserData.id,
          username: apiUserData.username || apiUserData.name,
          email: apiUserData.email,
          roles: apiUserData.roles || (apiUserData.role ? [apiUserData.role] : []),
          location: apiUserData.location,
          bio: apiUserData.bio,
          avatar: apiUserData.avatar,
          createdAt: apiUserData.createdAt,
        }

        return {
          success: true,
          data: transformedUser,
          message: response.message || "Cập nhật thông tin thành công",
        }
      }

      return {
        success: false,
        message: response.error || "Cập nhật thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi cập nhật thông tin",
      }
    }
  }

  // Decode JWT token (fallback method)
  decodeJWT(token: string): Partial<User> {
    try {
      const parts = token.split(".")
      if (parts.length !== 3) {
        throw new Error("Invalid JWT format")
      }

      let payload = parts[1]
      payload = payload.replace(/-/g, "+").replace(/_/g, "/")

      while (payload.length % 4) {
        payload += "="
      }

      const binaryString = atob(payload)
      const bytes = new Uint8Array(binaryString.length)
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i)
      }
      const decoded = new TextDecoder("utf-8").decode(bytes)
      const parsed = JSON.parse(decoded)

      return {
        id: parsed.sub || parsed.id,
        username: parsed.username,
        email: parsed.email,
        roles: parsed.roles || [],
      }
    } catch (error) {
      console.error("JWT decode error:", error)
      return {
        id: "unknown",
        username: "User",
        roles: [],
      }
    }
  }
}

// Export singleton instance
export const authService = new AuthService()
