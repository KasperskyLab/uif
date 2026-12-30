import { Checkbox } from '@src/checkbox'
import { Dropdown, DropdownItemProps } from '@src/dropdown'
import React, { FC, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const selectionCheckboxStates = ['nothing', 'all', 'some'] as const
type SelectionCheckboxState = typeof selectionCheckboxStates[number]

export type HeaderCheckboxProps = {
  tableId?: string,
  disableSelectAll: boolean,
  disableSelectAllOnCurrentPage: boolean,
  selectedRowsLength: number,
  deselectedRowsLength: number,
  isSelectedAll: boolean,
  resetSelection: () => void,
  onSelectAll: () => void,
  onSelectCurrentPage: () => void,
  useDataSourceFunction: boolean
}

export const HeaderCheckbox: FC<HeaderCheckboxProps> = ({
  disableSelectAll,
  disableSelectAllOnCurrentPage,
  selectedRowsLength,
  deselectedRowsLength,
  isSelectedAll,
  resetSelection,
  onSelectAll,
  onSelectCurrentPage,
  useDataSourceFunction,
  tableId
}) => {
  const { t } = useTranslation()

  const [checkboxState, setCheckboxState] = useState<SelectionCheckboxState>('nothing')
  const [menuVisible, setMenuVisible] = useState(false)

  useEffect(() => {
    if (isSelectedAll && (useDataSourceFunction ? deselectedRowsLength === 0 : true)) {
      setCheckboxState('all')
    } else if (selectedRowsLength === 0) {
      setCheckboxState('nothing')
    } else {
      setCheckboxState('some')
    }
  }, [isSelectedAll, useDataSourceFunction, selectedRowsLength, deselectedRowsLength])

  const idPrefix = tableId ? `${tableId}-` : 'table-'
  const checkboxId = `${idPrefix}select-all-checkbox`
  const dropdownId = `${idPrefix}select-all-dropdown`

  const overlay: DropdownItemProps[] = [
    {
      testId: 'select-current-page',
      klId: 'select-current-page',
      onClick: onSelectCurrentPage,
      disabled: disableSelectAllOnCurrentPage,
      children: t('table.selectAll.selectCurrentPage')
    },
    {
      testId: 'select-all',
      klId: 'select-all',
      onClick: onSelectAll,
      children: t('table.selectAll.selectAll')
    },
    ...(checkboxState === 'some' ? [{
      testId: 'deselect-all',
      klId: 'deselect-all',
      onClick: resetSelection,
      children: t('table.selectAll.deselectAll')
    }] : [])
  ]

  return (
    <Dropdown
      overlay={overlay}
      trigger={['click']}
      disabled={disableSelectAll}
      visible={menuVisible}
      onVisibleChange={(visible) => { if (checkboxState !== 'all') setMenuVisible(visible) }}
      klId={dropdownId}
      testId={dropdownId}
    >
      <Checkbox
        checked={checkboxState === 'all'}
        indeterminate={checkboxState === 'some'}
        onChange={() => { if (checkboxState === 'all') resetSelection() }}
        testId={checkboxId}
        klId={checkboxId}
        disabled={disableSelectAll}
      />
    </Dropdown>
  )
}
