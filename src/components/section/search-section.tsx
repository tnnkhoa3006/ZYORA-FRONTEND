"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function SearchSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sans">Tìm kiếm động vật yêu thích</h2>
        <p className="text-lg text-muted-foreground mb-8 font-serif">
          Nhập tên động vật hoặc đặc điểm để khám phá thông tin chi tiết
        </p>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Tìm kiếm sư tử, voi, cá heo, chim cánh cụt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-lg bg-background border-border focus:ring-accent"
              />
            </div>
            <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6">
              Tìm kiếm
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
