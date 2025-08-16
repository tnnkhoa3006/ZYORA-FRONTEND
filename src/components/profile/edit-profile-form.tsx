"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save, X, User, Mail, MapPin, FileText } from "lucide-react"

export function EditProfileForm() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    location: user?.location || "",
    bio:
      user?.bio ||
      "Tôi yêu thích khám phá thế giới động vật và học hỏi những điều thú vị về các loài sinh vật trên Trái Đất! 🐾",
  })
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    const result = await updateProfile({
      username: formData.username,
      email: formData.email,
      location: formData.location,
      bio: formData.bio,
    })

    setIsLoading(false)

    if (result.success) {
      setIsEditing(false)
      setMessage({ type: "success", text: result.message || "Cập nhật thành công!" })
    } else {
      setMessage({ type: "error", text: result.message || "Cập nhật thất bại!" })
    }

    setTimeout(() => setMessage(null), 3000)
  }

  const handleCancel = () => {
    setFormData({
      username: user?.username || "",
      email: user?.email || "",
      location: user?.location || "",
      bio:
        user?.bio ||
        "Tôi yêu thích khám phá thế giới động vật và học hỏi những điều thú vị về các loài sinh vật trên Trái Đất! 🐾",
    })
    setIsEditing(false)
    setMessage(null)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Thông tin cá nhân
            </CardTitle>
            <CardDescription>Cập nhật thông tin profile của bạn để có trải nghiệm tốt hơn</CardDescription>
          </div>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} variant="outline">
              Chỉnh sửa
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {message && (
          <div
            className={`mb-4 p-3 rounded-md ${
              message.type === "success"
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Tên hiển thị
              </Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
                disabled={!isEditing}
                placeholder="Nhập tên hiển thị"
                className="transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                disabled={!isEditing}
                placeholder="Nhập email"
                className="transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Vị trí
            </Label>
            <Select
              value={formData.location}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, location: value }))}
              disabled={!isEditing}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn thành phố" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hanoi">Hà Nội</SelectItem>
                <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                <SelectItem value="danang">Đà Nẵng</SelectItem>
                <SelectItem value="haiphong">Hải Phòng</SelectItem>
                <SelectItem value="cantho">Cần Thơ</SelectItem>
                <SelectItem value="other">Khác</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Giới thiệu bản thân
            </Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData((prev) => ({ ...prev, bio: e.target.value }))}
              disabled={!isEditing}
              placeholder="Chia sẻ về sở thích động vật của bạn..."
              rows={4}
              className="transition-all duration-200 resize-none"
            />
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={isLoading} className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                {isLoading ? "Đang lưu..." : "Lưu thay đổi"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isLoading}
                className="flex items-center gap-2 bg-transparent"
              >
                <X className="w-4 h-4" />
                Hủy
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
