import { ITableProps, TableColumn, TableRecord } from '@src/table'
import { findColumnByKey, isColumnReadonly } from '@src/table/helpers/common'
import { getPersistentStorageValue } from '@src/table/helpers/persistentStorage'

import { TablePresetColumns } from '../Presets/types'

export const SIDEBAR_SETTINGS_CLASS = 'table-settings-sidebar'

type GetPreparedGroupByProps<T extends TableRecord> = {
  externalGroupBy?: string,
  defaultGroupBy?: string,
  presetGroupBy?: string,
  storageKey?: ITableProps<T>['storageKey'],
}

export const getPreparedGroupBy = <T extends TableRecord>({
  externalGroupBy,
  defaultGroupBy,
  presetGroupBy,
  storageKey
}: GetPreparedGroupByProps<T>): string => {
  let newGroupBy = externalGroupBy
  if (storageKey) {
    const storageValue = getPersistentStorageValue({
      storageKey,
      featureKey: 'groupBy'
    })
    newGroupBy = newGroupBy ?? storageValue

    // storageKey доходит сюда под системным пресетом или без пресетов вовсе, под пресетом хранилище главнее
    if (presetGroupBy !== undefined) {
      return storageValue ?? presetGroupBy
    }
  }

  // 1. preset 2. external groupBy 3. LS 4. defaultGroupBy
  return presetGroupBy ?? newGroupBy ?? defaultGroupBy ?? ''
}

export const sortColumns = <T extends TableRecord>(columns: TableColumn<T>[]) => (
  columns
    .map((column, index) => ({ ...column, sortIndex: column.sortIndex ?? index }))
    .sort((columnA, columnB) => columnA.sortIndex - columnB.sortIndex)
)

type GetPreparedColumnsProps<T extends TableRecord> = {
  nextPropsColumns: TableColumn<T>[],
  prevPropsColumns?: TableColumn<T>[],
  tableColumns: TableColumn<T>[],
  storageKey: ITableProps<T>['storageKey'],
  expandableConfig: ITableProps<T>['expandable'],
  presetColumnsState?: TablePresetColumns
}

export const getPreparedColumns = <T extends TableRecord>({
  nextPropsColumns,
  prevPropsColumns,
  tableColumns,
  storageKey,
  expandableConfig,
  presetColumnsState
}: GetPreparedColumnsProps<T>) => {
  const columnsSettings = getPersistentStorageValue({
    storageKey: storageKey!,
    featureKey: 'columns'
  })

  const columns = nextPropsColumns.map((nextPropsColumn, index) => {
    if (isColumnReadonly(nextPropsColumn)) return nextPropsColumn

    const newPropsColumnKey = String(nextPropsColumn.key)
    const tableColumn = findColumnByKey(tableColumns, newPropsColumnKey)
    const presetColumn = presetColumnsState?.[newPropsColumnKey]
    const savedColumn = columnsSettings?.[newPropsColumnKey]

    const result: TableColumn<T> = {
      ...nextPropsColumn,
      // 1. LS 2. Preset 3. Current state 4. Original props 5. Default
      show:  savedColumn?.show ??
        presetColumn?.show ??
        tableColumn?.show ??
        nextPropsColumn.show ??
        true,
      sortIndex:  savedColumn?.sortIndex ??
        presetColumn?.sortIndex ??
        tableColumn?.sortIndex ??
        nextPropsColumn.sortIndex ??
        index
    }

    // Changed external props take priority over preset, LS and current state.
    const oldPropsColumn = prevPropsColumns && findColumnByKey(prevPropsColumns, newPropsColumnKey)

    const showChangedFromProps = oldPropsColumn && oldPropsColumn.show !== nextPropsColumn.show
    const sortIndexChangedFromProps = oldPropsColumn && oldPropsColumn.sortIndex !== nextPropsColumn.sortIndex

    result.show = showChangedFromProps ? nextPropsColumn.show : result.show
    result.sortIndex = sortIndexChangedFromProps ? nextPropsColumn.sortIndex : result.sortIndex

    // Column with expand toggle icon show be always shown and we can't change it
    if (expandableConfig?.expandColumnName === nextPropsColumn.key) {
      result.show = true
      result.hideColumnAvailable = false
    }

    // `onlyForFiltering` column shouldn't be shown and we can't change it
    if (nextPropsColumn.onlyForFiltering) {
      result.show = false
      result.hideColumnAvailable = false
    }

    return result
  })

  return columns
}
