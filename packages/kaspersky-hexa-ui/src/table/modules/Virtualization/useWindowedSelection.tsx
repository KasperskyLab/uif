import Checkbox from 'antd/es/checkbox'
import React, { useMemo, useState } from 'react'

import { TableRecord, TableRowSelection } from '../../types'
import { findRowByKey } from '../hooks/rowSelection/helpers'

type UseWindowedSelectionProps<T extends TableRecord> = {
  rowSelection: TableRowSelection<T> | undefined,
  rows: T[],
  rowsOn: boolean
}

/** Lets default Antd's rowSelection survive the window (dataSource is sliced, so "select all"
  * selects only current rows window) — keys preserved, "select all" covers the whole list.
  * `builtInRowSelection` and "no selection" pass through unchanged.
  */
export const useWindowedSelection = <T extends TableRecord>({
  rowSelection,
  rows,
  rowsOn
}: UseWindowedSelectionProps<T>): TableRowSelection<T> | undefined => {
  const shouldConrollRowSelection = rowsOn && !!rowSelection && !rowSelection.builtInRowSelection
  const [internalKeys, setFallbackKeys] = useState<string[]>([])

  const externalKeys = shouldConrollRowSelection && Array.isArray(rowSelection?.selectedRowKeys)
    ? rowSelection.selectedRowKeys
    : undefined

  const selectedRowKeys = externalKeys ?? internalKeys

  return useMemo(() => {
    if (!shouldConrollRowSelection) return rowSelection

    const allSelectableKeys = rows.filter(row => !rowSelection!.getCheckboxProps!(row).disabled).map(row => row.key)
    const selectedRowKeysSet = new Set(selectedRowKeys)
    const isAllSelected = !!allSelectableKeys.length && allSelectableKeys.every(key => selectedRowKeysSet.has(key))
    const isSomeSelected = !!selectedRowKeys.length && !isAllSelected

    const onChange = (nextKeys: React.Key[]) => {
      const newKeys = nextKeys.map(String)
      if (externalKeys === undefined) setFallbackKeys(newKeys)

      const nextRows = newKeys.map(key => findRowByKey(rows, key)).filter((row): row is T => Boolean(row))
      rowSelection!.onChange?.(nextKeys, nextRows)
    }

    const onSelectAll = () => {
      if (isAllSelected) {
        onChange([])
      } else {
        onChange(allSelectableKeys)
      }
    }

    const header = rowSelection.type === 'radio' || !!rowSelection.columnTitle || rowSelection!.hideSelectAll
      ? rowSelection.columnTitle
      : (
          <Checkbox
            checked={isAllSelected}
            indeterminate={isSomeSelected}
            disabled={!allSelectableKeys.length}
            onChange={onSelectAll}
          />
        )

    return {
      ...rowSelection!,
      preserveSelectedRowKeys: true,
      selectedRowKeys,
      columnTitle: header,
      onChange: onChange
    }
  }, [shouldConrollRowSelection, rowSelection, rows, externalKeys, selectedRowKeys])
}