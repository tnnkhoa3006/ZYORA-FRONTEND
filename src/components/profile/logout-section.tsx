"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth/auth-context"
import { LogOut, AlertTriangle } from "lucide-react"
import { useState } from "react"

export function LogoutSection() {
  const { logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <Card className="border-destructive/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertTriangle className="h-5 w-5" />
          Đăng xuất tài khoản
        </CardTitle>
        <CardDescription>
          Đăng xuất khỏi tài khoản của bạn. Bạn sẽ cần đăng nhập lại để truy cập các tính năng.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          variant="destructive"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          {isLoggingOut ? "Đang đăng xuất..." : "Đăng xuất"}
        </Button>
      </CardContent>
    </Card>
  )
}
