// Application constants and configuration

export const APP_CONFIG = {
  name: 'Zyora',
  description: 'Khám phá thế giới động vật với AI',
  version: '1.0.0',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  aiApiUrl: process.env.NEXT_PUBLIC_AI_API_URL || 'http://localhost:3002',
} as const

export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  profile: '/profile',
  search: '/search',
  admin: '/admin',
  adminUsers: '/admin/users',
} as const

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    profile: '/auth/profile',
  },
  users: {
    base: '/users',
    profile: '/users/profile',
    avatar: '/users/avatar',
  },
  animals: {
    search: '/animals/search',
    categories: '/animals/categories',
    featured: '/animals/featured',
  },
  ai: {
    chat: '/ai/chat',
    clear: '/ai/clear',
  },
} as const

export const ANIMAL_CATEGORIES = [
  'Mammals',
  'Birds', 
  'Reptiles',
  'Amphibians',
  'Fish',
  'Invertebrates',
] as const

export const CONSERVATION_STATUS = [
  'Extinct',
  'Extinct in the Wild',
  'Critically Endangered',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern',
  'Data Deficient',
] as const

export const UI_CONSTANTS = {
  // Pagination
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 50,
  
  // Search
  SEARCH_DEBOUNCE_MS: 300,
  MIN_SEARCH_LENGTH: 2,
  
  // Chat
  MAX_MESSAGE_LENGTH: 1000,
  CHAT_HISTORY_LIMIT: 50,
  
  // File uploads
  MAX_AVATAR_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  
  // Animations
  TRANSITION_DURATION: 200,
  LOADING_DELAY: 1000,
} as const

export const ERROR_MESSAGES = {
  network: 'Lỗi kết nối mạng. Vui lòng thử lại.',
  unauthorized: 'Bạn chưa đăng nhập hoặc phiên đăng nhập đã hết hạn.',
  forbidden: 'Bạn không có quyền truy cập tính năng này.',
  notFound: 'Không tìm thấy dữ liệu yêu cầu.',
  serverError: 'Lỗi máy chủ. Vui lòng thử lại sau.',
  validation: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.',
  unknown: 'Đã xảy ra lỗi không xác định.',
} as const

export const SUCCESS_MESSAGES = {
  login: 'Đăng nhập thành công!',
  register: 'Đăng ký thành công!',
  logout: 'Đăng xuất thành công!',
  profileUpdate: 'Cập nhật thông tin thành công!',
  avatarUpdate: 'Cập nhật ảnh đại diện thành công!',
  searchComplete: 'Tìm kiếm hoàn tất!',
} as const

export const VALIDATION_RULES = {
  email: {
    required: 'Email là bắt buộc',
    pattern: 'Email không hợp lệ',
  },
  password: {
    required: 'Mật khẩu là bắt buộc',
    minLength: 'Mật khẩu phải có ít nhất 6 ký tự',
    maxLength: 'Mật khẩu không được quá 50 ký tự',
  },
  username: {
    required: 'Tên người dùng là bắt buộc',
    minLength: 'Tên người dùng phải có ít nhất 3 ký tự',
    maxLength: 'Tên người dùng không được quá 30 ký tự',
    pattern: 'Tên người dùng chỉ được chứa chữ cái, số và dấu gạch dưới',
  },
} as const
