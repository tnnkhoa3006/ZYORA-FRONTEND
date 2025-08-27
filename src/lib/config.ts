// API Configuration
export const API_CONFIG = {
  // Auth & User API (Port 8000)
  AUTH_BASE_URL: process.env.NEXT_PUBLIC_AUTH_BASE_URL || "http://localhost:8000/api",
  
  // Search & AI API (Port 5000) 
  SEARCH_BASE_URL: process.env.NEXT_PUBLIC_SEARCH_BASE_URL || "http://localhost:5000",
  
  // Timeout settings
  REQUEST_TIMEOUT: 10000, // 10 seconds
  
  // Headers
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
  },
} as const

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register", 
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
  },
  
  // User endpoints
  USER: {
    ME: "/users/me",
    ALL: "/users",
    BY_ID: (id: string) => `/users/${id}`,
    AVATAR_ME: "/users/me/avatar",
  },
  
  // Search endpoints
  SEARCH: {
    ANIMAL: "/search",
    EXPAND: "/expand",
  },
} as const

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.",
  TIMEOUT_ERROR: "Kết nối quá chậm, vui lòng thử lại",
  SERVER_ERROR: "Lỗi server, vui lòng thử lại sau",
  UNAUTHORIZED: "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại",
  FORBIDDEN: "Bạn không có quyền truy cập tài nguyên này",
  NOT_FOUND: "Không tìm thấy tài nguyên yêu cầu",
  VALIDATION_ERROR: "Dữ liệu không hợp lệ",
} as const
