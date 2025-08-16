"use client"

import { useLoading } from "@/components/providers/loading-provider"
import { FloatingLeaves } from "./floating-leaves"
import { PawPrintTrail } from "./paw-print-trail"
import { AnimalSpinner } from "./animal-spinner"
import { ProgressBar } from "./progress-bar"
import { BackgroundSilhouettes } from "./background-silhouettes"

export function GlobalLoading() {
  const { isLoading } = useLoading()

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="relative w-full h-full overflow-hidden">
        <BackgroundSilhouettes />
        <FloatingLeaves />
        <PawPrintTrail />

        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8">
          <AnimalSpinner />

          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Đang khám phá thế giới động vật...</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto px-4">
              Chúng tôi đang chuẩn bị những thông tin thú vị về động vật cho bạn
            </p>
          </div>

          <ProgressBar />
        </div>
      </div>
    </div>
  )
}
