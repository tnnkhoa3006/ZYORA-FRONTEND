import { searchApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"

// Types
export interface AISearchParams {
  keyword: string
  sessionId?: string
}

export interface AIExpandParams {
  title: string
  text: string
  question?: string
  sessionId?: string
}

export interface AIChatParams {
  message: string
  sessionId?: string
}

export interface AISearchResponse {
  title: string
  summary: string
  image?: string
  source: string
  sessionId: string
}

export interface AIExpandResponse {
  answer: string
  sessionId: string
}

export interface AIChatResponse {
  answer: string
  sessionId: string
  contextLength: number
}

export interface AIContextResponse {
  sessionId: string
  historyLength: number
  lastInteraction: number
  history: Array<{
    role: 'user' | 'assistant'
    content: string
    timestamp: number
    metadata?: any
  }>
}

// AI Service Class
class AIService {
  // Search for animal information using AI
  async searchAnimal(params: AISearchParams): Promise<{ success: boolean; data?: AISearchResponse; error?: string }> {
    try {
      const queryParams = new URLSearchParams({
        keyword: params.keyword,
      })

      if (params.sessionId) {
        queryParams.append("sessionId", params.sessionId)
      }

      const response = await searchApiClient.get<any>(
        `/search?${queryParams}`
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
        }
      }

      return {
        success: false,
        error: response.error || "Tìm kiếm thất bại",
      }
    } catch (error) {
      return {
        success: false,
        error: "Lỗi kết nối khi tìm kiếm",
      }
    }
  }

  // Expand animal information with AI
  async expandAnimalInfo(params: AIExpandParams): Promise<{ success: boolean; data?: AIExpandResponse; error?: string }> {
    try {
      const queryParams = new URLSearchParams({
        title: params.title,
        text: params.text,
      })

      if (params.question) {
        queryParams.append("question", params.question)
      }

      if (params.sessionId) {
        queryParams.append("sessionId", params.sessionId)
      }

      const response = await searchApiClient.get<any>(
        `/expand?${queryParams}`,
        { timeout: 30000 } // increase timeout to 30s
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
        }
      }

      return {
        success: false,
        error: response.error || "Mở rộng thông tin thất bại",
      }
    } catch (error) {
      return {
        success: false,
        error: "Lỗi kết nối khi mở rộng thông tin",
      }
    }
  }

  // Chat with AI
  async chatWithAI(params: AIChatParams): Promise<{ success: boolean; data?: AIChatResponse; error?: string }> {
    try {
      const response = await searchApiClient.post<any>(
        `/chat`,
        {
          message: params.message,
          sessionId: params.sessionId,
        },
        { timeout: 30000 } // allow up to 30s for chat responses
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
        }
      }

      return {
        success: false,
        error: response.error || "Chat thất bại",
      }
    } catch (error) {
      return {
        success: false,
        error: "Lỗi kết nối khi chat",
      }
    }
  }

  // Get conversation context
  async getContext(sessionId: string): Promise<{ success: boolean; data?: AIContextResponse; error?: string }> {
    try {
      const response = await searchApiClient.get<any>(
        `/context/${sessionId}`
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: response.data,
        }
      }

      return {
        success: false,
        error: response.error || "Không thể lấy ngữ cảnh",
      }
    } catch (error) {
      return {
        success: false,
        error: "Lỗi kết nối khi lấy ngữ cảnh",
      }
    }
  }

  // Clear conversation context
  async clearContext(sessionId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const response = await searchApiClient.delete<any>(
        `/context/${sessionId}`
      )

      if (response.success) {
        return {
          success: true,
          message: response.message || "Đã xóa ngữ cảnh thành công",
        }
      }

      return {
        success: false,
        error: response.error || "Không thể xóa ngữ cảnh",
      }
    } catch (error) {
      return {
        success: false,
        error: "Lỗi kết nối khi xóa ngữ cảnh",
      }
    }
  }

  // Generate session ID
  generateSessionId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  }
}

// Export singleton instance
export const aiService = new AIService()
