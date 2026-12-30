import { SetState } from '@helpers/hooks/useStateProps'
import { ITableProps, TableRecord, useTableContext } from '@src/table'
import { useRefMethod } from '@src/table/context/TableContext'
import { TableDataSourceFunctionArgs } from '@src/table/types'
import debounce from 'lodash/debounce'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'
// eslint-disable-next-line camelcase
import { unstable_batchedUpdates } from 'react-dom'

import { SidebarFilter } from '../Filters'

import { PageLoadStatus, TablePaginationConfigExtended, UsePaginationConfigReturn } from './usePaginationConfig'

type UseDataSourceProps<T extends TableRecord = TableRecord> =
  Pick<ITableProps<T>, 'dataSourceFunction' | 'patchDataSource' | 'onDataSourceChange' | 'loading'> & {
    additional: UsePaginationConfigReturn<T>['additional'],
    dataSourceClient: ITableProps<T>['dataSource'],
    pagination: TablePaginationConfigExtended<T>,
    setIsInited: SetState<ITableProps<T>['isInited']>,
    setIsClientGroupSortingDisabled: SetState<boolean | undefined>,
    setIsDefaultSortDisabled: SetState<boolean | undefined>,
    isServerInfiniteScroll: boolean
  }

const EMPTY_ARR: TableRecord[] = []

type UseDataSourceResult<T extends TableRecord> = {
  dataSource: T[],
  isInitialLoading: boolean,
  pageLoadStatus?: PageLoadStatus,
  retryPage?: () => void
}

export const useDataSource = <T extends TableRecord = TableRecord> ({
  additional,
  dataSourceClient,
  dataSourceFunction,
  patchDataSource,
  onDataSourceChange,
  pagination,
  setIsInited,
  loading,
  setIsDefaultSortDisabled,
  setIsClientGroupSortingDisabled,
  isServerInfiniteScroll
}: UseDataSourceProps<T>): UseDataSourceResult<T> => {
  const [dataSource, setDataSource] = useState<T[]>(EMPTY_ARR as T[])
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const isDataSourceFunctionDisabled = pagination.paginationDisabled || !dataSourceFunction

  const patchedData = useMemo(() => {
    if (!dataSourceClient) return EMPTY_ARR as T[]
    return patchDataSource ? patchDataSource(dataSourceClient) : dataSourceClient
  }, [dataSourceClient, patchDataSource])

  useEffect(() => {
    if (dataSourceClient) {
      onDataSourceChange?.(patchedData)
    }
  }, [patchedData, onDataSourceChange])

  useEffect(() => {
    if (!dataSourceFunction) {
      const isInited = !!patchedData?.length || !loading && !dataSourceClient?.length
      setIsInited(isInited)
    }
  }, [dataSourceFunction, patchedData, dataSourceClient, loading])

  const { groupBy, filterApi, searchValue, sorting } = useTableContext(state => ({
    groupBy: state.groupBy,
    filterApi: state.filterApi,
    searchValue: state.searchValue,
    sorting: state.sorting
  }))

  const [filters, setFilters] = useState<SidebarFilter<T>[]>(filterApi?.getSidebarFilters() || [])

  useEffect(() => {
    if (isDataSourceFunctionDisabled) return

    if (filterApi) {
      const getFiltersCallback = () => {
        setFilters(filterApi.getSidebarFilters() || [])
      }
      getFiltersCallback()
      return filterApi.subscribe(getFiltersCallback)
    }
  }, [filterApi, isDataSourceFunctionDisabled])

  const [pageLoadStatus, setPageLoadStatus] = useState<PageLoadStatus>('loading')

  const debouncedFetchDataSource = useCallback(
    debounce(async (args: TableDataSourceFunctionArgs<T>) => {
      if (!dataSourceFunction) return

      if (!isServerInfiniteScroll || args.page === 0) setIsInited(false)
      try {
        const {
          rows,
          isClientGroupsSortingDisabled,
          isDefaultSortDisabled,
          paginationDisabled: hideOnSinglePage,
          totalCount,
          totalRoot,
          totalDisplayText
        } = await dataSourceFunction(args)
        const isLastPage = rows.length === 0 || (args.page + 1) * args.pageSize >= (totalRoot ?? totalCount)
        const patchedRows = patchDataSource ? patchDataSource(rows) : rows
        /**
         * Batch all result state updates into a single commit. Inside an async callback (after await) React 17 / legacy root does NOT batch,
         * so each setState triggers a separate synchronous re-render of the whole table. unstable_batchedUpdates collapses them into
         * one render and turns the spinner off (setIsInited) in the same commit the rows appear.
         */
        unstable_batchedUpdates(() => {
          const shouldAppendPage = isServerInfiniteScroll && args.page > 0
          setDataSource(previousRows =>
            shouldAppendPage ? [...previousRows, ...patchedRows] : patchedRows)
          if (isServerInfiniteScroll) setPageLoadStatus(isLastPage ? 'finished' : 'loaded')
          !pagination.paginationDisabled && additional?.setTotal(totalCount)
          totalRoot !== undefined && !pagination.paginationDisabled && additional?.setTotalRoot(totalRoot)
          isClientGroupsSortingDisabled !== undefined && setIsClientGroupSortingDisabled(isClientGroupsSortingDisabled)
          isDefaultSortDisabled !== undefined && setIsDefaultSortDisabled(isDefaultSortDisabled)
          hideOnSinglePage !== undefined && additional?.setHideOnSinglePage(hideOnSinglePage)
          totalDisplayText !== undefined && additional?.setTotalDisplayText(totalDisplayText)
          setIsInitialLoading(false)
          setIsInited(true)
        })
        onDataSourceChange?.(patchedRows)
      } catch (e) {
        console.error('[hexa-ui][table] Unable to fetch data from dataSourceFunction', e)

        unstable_batchedUpdates(() => {
          if (isServerInfiniteScroll) setPageLoadStatus('error')
          setIsInitialLoading(false)
          setIsInited(true)
        })
      }
    }, 300),
    [
      dataSourceFunction,
      patchDataSource,
      onDataSourceChange,
      additional?.setTotal,
      additional?.setTotalRoot,
      additional?.setHideOnSinglePage,
      pagination.paginationDisabled,
      isServerInfiniteScroll
    ]
  )

  const [dataSourceFunctionTrigger, setDataSourceFunctionTrigger] = useState(false)
  const retryPage = useCallback(() => setDataSourceFunctionTrigger(prev => !prev), [])

  const params: Omit<TableDataSourceFunctionArgs<T>, 'page'> = useMemo(() => ({
    pageSize: pagination.pageSize,
    params: {
      filters,
      groupBy,
      searchString: searchValue
    },
    sorting: {
      attribute: sorting.attribute,
      field: sorting.columnServerField || sorting.columnId || sorting.field,
      isDefaultSortDisabled: sorting.isDefaultSortDisabled,
      isAsc: sorting.direction === 'asc'
    }
  }), [pagination.pageSize, filters, groupBy, searchValue, sorting])

  /**
   * Key the effect by the CONTENT of the request params. During table init the `filters`/`sorting` references can change while their values
   * stay the same (filterApi re-init, sorting restored from storage). Previously that re-ran the effect below and, on every re-run, cancelled
   * the not-yet-fired debounce — postponing the single fetch and keeping the spinner up. Now the effect reacts only to real content changes.
   * If filters are not serializable (predicates/cycles) we fall back to the `params` object, i.e. exactly the previous behavior, without crashing.
   */
  const paramsKey = useMemo(() => {
    try {
      return JSON.stringify(params)
    } catch {
      return params
    }
  }, [params])

  const previousParamsKey = useRef<typeof paramsKey>()
  const setCurrent = additional?.setCurrent

  useEffect(() => {
    if (isDataSourceFunctionDisabled) return
    const page = pagination.current - 1
    if (isServerInfiniteScroll) {
      setPageLoadStatus('loading')
      if (previousParamsKey.current !== paramsKey && page !== 0) {
        setCurrent?.(1)
        return
      }
      previousParamsKey.current = paramsKey
    }
    debouncedFetchDataSource({ ...params, page })
    return () => {
      debouncedFetchDataSource.cancel()
    }
  }, [paramsKey, dataSourceFunctionTrigger, pagination.current, isServerInfiniteScroll, setCurrent, debouncedFetchDataSource])

  useRefMethod('triggerDataSourceFunction', () => {
    setDataSourceFunctionTrigger(prev => !prev)
    previousParamsKey.current = undefined
  })

  if (isDataSourceFunctionDisabled) {
    return { dataSource: patchedData, isInitialLoading: false }
  }

  return { dataSource, isInitialLoading, pageLoadStatus, retryPage }
}
