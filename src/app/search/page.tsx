import { Suspense } from "react"
import { SearchHeader } from "@/components/search/search-header"
import { SearchResults } from "@/components/search/search-results"
import { SearchProvider } from "@/components/search/search-context"
import { FloatingAIButton } from "@/components/ai-chat/floating-ai-button"
import { PageWrapper } from "@/components/ui"

function SearchContent() {
  return (
    <SearchProvider>
      <PageWrapper 
        showBackButton 
        backButtonHref="/" 
        backButtonText="Về trang chủ"
        backButtonVariant="outline"
        className="bg-background"
      >
        <SearchHeader />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <SearchResults />
          </div>
        </main>
        
        {/* Floating AI Chat Button */}
        <FloatingAIButton />
      </PageWrapper>
    </SearchProvider>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}
