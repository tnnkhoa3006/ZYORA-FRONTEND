# Zyora Frontend

Ứng dụng web khám phá thế giới động vật với AI, được xây dựng bằng Next.js 14, TypeScript và Tailwind CSS.

## 🚀 Tính năng

- **AI Chat**: Tương tác với AI chuyên gia về động vật
- **Tìm kiếm động vật**: Tìm kiếm và khám phá các loài động vật
- **Hệ thống đăng nhập**: Quản lý tài khoản người dùng
- **Admin Panel**: Quản lý người dùng và nội dung
- **Responsive Design**: Tương thích với mọi thiết bị
- **Dark/Light Mode**: Chế độ giao diện tùy chỉnh

## 🛠️ Công nghệ sử dụng

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: React Hooks + Context API
- **Authentication**: JWT
- **Icons**: Lucide React

## 📁 Cấu trúc dự án

```
src/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── ui/                # Base UI components (shadcn/ui)
│   ├── chat/              # Chat-related components
│   ├── icons/             # Icon components
│   ├── auth/              # Authentication components
│   ├── admin/             # Admin panel components
│   ├── profile/           # User profile components
│   ├── search/            # Search functionality components
│   ├── animal/            # Animal-related components
│   ├── loading/           # Loading animation components
│   ├── providers/         # Context providers
│   └── index.ts           # Main component exports
├── hooks/                 # Custom React hooks
│   ├── useAIChat.ts       # AI chat logic
│   ├── useSearch.ts       # Search functionality
│   └── index.ts           # Hook exports
├── services/              # API services
│   ├── auth.service.ts    # Authentication API
│   ├── ai.service.ts      # AI chat API
│   ├── search.service.ts  # Search API
│   ├── user.service.ts    # User management API
│   └── index.ts           # Service exports
├── types/                 # TypeScript type definitions
│   └── index.ts           # Main type exports
├── constants/             # Application constants
│   └── index.ts           # Configuration constants
└── lib/                   # Utility libraries
    ├── api-client.ts      # HTTP client configuration
    ├── config.ts          # App configuration
    └── utils.ts           # Utility functions
```

## 🚀 Getting Started

### Yêu cầu hệ thống

- Node.js 18+ 
- npm/yarn/pnpm

### Cài đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd zyora-app-frontend
```

2. **Cài đặt dependencies**
```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

3. **Cấu hình environment variables**
```bash
cp .env.example .env.local
```

Cập nhật các biến môi trường trong `.env.local`:
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_AI_API_URL=http://localhost:3002
NEXT_PUBLIC_AUTH_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_SEARCH_BASE_URL=http://localhost:5000
```

4. **Chạy development server**
```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

5. **Mở trình duyệt**
Truy cập [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📖 Cách sử dụng

### Import Components
```typescript
import { AIChatPopup, FloatingAIButton } from '@/components'
import { ChatMessage } from '@/components/chat'
```

### Import Hooks
```typescript
import { useAIChat, useSearch } from '@/hooks'
```

### Import Types
```typescript
import { User, Animal, ChatMessage } from '@/types'
```

### Import Constants
```typescript
import { APP_CONFIG, ROUTES, API_ENDPOINTS } from '@/constants'
```

### Sử dụng Services
```typescript
import { authService, searchService, userService } from '@/services'

// Authentication
const loginResult = await authService.login({ email, password })
const userProfile = await authService.getUserProfile(token)

// Search
const searchResult = await searchService.searchAnimals({ query: "sư tử" })

// User Management (Admin)
const users = await userService.getAllUsers(token)
```

## 🏗️ Nguyên tắc thiết kế

### 1. Tách biệt Logic và UI
- **Hooks**: Chứa tất cả logic nghiệp vụ
- **Components**: Chỉ chứa UI và tương tác người dùng
- **Services**: Xử lý API calls và data transformation

### 2. Modular Architecture
- Mỗi tính năng có thư mục riêng
- Components được chia nhỏ và tái sử dụng
- Clear separation of concerns

### 3. Type Safety
- Tất cả interfaces được định nghĩa trong `/types`
- Strict TypeScript configuration
- Consistent type usage across components

### 4. Constants Management
- Tất cả constants được tập trung trong `/constants`
- Environment-specific configuration
- Easy maintenance and updates

## 🧪 Testing

```bash
# Chạy tests
npm run test

# Chạy tests với coverage
npm run test:coverage

# Chạy tests trong watch mode
npm run test:watch
```

## 🏗️ Build & Deploy

### Build cho production
```bash
npm run build
```

### Preview production build
```bash
npm run start
```

### Deploy
Dự án được cấu hình để deploy trên Vercel. Chỉ cần push code lên GitHub và kết nối với Vercel.

## 📝 Scripts

```bash
npm run dev          # Chạy development server
npm run build        # Build cho production
npm run start        # Chạy production server
npm run lint         # Kiểm tra code style
npm run lint:fix     # Tự động sửa code style
npm run type-check   # Kiểm tra TypeScript
```

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

## 📄 License

Dự án này được phát hành dưới MIT License.

## 🆘 Support

Nếu gặp vấn đề, vui lòng tạo issue trên GitHub hoặc liên hệ team development.
