import { RefObject } from 'react'

export function toggleHorizontalScrollbarVisibility (
  horizontalScrollbarRef: RefObject<HTMLDivElement>,
  setHorizontalScrollbarVisible: (visible: boolean) => void
) {
  const scrollbarContainer: HTMLElement | null = horizontalScrollbarRef.current
  const scrollbarFiller = scrollbarContainer?.firstChild as HTMLElement | undefined

  if (!scrollbarContainer || !scrollbarFiller) return

  setHorizontalScrollbarVisible(scrollbarFiller.offsetWidth > scrollbarContainer.offsetWidth)
}
