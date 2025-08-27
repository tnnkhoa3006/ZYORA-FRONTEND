import { searchApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"
import { Animal } from "@/types"

// Types
export interface SearchParams {
  keyword: string
  language?: "vi" | "en"
}

export interface SearchAnimalsParams {
  query: string
  page: number
  limit: number
  category?: string
}

export interface SearchResponse {
  success: boolean
  data?: Animal
  message?: string
  error?: string
}

export interface SearchAnimalsResponse {
  success: boolean
  data?: {
    animals: Animal[]
    total: number
    page: number
    limit: number
  }
  message?: string
  error?: string
}

export interface ExpandParams {
  title: string
  text: string
  question?: string
}

export interface ExpandResponse {
  success: boolean
  data?: string
  message?: string
  error?: string
}

// API response data types
interface ApiAnimalData {
  title: string
  summary: string
  image?: string
  source: string
}

interface ApiAnimalsListData {
  items: Array<{
    id?: string
    title: string
    summary: string
    image?: string
    source: string
  }>
  total?: number
}

interface ApiExpandData {
  answer?: string
}

class SearchService {
  // 🔍 Search single animal
  async searchAnimal(params: SearchParams): Promise<SearchResponse> {
    try {
      const queryParams = new URLSearchParams({
        keyword: params.keyword,
      })

      if (params.language) {
        queryParams.append("language", params.language)
      }

      const response = await searchApiClient.get<ApiAnimalData>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}?${queryParams}`
      )

      if (response.success && response.data) {
        const apiData = response.data
        const animal: Animal = {
          id: Date.now().toString(),
          name: apiData.title,
          scientificName: apiData.title, // Use title as scientific name for now
          description: apiData.summary,
          habitat: "Không xác định",
          diet: "Không xác định",
          lifespan: "Không xác định",
          imageUrl: apiData.image || "/placeholder.png",
          category: "Không xác định",
          conservationStatus: "Không xác định",
        }

        return { success: true, data: animal, message: response.message }
      }

      return { success: false, message: response.error || "Tìm kiếm thất bại" }
    } catch {
      return { success: false, message: "Lỗi kết nối khi tìm kiếm" }
    }
  }

  // 🔍 Search multiple animals (list) → phục vụ useSearch.ts
  async searchAnimals(params: SearchAnimalsParams): Promise<SearchAnimalsResponse> {
    try {
      const queryParams = new URLSearchParams({
        q: params.query,
        page: params.page.toString(),
        limit: params.limit.toString(),
      })

      if (params.category) {
        queryParams.append("category", params.category)
      }

      const response = await searchApiClient.get<ApiAnimalsListData>(
        `${API_ENDPOINTS.SEARCH.ANIMAL}?${queryParams}`
      )

      if (response.success && response.data) {
        const animals: Animal[] = response.data.items.map((item) => ({
          id: item.id || Date.now().toString(),
          name: item.title,
          scientificName: item.title, // Use title as scientific name for now
          description: item.summary,
          habitat: "Không xác định",
          diet: "Không xác định",
          lifespan: "Không xác định",
          imageUrl: item.image || "/placeholder.png",
          category: "Không xác định",
          conservationStatus: "Không xác định",
        }))

        return {
          success: true,
          data: {
            animals,
            total: response.data.total || animals.length,
            page: params.page,
            limit: params.limit,
          },
          message: response.message,
        }

      }

      return { success: false, message: response.error || "Không tìm thấy kết quả" }
    } catch {
      return { success: false, message: "Lỗi kết nối khi tìm kiếm nhiều kết quả" }
    }
  }

  // 🧠 Expand animal info
  async expandAnimalInfo(params: ExpandParams): Promise<ExpandResponse> {
    try {
      const queryParams = new URLSearchParams({
        title: params.title,
        text: params.text,
      })

      if (params.question) {
        queryParams.append("question", params.question)
      }

      const response = await searchApiClient.get<string | ApiExpandData>(
        `${API_ENDPOINTS.SEARCH.EXPAND}?${queryParams}`,
        { timeout: 30000 }
      )

      if (response.success && response.data) {
        return {
          success: true,
          data:
            typeof response.data === "string"
              ? response.data
              : response.data.answer || "Không có kết quả",
          message: response.message,
        }
      }

      return { success: false, message: response.error || "Mở rộng thông tin thất bại" }
    } catch {
      return { success: false, message: "Lỗi kết nối khi mở rộng thông tin" }
    }
  }

  // ... các method khác bạn đã có: getSearchSuggestions, getSearchHistory, saveSearchToHistory, getPopularSearches
}

export const searchService = new SearchService()
