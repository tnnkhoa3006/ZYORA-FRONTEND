// Export all services from a single entry point
export { authService } from "./auth.service"
export { userService } from "./user.service"
export { searchService } from "./search.service"
export { aiService } from "./ai.service"

// Export types
export type { User, LoginCredentials, RegisterData, AuthResponse, UserProfileResponse } from "./auth.service"
export type { AdminUser, UserUpdateData, UsersResponse, UserResponse } from "./user.service"
export type { SearchParams, SearchAnimalsParams, SearchResponse, SearchAnimalsResponse, ExpandParams, ExpandResponse } from "./search.service"
export type { 
  AISearchParams, 
  AIExpandParams, 
  AIChatParams, 
  AISearchResponse, 
  AIExpandResponse, 
  AIChatResponse, 
  AIContextResponse 
} from "./ai.service"

// Export common types from types module
export type { Animal, SearchResult, PaginationParams } from "@/types"

// Export API client and config
export { authApiClient, searchApiClient, ApiClient } from "@/lib/api-client"
export { API_CONFIG, API_ENDPOINTS, ERROR_MESSAGES } from "@/lib/config"
export type { ApiResponse, RequestOptions } from "@/lib/api-client"
