import { VirtualScroller } from './types'

export const CLIPS = ['auto', 'scroll', 'overlay', 'hidden']

export const isElementScrollable = (element: HTMLElement, axis?: 'x' | 'y'): boolean => {
  const style = getComputedStyle(element)

  if (!axis) {
    return CLIPS.includes(style.overflowY) || CLIPS.includes(style.overflowX)
  }

  const overflow = axis === 'x' ? style.overflowX : style.overflowY
  return CLIPS.includes(overflow)
}

const isElementHasScroll = (element: HTMLElement, axis: 'x' | 'y'): boolean => {
  if (!isElementScrollable(element, axis)) return false

  return axis === 'x'
    ? element.scrollWidth > element.clientWidth
    : element.scrollHeight > element.clientHeight
}

export const findClosestScroller = (node: Element | null, axis: 'x' | 'y'): VirtualScroller | null => {
  if (!node) return null

  for (let element = node.parentElement; element; element = element.parentElement) {
    if (isElementHasScroll(element, axis)) return element
  }

  return node.ownerDocument.defaultView
}

export const isWindow = (scroller: VirtualScroller | null): scroller is Window =>
  scroller !== null && !('ownerDocument' in scroller)

/**
 * How far the list starts from the top of whatever scrolls. The virtualizer needs it to turn a
 * scroll offset into a row index: with the page scrolling, row 0 does not sit at offset 0 but
 * below the toolbar and the header.
 */
export const getScrollMargin = (node: Element | null, scroller: VirtualScroller | null): number => {
  if (!node || !scroller) return 0

  const top = node.getBoundingClientRect().top

  return isWindow(scroller)
    ? Math.round(top + scroller.scrollY)
    : Math.round(top - scroller.getBoundingClientRect().top + scroller.scrollTop)
}

/**
 * Width the table puts before the first of our columns. antd injects the selection column
 * itself, so it is not in the array we window and its width shifts every column offset.
 */
export const getLeadingWidth = (body: Element | null): number => {
  const table = body?.closest('table')
  const leading = table?.querySelectorAll('thead th.ant-table-selection-column')

  if (!leading?.length) return 0

  let width = 0
  leading.forEach(cell => { width += cell.getBoundingClientRect().width })

  return Math.round(width)
}
