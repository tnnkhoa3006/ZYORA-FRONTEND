import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="absolute inset-0 bg-[url('/diverse-animals-collage.png')] bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 font-sans">
          Khám phá <span className="text-primary">Thế giới</span> <span className="text-accent">Động vật</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-serif max-w-2xl mx-auto">
          Hành trình khám phá những loài động vật kỳ diệu trên khắp hành tinh. Tìm hiểu, học hỏi và yêu thương thiên
          nhiên hoang dã.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/explore">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 cursor-pointer">
              🌟 Bắt đầu khám phá
            </Button>
          </Link>
          <Link href="/categories">
            <Button
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground text-lg px-8 py-6 bg-transparent cursor-pointer"
            >
              📚 Xem danh mục
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
