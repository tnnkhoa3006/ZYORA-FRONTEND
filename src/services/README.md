# Services Layer

Thư mục này chứa tất cả các service để giao tiếp với API backend. Việc tập trung hóa các API calls giúp dễ dàng bảo trì, thay đổi và quản lý.

## Cấu trúc

```
src/services/
├── index.ts              # Export tất cả services
├── auth.service.ts       # Authentication & User Profile
├── user.service.ts       # User Management (Admin)
├── search.service.ts     # Search & AI Expansion
└── README.md            # Hướng dẫn sử dụng
```

## Cấu hình

### API Configuration (`src/lib/config.ts`)

```typescript
export const API_CONFIG = {
  AUTH_BASE_URL: process.env.NEXT_PUBLIC_AUTH_BASE_URL || "http://localhost:8000/api",
  SEARCH_BASE_URL: process.env.NEXT_PUBLIC_SEARCH_BASE_URL || "http://localhost:5000",
  REQUEST_TIMEOUT: 10000,                      // 10 seconds
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
  },
}
```

### Environment Variables

Tạo file `.env.local` trong thư mục gốc của project với các biến sau:

```env
# API Configuration
NEXT_PUBLIC_AUTH_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_SEARCH_BASE_URL=http://localhost:5000
```

**Lưu ý**: Sử dụng prefix `NEXT_PUBLIC_` cho các biến cần truy cập được trong browser.

### API Endpoints (`src/lib/config.ts`)

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register", 
    LOGOUT: "/auth/logout",
  },
  USER: {
    ME: "/users/me",
    ALL: "/users",
    BY_ID: (id: string) => `/users/${id}`,
  },
  SEARCH: {
    ANIMAL: "/search",
    EXPAND: "/expand",
  },
}
```

## Sử dụng Services

### 1. Auth Service

```typescript
import { authService } from "@/services"

// Đăng nhập
const loginResult = await authService.login({
  email: "user@example.com",
  password: "password"
})

// Đăng ký
const registerResult = await authService.register({
  username: "username",
  email: "user@example.com", 
  password: "password"
})

// Lấy thông tin user
const userProfile = await authService.getUserProfile(token)

// Cập nhật profile
const updateResult = await authService.updateUserProfile(token, {
  username: "newUsername",
  bio: "New bio"
})

// Đăng xuất
await authService.logout(token)
```

### 2. User Service (Admin)

```typescript
import { userService } from "@/services"

// Lấy tất cả users
const users = await userService.getAllUsers(token)

// Lấy user theo ID
const user = await userService.getUserById(token, userId)

// Cập nhật user
const updateResult = await userService.updateUser(token, userId, {
  role: "admin",
  isActive: false
})

// Xóa user
const deleteResult = await userService.deleteUser(token, userId)

// Tìm kiếm users
const searchResult = await userService.searchUsers(token, "search term")

// Lọc users theo role
const filteredUsers = await userService.filterUsersByRole(token, "admin")
```

### 3. Search Service

```typescript
import { searchService } from "@/services"

// Tìm kiếm động vật
const searchResult = await searchService.searchAnimal({
  keyword: "sư tử",
  language: "vi"
})

// Mở rộng thông tin với AI
const expandResult = await searchService.expandAnimalInfo({
  title: "Sư tử",
  text: "Sư tử là loài mèo lớn...",
  question: "Sư tử sống ở đâu?"
})

// Tìm kiếm nhiều động vật
const multipleResults = await searchService.searchMultipleAnimals([
  "sư tử", "hổ", "báo"
])

// Lấy gợi ý tìm kiếm
const suggestions = await searchService.getSearchSuggestions("sư")

// Lấy lịch sử tìm kiếm
const history = await searchService.getSearchHistory(token)

// Lưu vào lịch sử
await searchService.saveSearchToHistory(animalData, token)
```

## Error Handling

Tất cả services đều trả về response với format thống nhất:

```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
```

### Ví dụ xử lý lỗi:

```typescript
const result = await authService.login(credentials)

if (result.success) {
  // Xử lý thành công
  console.log(result.data)
} else {
  // Xử lý lỗi
  console.error(result.message || result.error)
}
```

## Thay đổi API Endpoint

Để thay đổi API endpoint, bạn có thể:

### 1. Thay đổi trong file `.env.local` (Khuyến nghị):
```env
NEXT_PUBLIC_AUTH_BASE_URL=https://new-api.example.com/api
NEXT_PUBLIC_SEARCH_BASE_URL=https://new-search-api.example.com
```

### 2. Hoặc thay đổi trực tiếp trong file `src/lib/config.ts`:
```typescript
export const API_CONFIG = {
  AUTH_BASE_URL: "https://new-api.example.com/api",  // Thay đổi URL
  SEARCH_BASE_URL: "https://new-search-api.example.com",
  // ...
}
```

## Thêm Service Mới

1. Tạo file service mới: `src/services/new-service.ts`
2. Import và sử dụng `authApiClient` hoặc `searchApiClient`
3. Export service trong `src/services/index.ts`
4. Thêm endpoint vào `src/lib/config.ts` nếu cần

### Ví dụ:

```typescript
// src/services/notification.service.ts
import { authApiClient } from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/config"

class NotificationService {
  async getNotifications(token: string) {
    return authApiClient.get("/notifications", { token })
  }
}

export const notificationService = new NotificationService()
```

## Lợi ích

1. **Tập trung hóa**: Tất cả API calls ở một nơi
2. **Dễ bảo trì**: Thay đổi endpoint chỉ cần sửa config
3. **Type Safety**: TypeScript interfaces cho tất cả responses
4. **Error Handling**: Xử lý lỗi thống nhất
5. **Reusability**: Có thể tái sử dụng ở nhiều components
6. **Testing**: Dễ dàng mock services để test
