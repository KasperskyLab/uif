import { useStateProps } from '@helpers/hooks/useStateProps'
import React, { useEffect, useMemo } from 'react'

import { ITableProps, TableRecord, TableRef, useTableUpdate } from '..'
import { checkExpandableGrouping, checkExpandableRows } from '../helpers/common'

import { useRowSelection } from './hooks/rowSelection/useRowSelection'
import { useDataSource } from './hooks/useDataSource'
import { TablePaginationConfigExtended, usePaginationConfig } from './hooks/usePaginationConfig'
import { useTableColumns } from './hooks/useTableColumns'

import { TableComponent } from './index'

const shouldCountClientTotal = (pagination: ITableProps['pagination'], isServerPagination: boolean): boolean => {
  if (pagination === false) return false
  return pagination?.total === undefined && pagination?.totalRoot === undefined && !isServerPagination
}

/** Table pagination modes:
 * 'client' — all data in dataSource and total !== undefined
 * 'server' — using dataSourceFunction;
 * 'pseudo-server' — sliced data in dataSource, total defined */
export type PaginationMode = 'client' | 'server' | 'pseudo-server'

const getPaginationMode = (
  pagination: ITableProps['pagination'],
  isServerPagination: boolean
): PaginationMode => {
  if (isServerPagination) return 'server'
  if (pagination && (pagination.total !== undefined || pagination.totalRoot !== undefined)) {
    return 'pseudo-server'
  }
  return 'client'
}

export const Initial = <T extends TableRecord = TableRecord> (
  Component: TableComponent<T>
) => function InitialModule ({
  columns: columnsProps,
  dataSource: dataSourceClient,
  dataSourceFunction,
  patchDataSource,
  onDataSourceChange,
  loading,
  isInited: isInitedProps,
  isDefaultSortDisabled: isDefaultSortDisabledProps,
  isClientGroupSortingDisabled: isClientGroupSortingDisabledProps,
  pagination: paginationProps,
  rowSelection: rowSelectionProps,
  ...props
}: ITableProps<T> & React.RefAttributes<TableRef>) {
  const updateContext = useTableUpdate<T>()
  const [isDefaultSortDisabled, setIsDefaultSortDisabled] = useStateProps(isDefaultSortDisabledProps)
  const [isClientGroupSortingDisabled, setIsClientGroupSortingDisabled] = useStateProps(isClientGroupSortingDisabledProps)
  const [isInited, setIsInited] = useStateProps(isInitedProps)

  const columns = useTableColumns({ columns: columnsProps })

  const isServerInfiniteScroll = !!dataSourceFunction && !!paginationProps && !!paginationProps.infiniteScroll

  const { pagination, additional } = usePaginationConfig<T>({
    pagination: paginationProps,
    serverPagination: !!dataSourceFunction,
    storageKey: props.storageKey
  })

  useEffect(() => {
    updateContext({
      pagination: {
        setPageSize: additional?.setPageSize,
        setTotal: additional?.setTotal,
        setTotalRoot: additional?.setTotalRoot,
        shouldCountClientTotal: shouldCountClientTotal(paginationProps, !!dataSourceFunction)
      },
      useDataSourceFunction: !!dataSourceFunction
    })
  }, [dataSourceFunction, updateContext])

  const { dataSource, isInitialLoading, pageLoadStatus, retryPage } = useDataSource<T>({
    additional,
    dataSourceClient,
    dataSourceFunction,
    patchDataSource,
    onDataSourceChange,
    pagination,
    loading,
    setIsInited,
    setIsClientGroupSortingDisabled,
    setIsDefaultSortDisabled,
    isServerInfiniteScroll
  })

  const setCurrent = additional?.setCurrent
  const tablePagination = useMemo<TablePaginationConfigExtended<T>>(() => {
    if (!isServerInfiniteScroll || !pageLoadStatus || !setCurrent || !retryPage) return pagination

    return {
      ...pagination,
      serverInfiniteScrollConfig: { pageLoadStatus, setCurrent, retryPage }
    }
  }, [pagination, pageLoadStatus, setCurrent, retryPage, isServerInfiniteScroll])

  const paginationMode = getPaginationMode(paginationProps, !!dataSourceFunction)

  const rowSelection = useRowSelection({
    rowSelection: rowSelectionProps,
    current: pagination.current,
    dataSource,
    disabled: props.disabled || false,
    setSelected: additional?.setSelected,
    tableId: props.testId || props.klId || undefined,
    total: pagination.total,
    pageSize: pagination.pageSize,
    paginationMode,
    withSelection: checkExpandableRows(dataSourceClient || []) || checkExpandableGrouping(columns),
    useDataSourceFunction: !!dataSourceFunction,
    __EXPERIMENTAL__GROUP__SELECTION: props.__EXPERIMENTAL__GROUP__SELECTION
  })

  return (
    <Component
      {...props}
      loading={loading}
      columns={columns}
      isInited={isInited}
      skeleton={props.skeleton && isInitialLoading}
      dataSource={dataSource}
      pagination={tablePagination}
      rowSelection={rowSelection}
      isDefaultSortDisabled={isDefaultSortDisabled}
      isClientGroupSortingDisabled={isClientGroupSortingDisabled}
    />
  )
}
