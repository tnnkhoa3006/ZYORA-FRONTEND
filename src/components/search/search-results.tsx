"use client"

import { AnimalCard } from "./animal-card"
import { AnimalSpinner } from "@/components/loading/animal-spinner"
import { useSearch } from "./search-context"

export function SearchResults() {
  const { animals, loading, searchPerformed } = useSearch()

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <AnimalSpinner />
        <p className="mt-6 text-muted-foreground text-lg">Đang tìm kiếm thông tin...</p>
      </div>
    )
  }

  if (!searchPerformed) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Khám phá thế giới động vật</h2>
        <p className="text-muted-foreground">Nhập tên động vật để bắt đầu tìm kiếm</p>
      </div>
    )
  }

  if (animals.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🦋</div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Không tìm thấy kết quả</h2>
        <p className="text-muted-foreground">Thử tìm kiếm với từ khóa khác</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Kết quả tìm kiếm</h1>
        <p className="text-muted-foreground">Tìm thấy {animals.length} kết quả</p>
      </div>

      <div className="space-y-6">
        {animals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  )
}
