import { ITableProps, TableRecord } from '../../types'

import { ResolvedVirtualization, TableVirtualization } from './types'

const ROW_HEIGHT = { standard: 40, compact: 28 }

const defaultVirtualizationConfig = {
  rows: true,
  columns: true,
  /** Rows kept mounted beyond the viewport. The block below rounds the window out by a few more, so
   *  the real buffer is 4-8 rows — enough that a fast wheel flick lands on rows that are already
   *  there instead of on the spacer standing in for them. */
  rowOverscan: 4,
  columnOverscan: 1,
  /** How many rows / columns the window edges snap to. See blockRangeExtractor: the rendered set
   *  then changes once per block instead of once per row, which is what keeps wheel scrolling
   *  smooth. The two trade against each other — measured, a bigger column block makes horizontal
   *  scrolling cheaper and vertical dearer, because every row-window move re-renders the wider
   *  column window, and a bigger row block the other way round. See the README. */
  rowBlock: 5,
  columnBlock: 2
}

export const getVirtualizationConfig = <T extends TableRecord>(props: ITableProps<T>): ResolvedVirtualization => {
  const config: TableVirtualization = typeof props.virtualization === 'object' ? props.virtualization : {}

  return {
    ...defaultVirtualizationConfig,
    estimatedRowHeight: ROW_HEIGHT[props.rowMode ?? 'standard'],
    ...config
  }
}

/**
  * What we cannot window, and why:
  * - `expandedRowRender`: one record renders two rows, so what rc-table renders stops matching
  *   the list we counted and every offset drifts;
  * - a function `components.body`, or anyone supplying `components.table`: that is another
  *   implementation owning the body — the older `useVT` virtualization does both, and it is what
  *   `pagination.virtualInfiniteScroll` turns on — and two of us windowing the same rows would
  *   fight over every offset.
  */
const canVirtualizeTable = <T extends TableRecord>(props: ITableProps<T>) => {
  return (
    !!props.virtualization &&
    !props.__EXPERIMENTAL__VIRTUAL &&
    typeof props.components?.body !== 'function' &&
    !props.components?.table &&
    !props.expandable?.expandedRowRender
  )
}

export const canVirtualizeRows = <T extends TableRecord>(props: ITableProps<T>, config?: ResolvedVirtualization) => {
  const resolvedConfig = config ?? getVirtualizationConfig(props)
  const canVirtualize = canVirtualizeTable(props)

  return canVirtualize && resolvedConfig.rows
}

/**
 * Horizontal windowing can only place columns it can measure without rendering them, so every
 * visible column needs a numeric width.
 */
export const canVirtualizeColumns = <T extends TableRecord>(
  props: ITableProps<T>,
  columnWidths: number[] | null,
  config?: ResolvedVirtualization
) => {
  const resolvedConfig = config ?? getVirtualizationConfig(props)
  const canVirtualize = canVirtualizeTable(props)

  return canVirtualize && resolvedConfig.rows && !!columnWidths?.length
}