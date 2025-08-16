"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, PawPrintIcon as Paw, Sparkles, UserPlus } from "lucide-react"

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [retryCount, setRetryCount] = useState(0)
  const { register } = useAuth()
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp!")
      return
    }

    if (formData.password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự!")
      return
    }

    setIsLoading(true)

    const result = await register(formData.name, formData.email, formData.password)

    if (result.success) {
      setRetryCount(0)
      setSuccess("Đăng ký thành công! Chuyển hướng đến trang đăng nhập...")
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } else {
      setError(result.message || "Đăng ký thất bại")
      setRetryCount((prev) => prev + 1)
    }

    setIsLoading(false)
  }

  const handleRetry = () => {
    setError("")
    handleSubmit(new Event("submit") as any)
  }

  return (
    <Card className="backdrop-blur-sm bg-card/80 border-border/50 shadow-2xl">
      <CardHeader className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="relative">
            <Paw className="h-8 w-8 text-primary" />
            <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1 animate-pulse" />
          </div>
          <h1 className="font-sans text-2xl font-bold text-primary">Zyora</h1>
        </div>

        <CardTitle className="font-sans text-xl text-foreground flex items-center justify-center gap-2">
          <UserPlus className="h-5 w-5 text-accent" />
          Tham gia cùng chúng tôi! 🦁
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Tạo tài khoản để bắt đầu hành trình khám phá động vật
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              {(error.includes("server") || error.includes("mạng")) && retryCount > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                  className="mt-2 text-xs bg-transparent"
                  disabled={isLoading}
                >
                  Thử lại ({retryCount})
                </Button>
              )}
            </div>
          )}

          {success && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
              <p className="text-sm text-green-600 dark:text-green-400">{success}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium text-foreground">
              Họ và tên
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Nguyễn Văn A"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-foreground">
              Mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
                required
                minLength={6}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
              Xác nhận mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                Đang tạo tài khoản...
              </div>
            ) : (
              "Tạo tài khoản"
            )}
          </Button>
        </form>

        <div className="space-y-4 text-center">
          <div className="text-sm text-muted-foreground">
            Đã có tài khoản?{" "}
            <a href="/login" className="text-accent hover:text-accent/80 font-medium hover:underline">
              Đăng nhập ngay
            </a>
          </div>
        </div>

        <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-xs text-center text-muted-foreground italic">
            🐘 Bạn có biết: Voi có thể nhớ được khuôn mặt con người suốt nhiều thập kỷ!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
