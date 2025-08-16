"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Camera, User } from "lucide-react"

export function AvatarUpload() {
  const [avatar, setAvatar] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)

    // Create preview URL
    const previewUrl = URL.createObjectURL(file)
    setAvatar(previewUrl)

    // TODO: Upload to server when API is ready
    setTimeout(() => {
      setIsUploading(false)
    }, 1000)
  }

  return (
    <div className="relative group">
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-lg">
        <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
          {avatar ? (
            <img src={avatar || "/placeholder.svg"} alt="Avatar" className="w-full h-full object-cover" />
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
