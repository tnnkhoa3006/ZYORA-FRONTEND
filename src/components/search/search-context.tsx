"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useSearchParams } from "next/navigation"
import { searchService } from "@/services"
import { Animal } from "@/types"

interface SearchContextType {
  animals: Animal[]
  loading: boolean
  searchPerformed: boolean
  language: "vi" | "en"
  searchQuery: string
  setLanguage: (lang: "vi" | "en") => void
  setSearchQuery: (query: string) => Promise<void>
  performSearch: (query: string, lang: "vi" | "en") => Promise<void>
}

export const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [animals, setAnimals] = useState<Animal[]>([])
  const [loading, setLoading] = useState(false)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [language, setLanguage] = useState<"vi" | "en">("vi")
  const [searchQuery, setSearchQuery] = useState("")

  const searchParams = useSearchParams()

  useEffect(() => {
    const queryFromUrl = searchParams.get("q")
    if (queryFromUrl && queryFromUrl.trim()) {
      setSearchQuery(queryFromUrl.trim())
      performSearch(queryFromUrl.trim(), language)
    }
  }, [searchParams])

  const performSearch = async (query: string, lang: "vi" | "en") => {
    if (!query.trim()) return

    setLoading(true)
    setSearchPerformed(true)

    try {
      const response = await searchService.searchAnimal({
        keyword: query,
        language: lang,
      })

      if (response.success && response.data) {
        setAnimals([response.data])
      } else {
        setAnimals([])
      }
    } catch (error) {
      console.error("Search error:", error)
      setAnimals([])
    } finally {
      setLoading(false)
    }
  }

  const handleSetSearchQuery = async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      await performSearch(query, language)
    }
  }

  return (
    <SearchContext.Provider
      value={{
        animals,
        loading,
        searchPerformed,
        language,
        searchQuery,
        setLanguage,
        setSearchQuery: handleSetSearchQuery,
        performSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider")
  }
  return context
}
