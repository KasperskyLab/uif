import { useEffect, useRef } from 'react'
import React from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

import { DND_COLUMN_KEY } from '../../modules/Draggable'
import { useVirtualColumns } from '../../modules/Virtualization/VirtualColumnsContext'
import {
  scrollShadowCss,
  tableCss,
  tableCssProps,
  TableCssProps
} from '../../tableCss'
import { findParentForClassName, isColumnVisible } from '../common'

import { useResizableColumnsContext } from './ResizableColumnsContext'

export const STICKY_HEADER_CLASS = 'hexa-ui-table-sticky-header'

export const TableStickyHeaderWrapper = styled.div.withConfig({
  shouldForwardProp: prop => !tableCssProps.includes(prop as typeof tableCssProps[number])
})<TableCssProps>`
  position: sticky;
  z-index: 4;
  overflow: hidden;
  max-width: 100%;
  ${({ stickyHeader }) => `top: ${stickyHeader}px;`}
`

export const TableStickyHeader = styled.div.withConfig({
  shouldForwardProp: prop => !tableCssProps.includes(prop as typeof tableCssProps[number])
})<TableCssProps>`
  ${tableCss}

  &.table-sticky-selection {
    ${scrollShadowCss}

    .ant-table-selection-column {
      position: sticky;
      left: 0;
      top: 0;
      z-index: 3;
    }
  }
`

export function StickyHeaderWrapper ({ children, className }: {
  children: React.ReactNode,
  className: string
}) {
  const portalRef = useRef<HTMLTableElement | null>(null)
  if (!portalRef.current) {
    portalRef.current = document.createElement('table')
  }
  const theadRef = useRef<HTMLTableSectionElement>(null)
  const { columns, hasRowSelection, hasDragDrop } = useResizableColumnsContext()

  const virtualColumns = useVirtualColumns()
  const sourceColumns = (virtualColumns ?? columns)

  const isDndColumnsInArray = sourceColumns.some(column => column.key === DND_COLUMN_KEY)

  /**
   * The `<col>`/`<th>` width helpers below are reconciled by key. Column windows move in blocks, so
   * the set changes wholesale rather than one column at a time — and `<col>` children of a
   * `<colgroup>` are exactly where a keyed diff can leave stale elements behind (they are skipped
   * by React's generic list reconciliation). Remounting the whole group on every window content
   * makes the sticky table's declared widths always the body's, never yesterday's.
   */
  const widthKey = sourceColumns
    .filter(isColumnVisible)
    .map(item => `${item.key}:${item.width ?? ''}`)
    .join('|')

  useEffect(() => {
    if (portalRef.current && theadRef.current) {
      if (!portalRef.current.parentNode) {
        const node = findParentForClassName(theadRef.current, STICKY_HEADER_CLASS)
        const tableContainer = node?.querySelector('.ant-table') as HTMLElement
        tableContainer?.appendChild(portalRef.current)
      }
    }

    return () => {
      if (portalRef.current?.parentNode) {
        portalRef.current.parentNode.removeChild(portalRef.current)
      }

      portalRef.current?.remove()
    }
  }, [])

  useEffect(() => {
    if (portalRef.current) {
      portalRef.current.style.tableLayout = virtualColumns ? 'fixed' : ''
    }
  }, [virtualColumns])

  function renderColumnsWidthHelper (Tag: React.ElementType, classname: string) {
    return (
      <>
        {hasRowSelection ? <Tag className={`ant-table-selection-${classname}`} /> : null}
        {hasDragDrop && !isDndColumnsInArray ? <Tag className="hexa-ui-dnd-cell" /> : null}
        {sourceColumns.filter(isColumnVisible).map(item => (
          <Tag
            key={item.key}
            className={item.key === DND_COLUMN_KEY ? 'hexa-ui-dnd-cell' : undefined}
            style={{ width: item.width, minWidth: item.minWidth }}
          />
        ))}
      </>
    )
  }

  return (
    <thead ref={theadRef} style={{ visibility: 'collapse' }}>
      <tr key={`width-${widthKey}`}>
        {renderColumnsWidthHelper('th', 'column')}
      </tr>
      {portalRef.current ? createPortal(
        <>
          <colgroup key={`width-${widthKey}`}>
            {renderColumnsWidthHelper('col', 'col')}
          </colgroup>
          <thead className={className}>
            {children}
          </thead>
        </>,
        portalRef.current
      ) : null}
    </thead>
  )
}
