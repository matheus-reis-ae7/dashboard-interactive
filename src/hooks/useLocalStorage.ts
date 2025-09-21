import { useState, useEffect } from 'react'

/**
 * Custom hook for localStorage with type safety
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Save state
      setStoredValue(valueToStore)
      
      // Save to localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  }

  // Listen for changes to the localStorage key from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue))
        } catch (error) {
          console.warn(`Error parsing localStorage value for key "${key}":`, error)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key])

  return [storedValue, setValue] as const
}

/**
 * Hook for managing cache with expiration
 */
export function useLocalStorageCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  expirationMinutes: number = 30
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if cached data is still valid
  const getCachedData = (): T | null => {
    try {
      const cached = localStorage.getItem(`${key}_data`)
      const timestamp = localStorage.getItem(`${key}_timestamp`)
      
      if (!cached || !timestamp) return null
      
      const expirationTime = parseInt(timestamp) + (expirationMinutes * 60 * 1000)
      if (Date.now() > expirationTime) {
        // Cache expired, remove it
        localStorage.removeItem(`${key}_data`)
        localStorage.removeItem(`${key}_timestamp`)
        return null
      }
      
      return JSON.parse(cached)
    } catch (error) {
      console.warn(`Error reading cache for key "${key}":`, error)
      return null
    }
  }

  // Cache data with timestamp
  const setCachedData = (data: T) => {
    try {
      localStorage.setItem(`${key}_data`, JSON.stringify(data))
      localStorage.setItem(`${key}_timestamp`, Date.now().toString())
    } catch (error) {
      console.warn(`Error caching data for key "${key}":`, error)
    }
  }

  // Fetch data (either from cache or remote)
  const fetchData = async (forceRefresh = false) => {
    if (!forceRefresh) {
      const cachedData = getCachedData()
      if (cachedData) {
        setData(cachedData)
        return cachedData
      }
    }

    setLoading(true)
    setError(null)

    try {
      const freshData = await fetcher()
      setData(freshData)
      setCachedData(freshData)
      return freshData
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Auto-fetch on mount
  useEffect(() => {
    fetchData()
  }, [key])

  return {
    data,
    loading,
    error,
    refetch: () => fetchData(true),
    clearCache: () => {
      localStorage.removeItem(`${key}_data`)
      localStorage.removeItem(`${key}_timestamp`)
      setData(null)
    }
  }
}

/**
 * Hook for debouncing values (useful for search inputs)
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * Hook for previous value (useful for animations)
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useState<T>()
  
  useEffect(() => {
    ref.current = value
  })
  
  return ref.current
}