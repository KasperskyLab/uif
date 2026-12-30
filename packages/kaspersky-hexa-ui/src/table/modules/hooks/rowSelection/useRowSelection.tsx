import { SetState } from '@helpers/hooks/useStateProps'
import { MakeRequired } from '@helpers/typesHelpers'
import { useRefMethod } from '@src/table/context/TableContext'
import { flattenDataSource } from '@src/table/helpers/common'
import { TableRowSelection as RowSelectionAntd } from 'antd/lib/table/interface'
import cn from 'classnames'
import React, { useCallback, useEffect, useMemo, useState } from 'react'

import checkboxStyles from '../../../../checkbox/Checkbox.module.scss'
import radioStyles from '../../../../radio/Radio.module.scss'
import { useTableContext, useTableUpdate } from '../../../context/TableContext'
import {
  ITableProps,
  TableRecord,
  TableRowSelection,
  TableRowSelectionData
} from '../../../types'
import { PaginationMode } from '../../Initial'
import { UsePaginationConfigReturn } from '../usePaginationConfig'

import { getCascadeItems } from './cascade'
import { HeaderCheckbox } from './HeaderCheckbox'
import {
  findRowByKey,
  getSelectedRootKeys,
  renderCell,
  updateKeys,
  updateRows
} from './helpers'
import { getGroupCheckboxOnChange, renderGroupCell } from './useGroupRowSelection'

type UseRowSelectionProps<T extends TableRecord = TableRecord> = {
  disabled: boolean,
  paginationMode: PaginationMode,
  setSelected?: SetState<number | undefined>,
  tableId?: string,
  withSelection: boolean,
  useDataSourceFunction: boolean
} & MakeRequired<Pick<ITableProps<T>, 'rowSelection' | 'dataSource' | '__EXPERIMENTAL__GROUP__SELECTION'>, 'dataSource'> &
  Pick<UsePaginationConfigReturn['pagination'], 'current' | 'pageSize' | 'total'>

export const useRowSelection = <T extends TableRecord = TableRecord> ({
  __EXPERIMENTAL__GROUP__SELECTION,
  rowSelection: rowSelectionProps,
  current,
  dataSource,
  disabled,
  paginationMode,
  tableId,
  pageSize,
  setSelected,
  total,
  withSelection,
  useDataSourceFunction
}: UseRowSelectionProps<T>): RowSelectionAntd<T> | undefined => {
  const updateContext = useTableUpdate<T>()

  const flatDataSource = useMemo(() => flattenDataSource(dataSource), [dataSource])

  const {
    getPreselectedRows,
    hasSelectAll = true,
    processSelection,
    builtInRowSelection,
    renderCell: rawRenderCell,
    ...restRowSelection
  } = rowSelectionProps ?? {}

  const getCheckboxProps: TableRowSelection<T>['getCheckboxProps'] = (row) => {
    const externalCheckboxProps = restRowSelection.getCheckboxProps?.(row)

    return {
      ...externalCheckboxProps,
      // @ts-expect-error data-testid is not defined in type but it can be used in external getCheckboxProps
      'data-testid': externalCheckboxProps?.['data-testid'] ?? row.key ? `table-row__select-${row.key}` : 'table-row__select',
      className: cn(
        externalCheckboxProps?.className,
        {
          'table-row-has-expandable': withSelection,
          [radioStyles.radio]: rowSelectionProps?.type === 'radio',
          [checkboxStyles.checkbox]: rowSelectionProps?.type !== 'radio'
        }
      ),
      disabled: externalCheckboxProps?.disabled || disabled || row._disabled || row._selectionDisabled
    }
  }

  useEffect(() => {
    if (rowSelectionProps && !builtInRowSelection && rowSelectionProps.selectedRowKeys) {
      updateContext({ rowSelection: { selectedRowKeys: rowSelectionProps.selectedRowKeys as string[] } })
    }
  }, [rowSelectionProps?.selectedRowKeys, builtInRowSelection])

  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [deselectedRowKeys, setDeselectedRowKeys] = useState<string[]>([])
  const [isSelectedAll, setIsSelectedAll] = useState(false)

  const [selectedRootKeys, setSelectedRootKeys] = useState<string[]>([])

  const [selectedRows, setSelectedRows] = useState<T[]>([])
  const [deselectedRows, setDeselectedRows] = useState<T[]>([])

  const selectableRows = flatDataSource.filter(row => !getCheckboxProps(row).disabled)

  const currentPageRows = useTableContext((state) => state.currentPageRows)

  useEffect(() => {
    if (!builtInRowSelection) return
    setSelectedRows(prevRows => updateRows(prevRows, selectedRowKeys, dataSource))
  }, [selectedRowKeys])

  useEffect(() => {
    if (!builtInRowSelection) return
    setDeselectedRows(prevRows => updateRows(prevRows, deselectedRowKeys, dataSource))
  }, [deselectedRowKeys, dataSource])

  const groupsMap = useTableContext(state => state.groupsMap)

  const renderCellWithGroups: TableRowSelection<T>['renderCell'] = (_, row, __, originNode) => {
    if (row.isGroupTitle && groupsMap && __EXPERIMENTAL__GROUP__SELECTION) {
      if (rowSelectionProps?.type === 'radio') {
        return null
      }

      const groupItemKeys = groupsMap.get(row.groupKey) || []

      const onChange = getGroupCheckboxOnChange({
        groupItemKeys,
        isSelectedAll,
        setSelectedRowKeys,
        setDeselectedRowKeys,
        useDataSourceFunction
      })

      return renderGroupCell({
        groupItemKeys,
        isSelectedAll,
        selectedRowKeys,
        deselectedRowKeys,
        useDataSourceFunction,
        checkboxProps: {
          onChange,
          disabled: row._disabled || disabled
        }
      })
    } else if (rawRenderCell) {
      return rawRenderCell(_, row, __, originNode)
    } else {
      return renderCell(_, row, __, originNode)
    }
  }

  useEffect(() => {
    if (!builtInRowSelection) return

    setSelectedRootKeys(prev => {
      const selectedPageRoots = getSelectedRootKeys(dataSource, selectedRowKeys)
      const unselectedPageRoots = dataSource.filter(row => !selectedPageRoots.includes(row.key)).map(row => row.key)
      const result = updateKeys(prev, selectedPageRoots, unselectedPageRoots)

      return prev.length === result.length && prev.every((key, index) => key === result[index]) ? prev : result
    })
  }, [dataSource, selectedRowKeys])

  useEffect(() => {
    if (!builtInRowSelection) return

    switch (paginationMode) {
      case 'client':
        setIsSelectedAll(flatDataSource.length !== 0 && selectableRows.length > 0 && selectableRows.every(row => selectedRowKeys.includes(row.key)))
        return
      case 'server':
      case 'pseudo-server':
        setIsSelectedAll(prevIsSelectedAll => (
          prevIsSelectedAll || flatDataSource.length !== 0 && !!total && selectedRowKeys.length === total
        ))
    }
  }, [useDataSourceFunction, selectedRowKeys.length, deselectedRowKeys.length, flatDataSource.length, total])

  useEffect(() => {
    if (!builtInRowSelection || !setSelected) return

    if (isSelectedAll) {
      const hasTreeData = flatDataSource.length !== dataSource.length
      if (!hasTreeData) {
        if (useDataSourceFunction) {
          setSelected(total ? total - deselectedRowKeys.length : total)
        } else {
          setSelected(total)
        }
      } else {
        setSelected(selectedRowKeys.length)
      }
    } else {
      setSelected(selectedRowKeys.length)
    }
  }, [useDataSourceFunction, isSelectedAll, setSelected, selectedRowKeys, deselectedRowKeys, total])

  useEffect(() => {
    if (!builtInRowSelection) return

    const rowSelectionData: TableRowSelectionData<T> = {
      selectedRowKeys,
      selectedRows,
      deselectedRowKeys,
      deselectedRows,
      isSelectedAll,
      selectedRootKeys
    }

    updateContext({
      rowSelection: rowSelectionData
    })

    processSelection?.(rowSelectionData)
    /* Excluding selectedRowKeys, deselectedRowKeys and isSelectedAll from deps to prevent double processSelection calls,
     * because all of them cause selectedRows/deselectedRows recalculation.
     */
  }, [selectedRows, deselectedRows, selectedRootKeys])

  const selectAllRows = (rowsToSelect: T[], shouldClearDeselected = false) => {
    if (shouldClearDeselected) {
      setDeselectedRowKeys([])
    }
    const itemsToProcess = rowsToSelect.map(row => ({
      key: row.key,
      isSelected: true
    }))
    processItemsSelection(itemsToProcess)
  }

  const processItemsSelection = useCallback((items: { key: string, isSelected: boolean }[]) => {
    const validItems = items.filter(item => {
      const row = findRowByKey(dataSource, item.key)
      return !row || !getCheckboxProps(row).disabled
    })

    if (validItems.length === 0) return

    if (rowSelectionProps?.type === 'radio') {
      const lastSelected = validItems[validItems.length - 1]
      if (lastSelected.isSelected) {
        setSelectedRowKeys([lastSelected.key])
      }
      return
    }

    const keysToAdd = validItems
      .filter(item => item.isSelected)
      .map(item => item.key)

    const keysToRemove = validItems
      .filter(item => !item.isSelected)
      .map(item => item.key)

    setSelectedRowKeys(prev => updateKeys(prev, keysToAdd, keysToRemove))

    if (useDataSourceFunction) {
      setDeselectedRowKeys(prev => updateKeys(prev, keysToRemove, keysToAdd))
    }
  }, [dataSource, rowSelectionProps?.type, useDataSourceFunction])

  useEffect(() => {
    if (!builtInRowSelection) return
    if (isSelectedAll) {
      selectAllRows(flatDataSource.filter(row => !deselectedRowKeys.includes(row.key)))
    }
  }, [flatDataSource])

  const [triggerPreselectedRows, setTriggerPreselectedRows] = useState(false)

  useEffect(() => {
    if (!builtInRowSelection) return

    const updateSelectedRows = async () => {
      let preselectedKeys: string[] = []

      if (getPreselectedRows) {
        preselectedKeys = await getPreselectedRows(dataSource)
      } else {
        dataSource.forEach(row => {
          if (row._selected && !deselectedRowKeys.includes(row.id)) {
            preselectedKeys.push(row.key)
          }
        })
      }

      if (preselectedKeys.length) {
        setSelectedRowKeys(prev => Array.from(new Set([...prev, ...preselectedKeys])))
      }
    }

    dataSource.length && updateSelectedRows()
  }, [dataSource, getPreselectedRows, triggerPreselectedRows])

  useRefMethod('setPreselectedRows', () => setTriggerPreselectedRows(prev => !prev))

  const resetSelection = useCallback(() => {
    setSelectedRowKeys([])
    setDeselectedRowKeys([])
    setSelectedRows([])
    setDeselectedRows([])
    setIsSelectedAll(false)
    setSelectedRootKeys([])
  }, [])

  useRefMethod('resetSelection', resetSelection)

  const onSelectAll = () => {
    selectAllRows(flatDataSource, true)
    if (paginationMode === 'server' || paginationMode === 'pseudo-server') {
      setIsSelectedAll(true)
    }
  }

  const onSelectCurrentPage = () => {
    let rowsToSelect: T[]
    switch (paginationMode) {
      case 'client':
        rowsToSelect = flattenDataSource(currentPageRows)
        break
      case 'server':
      case 'pseudo-server':
        rowsToSelect = flatDataSource
    }

    selectAllRows(rowsToSelect)
  }

  if (!rowSelectionProps) return

  if (!builtInRowSelection) {
    return {
      ...rowSelectionProps,
      getCheckboxProps
    }
  }
  const didWeKnowAboutAllData = paginationMode === 'client' || total !== undefined && total <= pageSize

  const disableSelectAll = didWeKnowAboutAllData
    ? dataSource.length === 0 || dataSource.every(row => getCheckboxProps(row).disabled)
    : dataSource.length === 0

  const currentPageData = flattenDataSource(currentPageRows)
  const disableSelectAllOnCurrentPage = !currentPageData.length || currentPageData.every(row => getCheckboxProps(row).disabled)

  const rowSelection: RowSelectionAntd<T> & Pick<TableRowSelection<T>, 'builtInRowSelection'> = {
    ...restRowSelection,
    builtInRowSelection: true,
    columnWidth: 0,
    columnTitle: hasSelectAll && restRowSelection.type !== 'radio' && (
      <HeaderCheckbox
        tableId={tableId}
        disableSelectAll={disableSelectAll}
        disableSelectAllOnCurrentPage={disableSelectAllOnCurrentPage}
        selectedRowsLength={selectedRowKeys.length}
        deselectedRowsLength={deselectedRowKeys.length}
        useDataSourceFunction={useDataSourceFunction}
        isSelectedAll={isSelectedAll}
        resetSelection={resetSelection}
        onSelectAll={onSelectAll}
        onSelectCurrentPage={onSelectCurrentPage}
      />
    ),
    hideSelectAll: hasSelectAll === false,
    onSelect: (row, isSelected) => {
      if (!row.isGroupTitle) {
        const isCascade = rowSelectionProps?.checkStrictly === false && rowSelectionProps?.type !== 'radio'
        const itemsToProcess = isCascade
          ? getCascadeItems(dataSource, row.key, isSelected, selectedRowKeys, key => {
              const node = findRowByKey(dataSource, key)
              return !!node && !!getCheckboxProps(node).disabled
            })
          : [{ key: row.key, isSelected }]

        processItemsSelection(itemsToProcess)
      }
    },
    selectedRowKeys,
    renderCell: renderCellWithGroups,
    getCheckboxProps
  }

  return rowSelection
}
