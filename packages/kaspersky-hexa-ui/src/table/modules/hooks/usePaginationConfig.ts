import { SetState, useStateProps } from '@helpers/hooks/useStateProps'
import { MakeRequired } from '@helpers/typesHelpers'
import { PaginationProps } from '@src/pagination'
import { ITableProps, TablePaginationProps, TableRecord, useTableContext } from '@src/table'
import { getPersistentStorageValue, updatePersistentStorage } from '@src/table/helpers/persistentStorage'
import { useEffect, useMemo, useState } from 'react'

import { DEFAULT_TABLE_PAGE_SIZE, DEFAULT_TABLE_PAGE_SIZE_OPTIONS } from '../../types'

const FIRST_PAGE = 1

export type PageLoadStatus = 'loading' | 'loaded' | 'finished' | 'error'

type TableInfiniteScrollConfig = {
  pageLoadStatus: PageLoadStatus,
  setCurrent: SetState<number>,
  retryPage: () => void,
}

export type TablePaginationConfig<T extends TableRecord = TableRecord> = MakeRequired<TablePaginationProps<T>, 'current' | 'pageSize'> & {
  serverInfiniteScrollConfig?: TableInfiniteScrollConfig,
  paginationDisabled?: boolean,
}

export type TablePaginationConfigExtended<T extends TableRecord = TableRecord> = TablePaginationConfig<T> | {
  paginationDisabled: true,
  current: 1,
  pageSize: number,
  total: 0,
  totalRoot?: number,
  serverInfiniteScrollConfig?: never
}

type UseExistingPaginationProps<T extends TableRecord = TableRecord> =
  Pick<ITableProps<T>, 'storageKey'> & { pagination?: TablePaginationProps<T>, serverPagination: boolean }

type UseExistingPaginationReturn<T extends TableRecord = TableRecord> = {
  pagination: TablePaginationConfig<T>,
  additional: {
    setCurrent: SetState<number>,
    setHideOnSinglePage: SetState<boolean | undefined>,
    setPageSize: SetState<number>,
    setSelected: SetState<number | undefined>,
    setTotal: SetState<number | undefined>
    setTotalRoot: SetState<number | undefined>,
    setTotalDisplayText: SetState<string | undefined>
  }
}

type UsePaginationConfigProps<T extends TableRecord = TableRecord> = Pick<ITableProps<T>, 'storageKey' | 'pagination'> & { serverPagination: boolean }

export type UsePaginationConfigReturn<T extends TableRecord = TableRecord> = {
  pagination: TablePaginationConfigExtended<T>,
  additional?: UseExistingPaginationReturn<T>['additional']
}

export const usePaginationConfig = <T extends TableRecord = TableRecord> ({
  pagination,
  ...rest
}: UsePaginationConfigProps<T>): UsePaginationConfigReturn<T> => {
  if (pagination === false) {
    return {
      pagination: {
        paginationDisabled: true,
        current: 1,
        pageSize: Infinity,
        total: 0
      },
      additional: undefined
    }
  }
  return useExistingPagination<T>({ pagination, ...rest })
}

const useExistingPagination = <T extends TableRecord = TableRecord> ({
  pagination: {
    virtualInfiniteScroll = false,
    rowHeight,
    tableBodyHeight,
    showOnlyTotalSummary = false,
    current: propsCurrent = FIRST_PAGE,
    pageSize: propsPageSize,
    total: propsTotal,
    totalRoot: propsTotalRoot,
    totalDisplayText: totalDisplayTextProp,
    infiniteScrollPageGetter,
    onChange: propsOnChange,
    onShowSizeChange: propsOnShowSizeChange,
    cursor = false,
    simple = false,
    jumper = false,
    selected: propsSelected,
    showSelected,
    showSizeChanger: propsShowSizeChanger,
    hideOnSinglePage: hideOnSinglePageProps,
    pageSizeOptions = DEFAULT_TABLE_PAGE_SIZE_OPTIONS,
    isServerPagination: isServerPaginationProps
  } = {},
  serverPagination,
  storageKey
}: UseExistingPaginationProps<T>): UseExistingPaginationReturn<T> => {
  const [current, setCurrent] = useStateProps(propsCurrent)
  const [pageSize, setPageSize] = useStateProps(propsPageSize || DEFAULT_TABLE_PAGE_SIZE)
  const [total, setTotal] = useState(propsTotal)
  const [totalRoot, setTotalRoot] = useState(propsTotalRoot)
  const [selected, setSelected] = useStateProps(propsSelected)
  const [hideOnSinglePage, setHideOnSinglePage] = useStateProps(hideOnSinglePageProps)
  const [totalDisplayText, setTotalDisplayText] = useStateProps(totalDisplayTextProp)
  const filterApi = useTableContext(state => state.filterApi)

  useEffect(() => {
    if (!storageKey) return
    const persistentPageSize = getPersistentStorageValue({
      storageKey,
      featureKey: 'pageSize'
    })
    const actualPageSize = persistentPageSize || propsPageSize
    actualPageSize && setPageSize(actualPageSize)
  }, [propsPageSize, storageKey])

  useEffect(() => {
    if (propsTotal !== undefined) {
      setTotal(propsTotal)
    }
  }, [propsTotal])

  useEffect(() => {
    if (propsTotalRoot !== undefined) {
      setTotalRoot(propsTotalRoot)
    }
  }, [propsTotalRoot])

  const shouldSliceDataSource = !(
    isServerPaginationProps ||
    serverPagination ||
    propsTotal !== undefined ||
    propsTotalRoot !== undefined
  )

  const effectiveTotal = totalRoot || total
  const isCurrentPageOutOfRange = Boolean(
    effectiveTotal !== undefined && effectiveTotal > 0 && Math.ceil(effectiveTotal / pageSize) < current
  )

  useEffect(() => {
    if (isCurrentPageOutOfRange) {
      setCurrent(FIRST_PAGE)
      propsOnChange?.(FIRST_PAGE, pageSize)
    }
  }, [isCurrentPageOutOfRange])

  useEffect(() => {
    if (!filterApi) return

    const resetToFirstPageOnFilterChange = () => {
      if (Number(current) > 1) {
        setCurrent(FIRST_PAGE)
      }
    }

    return filterApi.subscribe(resetToFirstPageOnFilterChange)
  }, [filterApi, current, pageSize])

  const paginationConfig: UseExistingPaginationReturn<T> = useMemo(() => {
    const onCurrentPageChange: NonNullable<PaginationProps['onChange']> = (current, size) => {
      if (propsOnChange) {
        propsOnChange(current, size)
      } else {
        setCurrent(current)
      }
    }

    const onPageSizeChange: NonNullable<PaginationProps['onShowSizeChange']> = (current, size) => {
      if (propsOnShowSizeChange) {
        propsOnShowSizeChange(current, size)
      } else {
        setPageSize(size)
      }
      if (storageKey) {
        updatePersistentStorage({
          storageKey,
          featureKey: 'pageSize',
          updatedValue: size
        })
      }
    }

    return {
      pagination: {
        cursor,
        current,
        hideOnSinglePage,
        virtualInfiniteScroll,
        rowHeight,
        tableBodyHeight,
        infiniteScrollPageGetter,
        onChange: onCurrentPageChange,
        onShowSizeChange: onPageSizeChange,
        pageSize,
        pageSizeOptions,
        showOnlyTotalSummary,
        showSelected,
        showSizeChanger: propsShowSizeChanger,
        selected,
        simple,
        jumper,
        total,
        totalRoot,
        totalDisplayText,
        isServerPagination: !shouldSliceDataSource
      },
      additional: {
        setCurrent,
        setHideOnSinglePage,
        setPageSize,
        setTotal,
        setTotalRoot,
        setSelected,
        setTotalDisplayText
      }
    }
  }, [
    cursor,
    current,
    hideOnSinglePage,
    virtualInfiniteScroll,
    rowHeight,
    tableBodyHeight,
    infiniteScrollPageGetter,
    pageSize,
    pageSizeOptions,
    showOnlyTotalSummary,
    showSelected,
    propsShowSizeChanger,
    selected,
    simple,
    jumper,
    total,
    totalRoot,
    totalDisplayText,
    shouldSliceDataSource
  ])

  return paginationConfig
}
