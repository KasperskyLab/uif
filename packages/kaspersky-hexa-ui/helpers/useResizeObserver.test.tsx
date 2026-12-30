import { act, render } from '@testing-library/react'
import React, { useRef } from 'react'

const mockRoState: { cb: ResizeObserverCallback | null } = { cb: null }
jest.mock('resize-observer-polyfill', () => ({
  __esModule: true,
  default: class {
    constructor (cb: ResizeObserverCallback) { mockRoState.cb = cb }
    observe () {}
    unobserve () {}
    disconnect () {}
  }
}))

import { useResizeObserver } from './useResizeObserver'

const Probe = () => {
  const ref = useRef<HTMLDivElement>(null)
  useResizeObserver(ref, 150)
  return <div ref={ref} />
}

const results: Array<number | undefined> = []

const DoubleProbe = () => {
  const ref = useRef<HTMLDivElement>(null)
  const first = useResizeObserver(ref, 150)
  const second = useResizeObserver(ref, 150)
  results[0] = first?.width
  results[1] = second?.width
  return <div ref={ref} />
}

describe('useResizeObserver', () => {
  it('notifies every hook subscribed to the same element', () => {
    jest.useFakeTimers()
    try {
      results.length = 0
      const { container, unmount } = render(<DoubleProbe />)

      // jsdom has no layout: both hooks start at a zero rect
      expect(results).toEqual([0, 0])

      const element = container.firstChild as HTMLDivElement
      element.getBoundingClientRect = () => ({
        width: 200,
        height: 10,
        top: 0,
        left: 0,
        right: 200,
        bottom: 10,
        x: 0,
        y: 0,
        toJSON: () => ({})
      })
      act(() => { mockRoState.cb?.([{ target: element } as unknown as ResizeObserverEntry], {} as ResizeObserver) })
      act(() => { jest.advanceTimersByTime(200) })

      expect(results).toEqual([200, 200])
      unmount()
    } finally {
      jest.useRealTimers()
    }
  })

  it('does not run the throttled update after unmount', () => {
    jest.useFakeTimers()
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    try {
      const { unmount } = render(<Probe />)

      act(() => { mockRoState.cb?.([], {} as ResizeObserver) })
      expect(jest.getTimerCount()).toBeGreaterThanOrEqual(1)

      unmount()
      errorSpy.mockClear()

      act(() => { jest.advanceTimersByTime(300) })

      const hasUnmountedWarning = errorSpy.mock.calls.some((args) =>
        String(args[0]).includes('unmounted'))
      expect(hasUnmountedWarning).toBe(false)
    } finally {
      errorSpy.mockRestore()
      jest.useRealTimers()
    }
  })
})
