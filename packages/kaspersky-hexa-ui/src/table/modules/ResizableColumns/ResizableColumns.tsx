import { useUpdateEffect } from '@helpers/useUpdateEffect'
import { ColumnState, useTableContext } from '@src/table/context/tableStore'
import { getPersistentStorageValue } from '@src/table/helpers/persistentStorage/persistentStorage'
import React, {
  MouseEventHandler,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'

import { TableComponent } from '..'
import {
  ITableProps,
  TableColumn,
  TableRecord
} from '../..'
import { findColumnByKey, isColumnReadonly } from '../../helpers/common'
import { ResizableColumnsContext, StickyHeaderWrapper } from '../../helpers/stickyHeader'
import { useSaveColumnsState } from '../hooks/useSaveColumnsState'

import { addWidthFromStorage, applyResizingMode, resizeColumns, selectAutoResizingMode } from './helpers'
import { ResizableHeaderCellProps, SetColumns } from './types'

const DEFAULT_COLUMN_WIDTH = 220
const COLUMN_DEFAULT_MIN_WIDTH = 100
const COLUMN_MANUAL_MIN_WIDTH = 40

const ResizableHeaderCell: React.FC<ResizableHeaderCellProps> = ({
  children,
  width,
  minWidth = 0,
  onResize,
  disabled,
  ...rest
}) => {
  const handleRef = useRef<HTMLDivElement>(null)
  const [isResizing, setIsResizing] = useState(false)
  const [startX, setStartX] = useState(0)
  const [startWidth, setStartWidth] = useState(0)
  const [previewWidth, setPreviewWidth] = useState<number | null>(null)

  const handleMouseDown = useCallback<MouseEventHandler<HTMLDivElement>>(e => {
    if (disabled) return

    e.preventDefault()
    e.stopPropagation()

    setIsResizing(true)
    setStartX(e.clientX)
    setStartWidth(width)
  }, [disabled, width])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return

    const deltaX = e.clientX - startX
    const newWidth = Math.max(COLUMN_MANUAL_MIN_WIDTH, startWidth + deltaX, minWidth || COLUMN_DEFAULT_MIN_WIDTH)

    setPreviewWidth(newWidth)

    handleRef.current?.style.setProperty('transform', `translateX(${deltaX}px)`)
  }, [isResizing, startX, startWidth])

  const handleMouseUp = useCallback(() => {
    if (!isResizing) return

    handleRef.current?.style.removeProperty('transform')

    if (previewWidth !== null) {
      onResize(previewWidth)
    }

    setIsResizing(false)
    setPreviewWidth(null)
  }, [isResizing, previewWidth, onResize])

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)

      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isResizing, handleMouseMove, handleMouseUp])

  return (
    <th {...rest}>
      {children}
      {!disabled && (
        <div
          ref={handleRef}
          onMouseDown={handleMouseDown}
          className="resizing-handle-container"
        >
          <div className="resizing-handle" />
        </div>
      )}
    </th>
  )
}

const ResizableTitle = (props: any) => {
  const {
    onResize,
    width,
    minWidth,
    resizing,
    children,
    ...restProps
  } = props

  const tableHeaderCellProps = {
    ...restProps,
    children,
    ...props.className.includes('selection-column') && { 'kl-value': 'selectAll' }
  }

  if (!width || (resizing && resizing.disabled)) {
    return <th {...tableHeaderCellProps} />
  }

  return (
    <ResizableHeaderCell
      width={width}
      minWidth={minWidth}
      onResize={onResize}
      disabled={resizing?.disabled}
      {...tableHeaderCellProps}
    />
  )
}

const mapColumns = <T extends TableRecord = TableRecord>(
  tableColumns: TableColumn<T>[],
  setTableColumns: SetColumns<T>,
  resizeColumnCallback: ITableProps<T>['onColumnResize'],
  onManualColumnResize?: (column: TableColumn<T>) => void
) => {
  return tableColumns.map((col, index) => isColumnReadonly(col)
    ? col
    : ({
        ...col,
        onHeaderCell: (column: any) => {
          resizeColumnCallback?.(column)
          const existing = typeof col.onHeaderCell === 'function'
            ? col.onHeaderCell(column)
            : col.onHeaderCell

          return ({
            ...existing,
            resizing: column.resizing,
            width: column.width,
            minWidth: column.minWidth,
            onResize: (newWidth: number) =>
              setTableColumns(resizeColumns({
                index,
                columnWidth: newWidth,
                columns: tableColumns,
                onManualColumnResize,
                columnMinWidth: column.minWidth
              }))
          })
        }
      }))
}

export const ResizableColumns = <T extends TableRecord = TableRecord> (
  Component: TableComponent<T>
): TableComponent<T> => function ReductionsModule (props) {
  const {
    resizingMode: resizingModeFromProps = 'last',
    overflowTransition,
    maxColumnsForAutoResizing = 1,
    defaultColumnWidth = DEFAULT_COLUMN_WIDTH
  } = props
  const components = useMemo(() => ({
    ...props.components,
    header: {
      cell: ResizableTitle,
      ...(props.stickyHeader !== undefined && { wrapper: StickyHeaderWrapper })
    }
  }), [props.components, props.stickyHeader])

  const [columnsFromStorage, setColumnsFromStorage] = useState(
    addWidthFromStorage<T>({ columns: props.columns, storageKey: props.storageKey })
  )

  const [resizingMode, setResizingMode] = useState(
    resizingModeFromProps
  )

  const siblingRef = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState(false)
  const [isTableVisible, setIsTableVisible] = useState<boolean>(false)

  const resolvedInitialResizingMode = resizingModeFromProps === 'scroll' && !overflow && overflowTransition
    ? 'last'
    : resizingModeFromProps

  const [columns, setColumns] = useState(
    applyResizingMode(columnsFromStorage, resolvedInitialResizingMode, defaultColumnWidth)
  )

  const [prevCurrentPresetRef, triggerPresetResetVersion, triggerResetWidth] = useTableContext(state => [
    state.presets.prevCurrentPresetRef,
    state.presets.triggerPresetResetVersion,
    state.triggerResetWidth
  ])

  const presetColumnsState = prevCurrentPresetRef?.current?.settings?.columns

  const savedColumns = useMemo(
    () => props.storageKey
      ? getPersistentStorageValue({ storageKey: props.storageKey, featureKey: 'columns' })
      : undefined,
    [props.storageKey, presetColumnsState, triggerPresetResetVersion]
  )

  useEffect(() => {
    if (!presetColumnsState) return

    setColumns(prevColumns => {
      const nextColumns = prevColumns.map(column => {
        if (isColumnReadonly(column)) {
          return column
        }

        const presetColumn = presetColumnsState[column.key]
        const savedColumn = savedColumns?.[column.key]

        const originalColumn = findColumnByKey(props.columns!, column.key)

        return {
          ...column,
          width: savedColumn?.isUserDefinedWidth
            ? savedColumn.width
            : presetColumn?.width ?? originalColumn?.width,
          isUserDefinedWidth: savedColumn?.isUserDefinedWidth || presetColumn?.isUserDefinedWidth
        }
      })

      return applyResizingMode(
        nextColumns,
        resizingMode,
        defaultColumnWidth
      )
    })
  }, [presetColumnsState, savedColumns, props.columns, resizingMode, defaultColumnWidth, triggerPresetResetVersion])

  const [resizableColumns, setResizableColumns] = useState(
    mapColumns(columns, setColumns, props.onColumnResize, props.onManualColumnResize)
  )

  const hasDataSource = !!props.dataSource?.length

  /** Изначально, когда таблица не отрендерена, overflow у нас false, и потом единожды (если ничего экстраординарного с
   * компонентом не случалось) встанет в true, и нам нужно заново пересчитать resizing mode и применить его
   * TODO: сделать пересчет resizingMode обособленным в отдельном useEffect, вынести отсюда лишнюю логику, тут
   * оставить только "переприменение" resizingMode.
   */
  useEffect(() => {
    const actualColumnsFromStorage = addWidthFromStorage({ columns: props.columns, storageKey: props.storageKey })

    if (isTableVisible && hasDataSource && overflowTransition) {
      const newResizingMode = selectAutoResizingMode(
        actualColumnsFromStorage,
        resizingModeFromProps,
        maxColumnsForAutoResizing,
        overflow
      )
      setResizingMode(newResizingMode)
      setColumns(applyResizingMode(actualColumnsFromStorage, newResizingMode, defaultColumnWidth))
    }
    setColumnsFromStorage(actualColumnsFromStorage)
  }, [
    overflow,
    isTableVisible,
    props.columns,
    props.storageKey,
    resizingModeFromProps,
    maxColumnsForAutoResizing,
    hasDataSource
  ])

  // отслеживаем стала ли таблица видимой, это нужно для вычислений по stickyHeader
  useEffect(() => {
    // почему мы обращаемся к parentElement? разве враппер не должен быть по размерам с таблицу?
    const tableWrapper = siblingRef.current?.parentElement

    if (!tableWrapper) return

    const resizeObserver = new ResizeObserver((entries) => {
      const [{ contentRect }] = entries
      setIsTableVisible(Boolean(contentRect.width + contentRect.height))
    })
    resizeObserver.observe(tableWrapper)

    return () => resizeObserver.disconnect()
  }, [])

  /** Cинхронизируем ширины колонок
   *  TODO: подумать, а нужна ли нам вообще эта синхронизация? этот useEffect приехал к нам из v3, а оттуда из-за
   *  пределов монорепы, истории нет
   */
  useEffect(() => {
    const columnsWithSyncedWidth = columnsFromStorage.map(column => {
      const processedColumn = columns.find(col => col.key === column.key)

      return {
        ...column,
        width: processedColumn?.width ?? column.width,
        isUserDefinedWidth: processedColumn?.isUserDefinedWidth ?? column.isUserDefinedWidth
      }
    })
    setColumns(applyResizingMode(columnsWithSyncedWidth, resolvedInitialResizingMode, defaultColumnWidth))
  }, [props.columns])

  useUpdateEffect(() => {
    const nextColumns = (props.columns ?? []).map(column => {
      if (isColumnReadonly(column)) return column

      const presetColumn = presetColumnsState?.[column.key]

      return {
        ...column,
        ...(presetColumn?.width !== undefined && { width: presetColumn.width }),
        isUserDefinedWidth: false
      }
    })

    setColumnsFromStorage(nextColumns)
    setColumns(applyResizingMode(nextColumns, resizingMode, defaultColumnWidth))
  }, [triggerResetWidth])

  const hasRowSelection = !!props.rowSelection
  const hasDragDrop = !!props.useDragDrop

  useEffect(() => {
    setColumns((prevState) => {
      const columns = columnsFromStorage.map((column: any) => {
        if (isColumnReadonly(column)) {
          return column
        }

        const prevColumnState = prevState.find((c) => c.key === column.key)

        if (!prevColumnState) {
          return column
        }

        return {
          ...column,
          width: prevColumnState.width,
          isUserDefinedWidth: prevColumnState.isUserDefinedWidth
        }
      })

      return applyResizingMode(columns, resolvedInitialResizingMode, defaultColumnWidth)
    })
  }, [columnsFromStorage, resizingMode, defaultColumnWidth])

  useUpdateEffect(() => {
    setResizableColumns(
      mapColumns(columns, setColumns, props.onColumnResize, props.onManualColumnResize)
    )
  }, [columns, props.onColumnResize, props.onManualColumnResize])

  const resizableColumnsState = useMemo(() => resizableColumns.reduce((stateMap, column) => {
    if (!isColumnReadonly(column)) {
      stateMap[column.key] = {
        width: column.width,
        isUserDefinedWidth: column.isUserDefinedWidth
      }
    }
    return stateMap
  }, {} as Record<string, Pick<ColumnState, 'width' | 'isUserDefinedWidth'>>), [resizableColumns])

  useSaveColumnsState({
    columnsStateUpdates: resizableColumnsState,
    storageKey: props.storageKey
  })

  return (
    <ResizableColumnsContext.Provider value={{
      columns: resizableColumns,
      hasRowSelection,
      hasDragDrop,
      setOverflow,
      setColumns: setColumns as SetColumns
    }}>
      <div ref={siblingRef} hidden />
      <Component
        {...props}
        resizingMode={resizingMode}
        columns={resizableColumns}
        components={components}
      />
    </ResizableColumnsContext.Provider>
  )
}
