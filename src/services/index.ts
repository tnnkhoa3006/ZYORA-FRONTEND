// Export all services from a single entry point
export { authService } from "./auth.service"
export { userService } from "./user.service"
export { searchService } from "./search.service"

// Export types
export type { User, LoginCredentials, RegisterData, AuthResponse, UserProfileResponse } from "./auth.service"
export type { AdminUser, UserUpdateData, UsersResponse, UserResponse } from "./user.service"
export type { Animal, SearchParams, ExpandParams, SearchResponse, ExpandResponse } from "./search.service"

// Export API client and config
export { authApiClient, searchApiClient, ApiClient } from "@/lib/api-client"
export { API_CONFIG, API_ENDPOINTS, ERROR_MESSAGES } from "@/lib/config"
export type { ApiResponse, RequestOptions } from "@/lib/api-client"
