import { act, renderHook } from '@testing-library/react-hooks/dom'

import { MAX_ENUM_OPTIONS } from '../../modules/Filters/constants'
import { resolveServerEnumOptions } from '../../modules/Filters/helpers'
import { EnumOption } from '../../modules/Filters/types'
import { useEnumOptionsSearch, UseEnumOptionsSearchParams } from '../../modules/Filters/useEnumOptionsSearch'

type Deferred = { resolve: (value: EnumOption[] | null) => void, reject: (error: unknown) => void }

const createDeferredResolver = () => {
  const calls: { searchString?: string, deferred: Deferred }[] = []
  const resolver = jest.fn((searchString?: string) => new Promise<EnumOption[] | null>((resolve, reject) => {
    calls.push({ searchString, deferred: { resolve, reject } })
  }))
  return { resolver, calls }
}

const toOptions = (labels: string[]) => labels.map(label => ({ value: label, label }))

const renderOptions = (params: Partial<UseEnumOptionsSearchParams> = {}) => renderHook(
  (props: Partial<UseEnumOptionsSearchParams>) => useEnumOptionsSearch({
    enabled: true,
    debounceMs: 100,
    ...params,
    ...props
  }),
  { initialProps: {} }
)

describe('useEnumOptionsSearch', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('should do nothing without a resolver', () => {
    const { result } = renderOptions()

    expect(result.current.options).toEqual([])
    expect(result.current.loading).toBe(false)
  })

  it('should request the options with an empty search string when enabled', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })

    expect(resolver).toHaveBeenCalledTimes(1)
    expect(calls[0]).toMatchObject({ searchString: '' })
    expect(result.current.loading).toBe(true)

    await act(async () => { calls[0].deferred.resolve(toOptions(['Anna', 'Boris'])) })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(false)
    expect(result.current.options).toEqual(toOptions(['Anna', 'Boris']))
  })

  it('should debounce the typed search string and send only the last value', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })
    await act(async () => { calls[0].deferred.resolve([]) })

    act(() => { result.current.search('a') })
    act(() => { result.current.search('an') })
    act(() => { result.current.search('ann') })

    expect(result.current.searchString).toBe('ann')
    expect(resolver).toHaveBeenCalledTimes(1)

    act(() => { jest.advanceTimersByTime(100) })

    expect(resolver).toHaveBeenCalledTimes(2)
    expect(calls[1]).toMatchObject({ searchString: 'ann' })
  })

  it('should skip the debounce for an immediate search (Enter)', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })
    await act(async () => { calls[0].deferred.resolve([]) })

    act(() => { result.current.search('an') })
    act(() => { result.current.search('ann', { immediate: true }) })

    expect(resolver).toHaveBeenCalledTimes(2)
    expect(calls[1].searchString).toBe('ann')

    act(() => { jest.advanceTimersByTime(100) })

    // The pending debounced request for 'an' has been cancelled by the immediate one
    expect(resolver).toHaveBeenCalledTimes(2)
  })

  it('should ignore response that arrives after a newer request', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })
    await act(async () => { calls[0].deferred.resolve([]) })

    act(() => { result.current.search('ab', { immediate: true }) })
    act(() => { result.current.search('abc', { immediate: true }) })

    expect(calls).toHaveLength(3)

    // The response for 'abc' arrives first, then the one for 'ab'
    await act(async () => { calls[2].deferred.resolve(toOptions(['abc'])) })
    expect(result.current.options).toEqual(toOptions(['abc']))
    expect(result.current.loading).toBe(false)

    await act(async () => { calls[1].deferred.resolve(toOptions(['ab', 'abc'])) })
    expect(result.current.options).toEqual(toOptions(['abc']))
  })

  it('should set the error flag when resolver returns null and clear it on the next success', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })

    await act(async () => { calls[0].deferred.resolve(null) })

    expect(result.current.error).toBe(true)
    expect(result.current.loading).toBe(false)
    expect(result.current.options).toEqual([])

    act(() => { result.current.search('a', { immediate: true }) })
    await act(async () => { calls[1].deferred.resolve(toOptions(['Anna'])) })

    expect(result.current.error).toBe(false)
    expect(result.current.options).toEqual(toOptions(['Anna']))
  })

  it('should set the error flag when resolver rejects', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })

    await act(async () => { calls[0].deferred.reject(new Error('network')) })

    expect(result.current.error).toBe(true)
    expect(result.current.loading).toBe(false)
    expect(result.current.options).toEqual([])
  })

  it('should clear the search string and reload on reset', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result } = renderOptions({ resolver })
    await act(async () => { calls[0].deferred.resolve([]) })

    act(() => { result.current.search('ann', { immediate: true }) })
    act(() => { result.current.reset() })

    expect(result.current.searchString).toBe('')
    expect(calls[2]).toMatchObject({ searchString: '' })
  })

  it('should reload the first page every time it is enabled again and drop responses after disable', async () => {
    const { resolver, calls } = createDeferredResolver()
    const { result, rerender } = renderOptions({ resolver })
    await act(async () => { calls[0].deferred.resolve(toOptions(['Anna'])) })

    act(() => { result.current.search('b', { immediate: true }) })
    rerender({ enabled: false })

    expect(result.current.loading).toBe(false)

    // The response of the request sent before closing must not be applied
    await act(async () => { calls[1].deferred.resolve(toOptions(['Boris'])) })
    expect(result.current.options).toEqual(toOptions(['Anna']))

    rerender({ enabled: true })

    expect(resolver).toHaveBeenCalledTimes(3)
    expect(calls[2]).toMatchObject({ searchString: '' })
    expect(result.current.searchString).toBe('')
  })
})

describe('resolveServerEnumOptions', () => {
  it('should trim the response to MAX_ENUM_OPTIONS', async () => {
    const getter = jest.fn(async () => (
      Array.from({ length: MAX_ENUM_OPTIONS + 10 }, (_, index) => ({ value: `option-${index}`, label: `option-${index}` }))
    ))

    const result = await resolveServerEnumOptions(getter, 'query', 1, 'column')

    expect(result).toHaveLength(MAX_ENUM_OPTIONS)
    expect(getter).toHaveBeenCalledWith('query', 1)
  })
})
