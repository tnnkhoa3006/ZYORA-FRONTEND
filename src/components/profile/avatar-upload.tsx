"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Camera, User } from "lucide-react"
import Image from "next/image"
import { useAuth } from "@/components/auth"
import { authService } from "@/services"

export function AvatarUpload() {
  const [avatar, setAvatar] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const { token, fetchUserProfile } = useAuth()

  // Initialize from current user profile when mounted
  const { user } = useAuth()
  React.useEffect(() => {
    if (user?.avatar) {
      setAvatar(user.avatar)
    }
  }, [user?.avatar])

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)

    // Create preview URL
    const previewUrl = URL.createObjectURL(file)
    setAvatar(previewUrl)

    try {
      if (!token) {
        throw new Error("Bạn cần đăng nhập để tải ảnh")
      }
      const res = await authService.uploadUserAvatar(token, file)
      if (!res.success) {
        throw new Error(res.message || "Tải ảnh thất bại")
      }
      await fetchUserProfile()
    } catch (e) {
      console.error(e)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="relative group">
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-lg">
        <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
          {avatar ? (
            avatar.startsWith("blob:") || avatar.startsWith("data:") ? (
              // Preview local -> <img>
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt="Avatar preview"
                className="w-full h-full object-cover"
              />
            ) : (
              // Ảnh từ server/CDN -> <Image>
              <Image
                src={avatar}
                alt="Avatar"
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            )
          ) : (
            <User className="w-16 h-16 text-muted-foreground" />
          )}
        </div>
      </div>

      <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <label htmlFor="avatar-upload" className="cursor-pointer">
          <Button size="sm" variant="secondary" className="rounded-full" disabled={isUploading} asChild>
            <span>
              <Camera className="w-4 h-4 mr-1" />
              {isUploading ? "Đang tải..." : "Thay đổi"}
            </span>
          </Button>
        </label>
      </div>

      <input id="avatar-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
    </div>
  )
}
