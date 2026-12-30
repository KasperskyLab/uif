import { act, renderHook } from '@testing-library/react-hooks/dom'

import { useLatestRequest } from '../useLatestRequest'

type Deferred = { resolve: (value: string) => void, reject: (error: unknown) => void }

const createDeferredGetter = () => {
  const calls: { arg?: string, deferred: Deferred }[] = []
  const getter = jest.fn((arg?: string) => new Promise<string>((resolve, reject) => {
    calls.push({ arg, deferred: { resolve, reject } })
  }))
  return { getter, calls }
}

const renderLatestRequest = (getter?: (arg?: string) => Promise<string>) => {
  const onSuccess = jest.fn()
  const onError = jest.fn()
  const { result } = renderHook(() => useLatestRequest({
    getter: getter ?? (() => Promise.resolve('ok')),
    onSuccess,
    onError
  }))
  return { result, onSuccess, onError }
}

describe('useLatestRequest', () => {
  it('should call onSuccess with the result of the latest request only', async () => {
    const { getter, calls } = createDeferredGetter()
    const { result, onSuccess } = renderLatestRequest(getter)

    act(() => { result.current.run('a') })
    act(() => { result.current.run('ab') })

    await act(async () => { calls[0].deferred.resolve('one') })
    await act(async () => { calls[1].deferred.resolve('two') })

    expect(onSuccess).toHaveBeenCalledTimes(1)
    expect(onSuccess).toHaveBeenCalledWith('two')
  })

  it('should ignore the response that arrives after invalidate', async () => {
    const { getter, calls } = createDeferredGetter()
    const { result, onSuccess } = renderLatestRequest(getter)

    act(() => { result.current.run('a') })
    act(() => { result.current.invalidate() })

    await act(async () => { calls[0].deferred.resolve('one') })

    expect(onSuccess).not.toHaveBeenCalled()
  })

  it('should call onError for the failure of the latest request only', async () => {
    const { getter, calls } = createDeferredGetter()
    const { result, onError } = renderLatestRequest(getter)

    act(() => { result.current.run('a') })
    act(() => { result.current.run('ab') })

    await act(async () => { calls[1].deferred.reject(new Error('latest')) })
    await act(async () => { calls[0].deferred.reject(new Error('some error')) })

    expect(onError).toHaveBeenCalledTimes(1)
    expect(onError).toHaveBeenCalledWith(new Error('latest'))
  })
})
