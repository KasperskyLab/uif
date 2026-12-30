import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import ResizeObserver from 'resize-observer-polyfill'

import {
  findClosestScroller,
  getLeadingWidth,
  getScrollMargin,
  isElementScrollable
} from './scrollerHelpers'
import { VirtualScroller } from './types'
import { VirtualBodyValue } from './VirtualBody'
export type ScrollContext = {
  vertical: VirtualScroller | null
  horizontal: VirtualScroller | null
  /** Distance from the top of the vertical scroller to the first row. */
  scrollMargin: number
  /** Width of the columns antd puts before ours (the selection column). */
  leadingWidth: number
}

const EMPTY: ScrollContext = {
  vertical: null,
  horizontal: null,
  scrollMargin: 0,
  leadingWidth: 0
}

/**
 * Finds scrollable element around the table body and the two offsets the virtualizers need.
 */
export const useScrollContext = (
  rowCount: number,
  getScrollElementFromProps?: () => VirtualScroller | null
): ScrollContext & Pick<VirtualBodyValue, 'spacerRef'> => {
  const [body, setBody] = useState<HTMLElement | null>(null)
  const [revision, setRevision] = useState(0)

  /** Held in a ref: an inline arrow from the consumer would be a new function every render, and as
   *  a dependency it would bring the forced layouts straight back. */
  const override = useRef(getScrollElementFromProps)
  override.current = getScrollElementFromProps

  const spacerRef = useCallback((node: HTMLTableRowElement | null) => {
    setBody(current => {
      const next = node?.parentElement ?? null
      return current === next ? current : next
    })
  }, [])

  useLayoutEffect(() => {
    const bump = () => setRevision(value => value + 1)
    window.addEventListener('resize', bump)
    return () => window.removeEventListener('resize', bump)
  }, [])

  /** Observe all of the table's scrollable wrappers to re-find the closest scroller */
  const resizeToReresolve = useCallback((targets: HTMLElement[]) => {
    if (!targets.length) return () => undefined

    const observer = new ResizeObserver(() => setRevision(value => value + 1))
    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!body) return

    const targets: HTMLElement[] = []
    for (let element: HTMLElement | null = body; element; element = element.parentElement) {
      if (isElementScrollable(element)) targets.push(element)
      if (element === document.body) break
    }

    return resizeToReresolve(targets)
  }, [body, resizeToReresolve])

  const context = useMemo<ScrollContext>(() => {
    if (!body) return EMPTY

    const vertical = override.current?.() ?? findClosestScroller(body, 'y')

    return {
      vertical,
      horizontal: findClosestScroller(body, 'x'),
      scrollMargin: getScrollMargin(body, vertical),
      leadingWidth: getLeadingWidth(body)
    }
  }, [body, rowCount, revision])

  return { ...context, spacerRef }
}
