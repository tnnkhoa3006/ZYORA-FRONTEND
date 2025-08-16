"use client"

import type React from "react"

import { useAuth } from "@/components/auth/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

interface AdminProtectionProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function AdminProtection({ children, fallback }: AdminProtectionProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    } else if (!isLoading && user && !isAdmin(user)) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Yêu cầu đăng nhập</h1>
            <p className="text-muted-foreground">Vui lòng đăng nhập để truy cập trang này.</p>
          </div>
        </div>
      )
    )
  }

  if (!isAdmin(user)) {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Không có quyền truy cập</h1>
            <p className="text-muted-foreground">Bạn không có quyền truy cập vào trang quản trị.</p>
          </div>
        </div>
      )
    )
  }

  return <>{children}</>
}

export function useAdminAuth() {
  const { user, isLoading } = useAuth()

  return {
    isAdmin: user ? isAdmin(user) : false,
    isLoading,
    user,
  }
}

function isAdmin(user: any): boolean {
  if (!user || !user.roles) return false

  // Check if user has admin role
  return user.roles.includes("admin") || user.roles.includes("ADMIN")
}
