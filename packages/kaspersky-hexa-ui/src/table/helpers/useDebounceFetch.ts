import debounce from 'lodash/debounce'
import { useCallback, useEffect, useMemo } from 'react'

import { useLatestRequest } from './useLatestRequest'

type UseDebounceFetchParams<Args extends unknown[], Result> = {
  getter: (...args: Args) => Promise<Result>,
  debounceMs: number,
  onSuccess: (result: Result) => void,
  onError: (error: unknown) => void
}

type UseDebounceFetchResult<Args extends unknown[]> = {
  fetch: (...args: Args) => void,
  immediateFetch: (...args: Args) => void,
  forceCancel: () => void
}

export const useDebounceFetch = <Args extends unknown[], Result> ({
  debounceMs,
  getter,
  onError,
  onSuccess
}: UseDebounceFetchParams<Args, Result>): UseDebounceFetchResult<Args> => {
  const { run, invalidate } = useLatestRequest({ getter, onSuccess, onError })

  const fetch = useMemo(() => debounce(run, debounceMs), [])

  const immediateFetch = useCallback((...args: Args) => {
    fetch.cancel()
    return run(...args)
  }, [])

  const forceCancel = useCallback(() => {
    fetch.cancel()
    invalidate()
  }, [])

  useEffect(() => () => fetch.cancel(), [])

  return {
    fetch,
    immediateFetch,
    forceCancel
  }
}
