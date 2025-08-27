import { HeroSection } from "@/components/section/hero-section"
import { SearchSection } from "@/components/section/search-section"
import { FeaturedAnimals } from "@/components/search"
import { CategoriesSection } from "@/components/section/categories-section"
import { Header } from "@/components/bar/header"
import { FloatingAIButton } from "@/components/ai-chat/floating-ai-button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SearchSection />
        <FeaturedAnimals />
        <CategoriesSection />
      </main>
      
      {/* Floating AI Chat Button */}
      <FloatingAIButton />
    </div>
  )
}
