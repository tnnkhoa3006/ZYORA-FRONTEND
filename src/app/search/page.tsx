import { Suspense } from "react"
import { SearchHeader } from "@/components/search/search-header"
import { SearchResults } from "@/components/search/search-results"
import { SearchProvider } from "@/components/search/search-context"

function SearchContent() {
  return (
    <SearchProvider>
      <div className="min-h-screen bg-background">
        <SearchHeader />
        <main className="container mx-auto px-4 py-8">
          <SearchResults />
        </main>
      </div>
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
