"use client"

import { useAuth } from "@/components/auth/auth-context"
import { AvatarUpload } from "./avatar-upload"
import { Card, CardContent } from "@/components/ui/card"

export function ProfileHeader() {
  const { user } = useAuth()

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/20">
      <CardContent className="p-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <AvatarUpload />

          <div className="text-center md:text-left space-y-2">
            <h1 className="text-3xl font-bold text-foreground font-serif">{user?.username || "Người dùng Zyora"}</h1>
            <p className="text-muted-foreground text-lg">Khám phá thế giới động vật cùng Zyora 🦁</p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1">🌟 Thành viên từ 2024</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">🔍 15 lần tìm kiếm</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
