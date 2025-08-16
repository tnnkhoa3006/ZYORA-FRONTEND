"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, PawPrintIcon as Paw, Sparkles } from "lucide-react"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [retryCount, setRetryCount] = useState(0)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const result = await login(email, password)

    if (result.success) {
      setRetryCount(0)
      router.push("/") // Redirect to home page
    } else {
      setError(result.message || "Đăng nhập thất bại")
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
        {/* Logo and branding */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="relative">
            <Paw className="h-8 w-8 text-primary" />
            <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1 animate-pulse" />
          </div>
          <h1 className="font-sans text-2xl font-bold text-primary">Zyora</h1>
        </div>

        <CardTitle className="font-sans text-xl text-foreground">Chào mừng trở lại! 🐾</CardTitle>
        <CardDescription className="text-muted-foreground">
          Đăng nhập để khám phá thế giới động vật tuyệt vời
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

          {/* Email field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
              required
            />
          </div>

          {/* Password field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-foreground">
              Mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-accent/50 focus:border-accent"
                required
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

          {/* Login button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                Đang đăng nhập...
              </div>
            ) : (
              "Đăng nhập"
            )}
          </Button>
        </form>

        {/* Additional links */}
        <div className="space-y-4 text-center">
          <Button variant="link" className="text-accent hover:text-accent/80 p-0 h-auto font-normal">
            Quên mật khẩu?
          </Button>

          <div className="text-sm text-muted-foreground">
            Chưa có tài khoản?{" "}
            <a href="/register" className="text-accent hover:text-accent/80 font-medium hover:underline">
              Đăng ký ngay
            </a>
          </div>
        </div>

        {/* Fun animal fact */}
        <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-xs text-center text-muted-foreground italic">
            💡 Bạn có biết: Cá heo có thể nhận ra chính mình trong gương!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
