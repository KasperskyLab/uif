import {
  useCallback,
  useEffect,
  useState
} from 'react'

import { useDebounceFetch } from '../../helpers/useDebounceFetch'

import { ENUM_OPTIONS_SEARCH_DEBOUNCE } from './constants'
import { EnumOption } from './types'

export type UseEnumOptionsSearchParams = {
  resolver?: (searchString: string) => Promise<EnumOption[] | null>,
  /**
   * `true` while the dropdown is open. The first page is requested with an empty search string every time it becomes `true`.
   */
  enabled: boolean,
  debounceMs?: number
}

export type UseEnumOptionsSearchResult = {
  /** Current options */
  options: EnumOption[],
  /** Data is loading */
  loading: boolean,
  /** The last request failed */
  error: boolean,
  /** Current search string (input value) */
  searchString: string,
  /** Updates the searchString and schedules a debounced request. `immediate` (Enter key) skips the debounce */
  search: (searchString: string, options?: { immediate?: boolean }) => void,
  /** Clears the search string and reloads the first page */
  reset: () => void
}

export const useEnumOptionsSearch = ({
  resolver,
  enabled,
  debounceMs = ENUM_OPTIONS_SEARCH_DEBOUNCE
}: UseEnumOptionsSearchParams): UseEnumOptionsSearchResult => {
  const [options, setOptions] = useState<EnumOption[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [searchString, setSearchString] = useState('')

  const { fetch, immediateFetch, forceCancel } = useDebounceFetch({
    debounceMs,
    getter: async (value: string) => {
      if (!resolver) return []
      setLoading(true)
      return resolver(value)
    },
    onSuccess: (result) => {
      setLoading(false)
      setError(result === null)
      setOptions(result ?? [])
    },
    onError: () => {
      setLoading(false)
      setError(true)
    }
  })

  const active = !!resolver

  const search = useCallback((value: string, { immediate = false }: { immediate?: boolean } = {}) => {
    setSearchString(value)

    if (immediate) {
      immediateFetch(value)
    } else {
      fetch(value)
    }
  }, [fetch, immediateFetch])

  const reset = useCallback(() => {
    setSearchString('')
    immediateFetch('')
  }, [immediateFetch])

  useEffect(() => {
    if (!active) return

    if (enabled) {
      setSearchString('')
      immediateFetch('')
    } else {
      forceCancel()
      setLoading(false)
    }
  }, [enabled, active, immediateFetch, forceCancel])

  return {
    options,
    loading,
    error,
    searchString,
    search,
    reset
  }
}
