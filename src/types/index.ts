// Common types for the entire application

export interface User {
  id: string
  email: string
  username: string
  avatar?: string
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}

export interface Animal {
  id: string
  name: string
  scientificName: string
  description: string
  habitat: string
  diet: string
  lifespan: string
  imageUrl: string
  category: string
  conservationStatus: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface SearchResult {
  animals: Animal[]
  total: number
  page: number
  limit: number
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  category?: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  username: string
}

export interface UpdateProfileData {
  username?: string
  avatar?: string
}

// Component Props Types
export interface AIChatPopupProps {
  isOpen: boolean
  onClose: () => void
}

export interface FloatingAIButtonProps {
  onClick: () => void
}

export interface SearchContextType {
  searchQuery: string
  setSearchQuery: (query: string) => void
  searchResults: SearchResult | null
  isLoading: boolean
  performSearch: (query: string) => Promise<void>
  clearSearch: () => void
}

export interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<ApiResponse>
  register: (data: RegisterData) => Promise<ApiResponse>
  logout: () => void
  updateProfile: (data: UpdateProfileData) => Promise<ApiResponse>
}
