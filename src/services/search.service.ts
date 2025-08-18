import { searchApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"

// Types
export interface Animal {
  id: string
  name: string
  summary: string
  imageUrl?: string
  sourceUrl: string
}

export interface SearchParams {
  keyword: string
  language?: "vi" | "en"
}

export interface ExpandParams {
  title: string
  text: string
  question?: string
}

export interface SearchResponse {
  success: boolean
  data?: Animal
  message?: string
}

export interface ExpandResponse {
  success: boolean
  data?: string
  message?: string
}

// Search Service Class
class SearchService {
  // Search for animal information
  async searchAnimal(params: SearchParams): Promise<SearchResponse> {
    try {
      const queryParams = new URLSearchParams({
        keyword: params.keyword,
      })

      if (params.language) {
        queryParams.append("language", params.language)
      }

      const response = await searchApiClient.get<any>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}?${queryParams}`
      )

      if (response.success && response.data) {
        // Transform API response to match our Animal interface
        const apiData = response.data
        const animal: Animal = {
          id: Date.now().toString(),
          name: apiData.title,
          summary: apiData.summary,
          imageUrl: apiData.image || "/placeholder.png",
          sourceUrl: apiData.source,
        }

        return {
          success: true,
          data: animal,
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Tìm kiếm thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tìm kiếm",
      }
    }
  }

  // Expand animal information with AI
  async expandAnimalInfo(params: ExpandParams): Promise<ExpandResponse> {
    try {
      const queryParams = new URLSearchParams({
        title: params.title,
        text: params.text,
      })

      if (params.question) {
        queryParams.append("question", params.question)
      }

      const response = await searchApiClient.get<any>(
        `${API_ENDPOINTS.SEARCH.EXPAND}?${queryParams}`,
        { timeout: 30000 } // increase timeout to 30s
      )

      if (response.success && response.data) {
        return {
          success: true,
          data: typeof response.data === "string" ? response.data : response.data.answer || "Không có kết quả",
          message: response.message,
        }
      }

      return {
        success: false,
        message: response.error || "Mở rộng thông tin thất bại",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi mở rộng thông tin",
      }
    }
  }

  // Search multiple animals (if API supports)
  async searchMultipleAnimals(keywords: string[]): Promise<{ success: boolean; data?: Animal[]; message?: string }> {
    try {
      const promises = keywords.map(keyword => this.searchAnimal({ keyword }))
      const results = await Promise.all(promises)

      const successfulResults = results
        .filter(result => result.success && result.data)
        .map(result => result.data!)

      return {
        success: successfulResults.length > 0,
        data: successfulResults,
        message: successfulResults.length > 0 ? "Tìm kiếm thành công" : "Không tìm thấy kết quả",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi tìm kiếm nhiều động vật",
      }
    }
  }

  // Get search suggestions (if API supports)
  async getSearchSuggestions(query: string): Promise<{ success: boolean; data?: string[]; message?: string }> {
    try {
      const response = await searchApiClient.get<string[]>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}/suggestions?q=${encodeURIComponent(query)}`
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
        message: response.error || "Không thể lấy gợi ý tìm kiếm",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lấy gợi ý tìm kiếm",
      }
    }
  }

  // Get search history (if API supports)
  async getSearchHistory(token?: string): Promise<{ success: boolean; data?: Animal[]; message?: string }> {
    try {
      const response = await searchApiClient.get<Animal[]>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}/history`,
        token ? { token } : undefined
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
        message: response.error || "Không thể lấy lịch sử tìm kiếm",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lấy lịch sử tìm kiếm",
      }
    }
  }

  // Save search to history (if API supports)
  async saveSearchToHistory(animal: Animal, token?: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await searchApiClient.post(
        `${API_ENDPOINTS.SEARCH.ANIMAL}/history`,
        animal,
        token ? { token } : undefined
      )

      return {
        success: response.success,
        message: response.message || response.error,
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lưu lịch sử tìm kiếm",
      }
    }
  }

  // Get popular searches (if API supports)
  async getPopularSearches(): Promise<{ success: boolean; data?: string[]; message?: string }> {
    try {
      const response = await searchApiClient.get<string[]>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}/popular`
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
        message: response.error || "Không thể lấy tìm kiếm phổ biến",
      }
    } catch (error) {
      return {
        success: false,
        message: "Lỗi kết nối khi lấy tìm kiếm phổ biến",
      }
    }
  }
}

// Export singleton instance
export const searchService = new SearchService()
