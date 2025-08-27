import { useState, useCallback } from 'react'
import { SearchResult, PaginationParams } from '@/types'
import { searchService } from '@/services'
import { UI_CONSTANTS } from '@/constants'

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const performSearch = useCallback(async (query: string, params?: PaginationParams) => {
    if (!query.trim() || query.length < UI_CONSTANTS.MIN_SEARCH_LENGTH) {
      setSearchResults(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await searchService.searchAnimals({
        query: query.trim(),
        page: params?.page || 1,
        limit: params?.limit || UI_CONSTANTS.DEFAULT_PAGE_SIZE,
        category: params?.category,
      })

      if (response.success && response.data) {
        setSearchResults(response.data)
      } else {
        setError(response.error || 'Không thể tìm kiếm động vật')
        setSearchResults(null)
      }
    } catch {
      setError('Đã xảy ra lỗi khi tìm kiếm')
      setSearchResults(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearSearch = useCallback(() => {
    setSearchQuery("")
    setSearchResults(null)
    setError(null)
  }, [])

  const searchByCategory = useCallback(async (category: string) => {
    await performSearch(searchQuery, { category })
  }, [searchQuery, performSearch])

  const loadMore = useCallback(async () => {
    if (!searchResults || searchResults.animals.length >= searchResults.total) {
      return
    }

    const nextPage = Math.ceil(searchResults.animals.length / UI_CONSTANTS.DEFAULT_PAGE_SIZE) + 1
    
    try {
      const response = await searchService.searchAnimals({
        query: searchQuery,
        page: nextPage,
        limit: UI_CONSTANTS.DEFAULT_PAGE_SIZE,
      })

      if (response.success && response.data) {
        setSearchResults({
          ...response.data,
          animals: [...searchResults.animals, ...response.data.animals],
        })
      }
    } catch {
      setError('Không thể tải thêm kết quả')
    }
  }, [searchQuery, searchResults])

  const hasMoreResults = searchResults && 
    searchResults.animals.length < searchResults.total

  return {
    // State
    searchQuery,
    searchResults,
    isLoading,
    error,
    hasMoreResults,
    
    // Actions
    setSearchQuery,
    performSearch,
    clearSearch,
    searchByCategory,
    loadMore,
  }
}
