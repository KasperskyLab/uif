import { useBodyDirection } from '@helpers/bodyDirection'
import { RefObject, useMemo } from 'react'

import { useResizeObserver } from './useResizeObserver'

/** The hook calculates the intersection of the container and its children, returns the index of last fitting child

 @param ref External container ref
 @param padding Padding to consider when intersecting
 @param wrapperQuerySelector selector of internal container
 @param renderCounter flag to trigger the recalculation
 */
export const useIntersectionChildren = (
  ref: RefObject<Element>,
  padding = 0,
  wrapperQuerySelector?: string,
  renderCounter?: number,
  delay: number = 150
): number | undefined => {
  const { isRtl } = useBodyDirection()
  const observedRect = useResizeObserver(ref, delay)

  return useMemo<number | undefined>(() => {
    if (!ref.current || !observedRect) {
      return undefined
    }

    const wrapper = wrapperQuerySelector ? ref.current.querySelector(wrapperQuerySelector) : ref.current
    if (!wrapper) return undefined

    const containerRect = ref.current.getBoundingClientRect()
    const children = Array.from(wrapper.children)

    const overflowIdx = children.findIndex(child => {
      const rect = child.getBoundingClientRect()

      return isRtl
        ? rect.left - padding < containerRect.left
        : rect.right + padding > containerRect.right
    })

    if (overflowIdx === -1) return undefined

    return Math.max(overflowIdx - 1, 0)
  }, [
    observedRect,
    ref,
    padding,
    renderCounter,
    wrapperQuerySelector,
    isRtl
  ])
}
