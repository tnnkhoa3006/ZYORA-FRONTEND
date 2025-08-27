import { API_CONFIG, ERROR_MESSAGES } from "./config"
import { tokenManager } from "./token-manager"

// Types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  headers?: Record<string, string>
  body?: unknown
  timeout?: number
  token?: string
}

// API Client Class
class ApiClient {
  private baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      method = "GET",
      headers = {},
      body,
      timeout = API_CONFIG.REQUEST_TIMEOUT,
      token,
    } = options

    // Prepare headers
    const requestHeaders: Record<string, string> = {
      ...API_CONFIG.DEFAULT_HEADERS,
      ...headers,
    }

    // Add authorization header if token provided
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`
    }

    // Prepare request config
    const requestConfig: RequestInit = {
      method,
      headers: requestHeaders,
      mode: "cors",
      credentials: "omit",
    }

    // Add body if provided
    if (body && method !== "GET") {
      if (typeof FormData !== "undefined" && body instanceof FormData) {
        // Let the browser set multipart boundary; remove JSON header
        delete requestHeaders["Content-Type"]
        requestConfig.body = body as unknown as BodyInit
      } else {
        requestConfig.body = JSON.stringify(body)
      }
    }

    try {
      // Create AbortController for timeout
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      // Make request
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...requestConfig,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      // Handle different response statuses
      if (response.status === 401) {
        // Try to refresh token if we have one
        if (token) {
          const newToken = await tokenManager.refreshAccessToken()
          if (newToken) {
            // Retry the request with new token
            requestHeaders.Authorization = `Bearer ${newToken}`
            const retryResponse = await fetch(`${this.baseURL}${endpoint}`, {
              ...requestConfig,
              headers: requestHeaders,
              signal: controller.signal,
            })
            
            if (retryResponse.ok) {
              const retryData = await retryResponse.json()
              return {
                success: true,
                data: retryData,
                message: retryData.message,
              }
            }
          }
        }
        
        return {
          success: false,
          error: ERROR_MESSAGES.UNAUTHORIZED,
        }
      }

      if (response.status === 403) {
        return {
          success: false,
          error: ERROR_MESSAGES.FORBIDDEN,
        }
      }

      if (response.status === 404) {
        return {
          success: false,
          error: ERROR_MESSAGES.NOT_FOUND,
        }
      }

      if (response.status >= 500) {
        return {
          success: false,
          error: ERROR_MESSAGES.SERVER_ERROR,
        }
      }

      // Parse response
      const data = await response.json()

      if (response.ok) {
        return {
          success: true,
          data,
          message: data.message,
        }
      } else {
        return {
          success: false,
          error: data.message || ERROR_MESSAGES.VALIDATION_ERROR,
        }
      }
    } catch (error: unknown) {
      // Handle different types of errors
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          return {
            success: false,
            error: ERROR_MESSAGES.TIMEOUT_ERROR,
          }
        }

        if (error.name === "TypeError" && error.message.includes("fetch")) {
          return {
            success: false,
            error: ERROR_MESSAGES.NETWORK_ERROR,
          }
        }

        return {
          success: false,
          error: `Lỗi kết nối: ${error.message}`,
        }
      }

      return {
        success: false,
        error: "Lỗi kết nối không xác định",
      }
    }
  }

  // GET request
  async get<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: "GET" })
  }

  // POST request
  async post<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: "POST", body })
  }

  // PUT request
  async put<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: "PUT", body })
  }

  // PATCH request
  async patch<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, "method">): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: "PATCH", body })
  }

  // DELETE request
  async delete<T>(endpoint: string, options?: Omit<RequestOptions, "method" | "body">): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" })
  }
}

// Create API client instances
export const authApiClient = new ApiClient(API_CONFIG.AUTH_BASE_URL)
export const searchApiClient = new ApiClient(API_CONFIG.SEARCH_BASE_URL)

// Export the base class for custom instances
export { ApiClient }
