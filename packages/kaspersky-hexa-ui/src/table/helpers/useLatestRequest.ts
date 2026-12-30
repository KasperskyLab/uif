import { useCallback, useRef } from 'react'

type UseLatestRequestParams<Args extends unknown[], Result> = {
  getter: (...args: Args) => Promise<Result>,
  onSuccess: (result: Result) => void,
  onError?: (error: unknown) => void
}

type UseLatestRequestResult<Args extends unknown[]> = {
  run: (...args: Args) => void,
  invalidate: () => void
}

export const useLatestRequest = <Args extends unknown[], Result> ({
  getter,
  onSuccess,
  onError
}: UseLatestRequestParams<Args, Result>): UseLatestRequestResult<Args> => {
  const requestIdRef = useRef(0)

  const getterRef = useRef(getter)
  const onSuccessRef = useRef(onSuccess)
  const onErrorRef = useRef(onError)

  getterRef.current = getter
  onSuccessRef.current = onSuccess
  onErrorRef.current = onError

  const run = useCallback((...args: Args) => {
    const requestId = ++requestIdRef.current

    getterRef.current(...args).then(
      result => {
        if (requestId !== requestIdRef.current) return
        onSuccessRef.current(result)
      },
      error => {
        if (requestId !== requestIdRef.current) return
        onErrorRef.current?.(error)
      }
    )
  }, [])

  const invalidate = useCallback(() => {
    requestIdRef.current++
  }, [])

  return { run, invalidate }
}
