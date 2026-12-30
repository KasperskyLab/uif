import { ITableProps, TableColumn, TableRecord } from '@src/table'
import { TableResizingMode } from '@src/table/types'
import React, { ReactNode } from 'react'
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import styled, { css } from 'styled-components'

import { isColumnVisible } from '../common'

import { resizeColumns } from './../../modules/ResizableColumns/helpers'
import { useVirtualColumns } from './../../modules/Virtualization/VirtualColumnsContext'
import { useResizableColumnsContext } from './ResizableColumnsContext'

type ScrollableContainerCssProps<T extends TableRecord = TableRecord> =
  Pick<ITableProps<T>, 'className' | 'resizingMode' | 'fitLastColumn' | 'overflowTransition' | 'useDragDrop'> &
  { columns: Pick<TableColumn, 'minWidth'>[] }

export const ScrollableContainer = styled.div.withConfig<Omit<ScrollableContainerCssProps, 'columns'>>({
  shouldForwardProp: prop => !['resizingMode', 'fitLastColumn', 'overflowTransition', 'useDragDrop'].includes(prop)
})`
  &.table-height-full {
    display: flex;
    flex-direction: column;
    flex: 1;

    .ant-table-wrapper,
    .ant-spin-nested-loading,
    .ant-spin-container,
    .ant-table,
    .ant-table-container,
    .ant-table-conten,
    .ant-table-content,
    .hexa-ui-table-ref {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .ant-table table {
      height: 100%;
    }

    .hexa-ui-table-ref {
      flex-direction: column;
    }
  }

  ${({ resizingMode }) => resizingMode === 'scroll' ? css`
    width: 100%;
    overflow-x: auto;
    overscroll-behavior-x: none;
    ::-webkit-scrollbar {
      display: none;
    }
    scrollbar-width: none;
  ` : ''}
`

const getTableMaxContentWidth = (table: HTMLElement, resizingMode?: TableResizingMode) => {
  if (resizingMode === 'max' || resizingMode == undefined)
    return 0

  const prevWidth = table.style.width
  const prevMinWidth = table.style.minWidth

  table.style.width = 'max-content'
  table.style.minWidth = '100%'

  const width = Math.max(
    table.getBoundingClientRect().width,
    table.scrollWidth
  )

  table.style.width = prevWidth
  table.style.minWidth = prevMinWidth

  return width
}

/*  TODO: удалить? после перехода на псевдо-последнюю колонку (:after) нам больше не нужно обсервить контейнеры  */
export const ObservableScrollableContainer = forwardRef(
  function ObservableScrollableContainerWithRef<T extends TableRecord = TableRecord> (
    props: ScrollableContainerCssProps<T> & { children: ReactNode },
    ref: React.Ref<HTMLDivElement>
  ) {
    const { resizingMode, fitLastColumn, overflowTransition, useDragDrop } = props
    const containerRef = useRef<HTMLDivElement | null>(null)
    useImperativeHandle(ref, () => containerRef.current as HTMLDivElement)

    const { setOverflow, hasRowSelection, columns, setColumns } = useResizableColumnsContext()
    const columnsRef = useRef(columns)
    Object.assign(columnsRef.current, columns)

    const virtualColumns = useVirtualColumns()

    useEffect(() => {
      const colGroup = containerRef.current?.querySelector('table colgroup')
      if (!colGroup) return

      if (useDragDrop) {
        const dndColElement = colGroup.childNodes[hasRowSelection ? 1 : 0] as HTMLElement | undefined
        dndColElement?.setAttribute('class', 'hexa-ui-dnd-cell')
      }

      const visibleColumns = (virtualColumns ?? columnsRef.current).filter(isColumnVisible)

      visibleColumns.forEach((column, index) => {
        const { minWidth } = column
        let colGroupIndex = index

        if (hasRowSelection) colGroupIndex++

        // virtualColumns already includes DND column, so we shouldn't increment colGroupIndex
        if (useDragDrop && !virtualColumns) colGroupIndex++

        const colGroupElement = colGroup.childNodes[colGroupIndex] as HTMLElement | undefined

        minWidth && colGroupElement && colGroupElement.style.setProperty('min-width', `${minWidth}px`)
      })
    }, [useDragDrop, hasRowSelection, virtualColumns])

    useEffect(() => {
      if (!containerRef.current) return
      const container = containerRef.current
      const table = containerRef.current?.querySelector('table') as HTMLElement
      const colGroup = containerRef.current?.querySelector('table colgroup') as HTMLElement
      if (!table) return
      let containerWidth = 0
      let tableWidth = 0
      let cachedOverflow = false

      const resolveLastColWidth = (colGroup: HTMLElement) => {
        if (resizingMode !== 'scroll' || fitLastColumn === false || overflowTransition) return
        const lastCol = colGroup.lastChild as HTMLElement
        const { style: { minWidth: lastColMinWidth, width: lastColWidth } } = lastCol
        const newWidth = { width: parseInt(lastColWidth), minWidth: parseInt(lastColMinWidth) }
        if (lastColMinWidth && lastColMinWidth < lastColWidth) {
          newWidth.width = parseInt(lastColMinWidth)
        }
        if (colGroup.clientWidth >= containerWidth) return
        const emptySpace = containerWidth - colGroup.clientWidth
        if (!lastColMinWidth) newWidth.minWidth = lastCol.clientWidth
        newWidth.width = lastCol.clientWidth + emptySpace

        setColumns(prev => resizeColumns({
          index: prev.length-1,
          columnWidth: newWidth.width,
          columns: prev,
          columnMinWidth: newWidth.minWidth
        }, false))
      }

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          switch (entry.target) {
            case table:
              tableWidth = entry.contentRect.width
              break
            case container:
              containerWidth = entry.contentRect.width
              resolveLastColWidth(colGroup)
              break
            case colGroup:
              resolveLastColWidth(colGroup)
              break
          }
        }

        const tableContentWidth = Math.max(
          tableWidth,
          getTableMaxContentWidth(table, props.resizingMode)
        )

        if (overflowTransition) {
          const overflow = (tableContentWidth > containerWidth)

          if (overflow !== cachedOverflow) {
            cachedOverflow = overflow
            setOverflow(overflow)
          }
        }

      })
      resizeObserver.observe(container)
      resizeObserver.observe(table)
      resizeObserver.observe(colGroup)

      return () => {
        resizeObserver.disconnect()
      }
    }, [hasRowSelection, setOverflow])

    return <ScrollableContainer {...props} ref={containerRef} />
  }
)
