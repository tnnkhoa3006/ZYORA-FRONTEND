"use client"

import { useAdminAuth } from "@/components/admin/admin-protection"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BackButton } from "@/components/ui"
import { NavigationLink } from "@/components/link/navigation-link"
import { Users, Search, Settings, BarChart3 } from "lucide-react"

export function AdminDashboard() {
  const { user } = useAdminAuth()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <div className="mb-6">
          <BackButton href="/" variant="outline">
            Về trang chủ
          </BackButton>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Trang Quản Trị Zyora</h1>
          <p className="text-muted-foreground">
            Chào mừng {user?.username}, bạn đang truy cập với quyền quản trị viên.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng người dùng</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">+20% từ tháng trước</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tìm kiếm hôm nay</CardTitle>
              <Search className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">567</div>
              <p className="text-xs text-muted-foreground">+12% từ hôm qua</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hoạt động</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89%</div>
              <p className="text-xs text-muted-foreground">Tỷ lệ hoạt động</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hệ thống</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Ổn định</div>
              <p className="text-xs text-muted-foreground">Tất cả dịch vụ hoạt động</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quản lý người dùng</CardTitle>
              <CardDescription>Xem, chỉnh sửa và quản lý tài khoản người dùng</CardDescription>
            </CardHeader>
            <CardContent>
              <NavigationLink href="/admin/users" className="w-full">
                <Button className="w-full">
                  <Users className="mr-2 h-4 w-4" />
                  Quản lý người dùng
                </Button>
              </NavigationLink>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Thống kê tìm kiếm</CardTitle>
              <CardDescription>Xem báo cáo và thống kê về hoạt động tìm kiếm</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-transparent" variant="outline">
                <BarChart3 className="mr-2 h-4 w-4" />
                Xem thống kê
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cài đặt hệ thống</CardTitle>
              <CardDescription>Cấu hình và quản lý cài đặt hệ thống</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-transparent" variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Cài đặt
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
