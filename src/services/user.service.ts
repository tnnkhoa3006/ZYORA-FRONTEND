import { authApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"

// Types
export interface AdminUser {
  _id: string
  username: string
  email: string
  role: string
  createdAt: string
  isActive: boolean
}

export interface UserUpdateData {
  username?: string
  email?: string
  role?: string
  isActive?: boolean
}

export interface UsersResponse {
  success: boolean
  data?: AdminUser[]
  message?: string
}

export interface UserResponse {
  success: boolean
  data?: AdminUser
  message?: string
}

// User Management Service Class
class UserService {
  // Get all users (admin only)
  async getAllUsers(token: string): Promise<UsersResponse> {
    try {
      const response = await authApiClient.get<AdminUser[]>(
        API_ENDPOINTS.USER.ALL,
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Không thể tải danh sách người dùng",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tải danh sách người dùng",
      }
    }
  }

  // Get user by ID (admin only)
  async getUserById(token: string, userId: string): Promise<UserResponse> {
    try {
      const response = await authApiClient.get<AdminUser>(
        API_ENDPOINTS.USER.BY_ID(userId),
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Không thể tải thông tin người dùng",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tải thông tin người dùng",
      }
    }
  }

  // Update user (admin only)
  async updateUser(token: string, userId: string, userData: UserUpdateData): Promise<UserResponse> {
    try {
      const response = await authApiClient.patch<AdminUser>(
        API_ENDPOINTS.USER.BY_ID(userId),
        userData,
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message || "Cập nhật người dùng thành công",
        }
      }

      return {
        success: false,
        message: response.error || "Cập nhật người dùng thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi cập nhật người dùng",
      }
    }
  }

  // Delete user (admin only)
  async deleteUser(token: string, userId: string): Promise<UserResponse> {
    try {
      const response = await authApiClient.delete(
        API_ENDPOINTS.USER.BY_ID(userId),
        { token }
      )

      return {
        success: response.success,
        message: response.message || response.error,
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi xóa người dùng",
      }
    }
  }

  // Bulk operations
  async bulkUpdateUsers(token: string, updates: Array<{ id: string; data: UserUpdateData }>): Promise<UsersResponse> {
    try {
      const response = await authApiClient.patch<AdminUser[]>(
        API_ENDPOINTS.USER.ALL,
        { updates },
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message || "Cập nhật hàng loạt thành công",
        }
      }

      return {
        success: false,
        message: response.error || "Cập nhật hàng loạt thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi cập nhật hàng loạt",
      }
    }
  }

  // Search users
  async searchUsers(token: string, query: string): Promise<UsersResponse> {
    try {
      const response = await authApiClient.get<AdminUser[]>(
        `${API_ENDPOINTS.USER.ALL}?search=${encodeURIComponent(query)}`,
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Tìm kiếm người dùng thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tìm kiếm người dùng",
      }
    }
  }

  // Filter users by role
  async filterUsersByRole(token: string, role: string): Promise<UsersResponse> {
    try {
      const response = await authApiClient.get<AdminUser[]>(
        `${API_ENDPOINTS.USER.ALL}?role=${encodeURIComponent(role)}`,
        { token }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Lọc người dùng thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lọc người dùng",
      }
    }
  }

  // Get user statistics (admin only)
  async getUserStats(token: string): Promise<{ success: boolean; data?: any; message?: string }> {
    try {
      const response = await authApiClient.get(
        `${API_ENDPOINTS.USER.ALL}/stats`,
        { token }
      )

      return {
        success: response.success,
        data: response.data,
        message: response.message || response.error,
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tải thống kê người dùng",
      }
    }
  }
}

// Export singleton instance
export const userService = new UserService()
