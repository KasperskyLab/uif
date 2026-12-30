import { DropdownItemProps } from '@src/dropdown'
import { Meta } from '@storybook/react'
import React, { useEffect, useState } from 'react'

import { Clock, Copy, Delete } from '@kaspersky/hexa-ui-icons/16'

import { Table } from '..'
import {
  generatedData,
  tableColumns,
  TableMockProps,
  TableMockStory
} from '../__mocks__'
import { FilterConfig, FilterOperation, FilterType } from '../modules/Filters'
import { modifyColumns } from '../test-utils/helpers'

import { Wrapper } from './_commonConstants'

type ScreenshotTableProps = TableMockProps & {
  autoOpenTestIds?: string[]
}

const ScreenshotTable = ({ autoOpenTestIds, ...tableProps }: ScreenshotTableProps) => {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const currentId = autoOpenTestIds?.[step]
    if (!currentId) return

    let attempts = 0

    const interval = setInterval(() => {
      const target = document.querySelector<HTMLElement>(`[data-testid="${currentId}"]`)

      if (target) {
        target.click()
        setStep((prev) => prev + 1)
      } else if (++attempts >= 100) {
        // 100 попыток по 200мс = 20 секунд
        clearInterval(interval)
      }
    }, 200)

    return () => clearInterval(interval)
  }, [autoOpenTestIds, step])

  return (
    <Wrapper>
      <Table {...tableProps} />
    </Wrapper>
  )
}

const meta: Meta<TableMockProps> = {
  title: 'Screenshot Tests/Table',
  component: ScreenshotTable,
  args: {
    columns: tableColumns,
    dataSource: generatedData
  },
  tags: ['!autodocs', '!manifest'],
  parameters: {
    controls: { include: [] }
  }
}

export default meta

const customDropdownItems: DropdownItemProps[] = [
  {
    key: 'custom-group-1',
    type: 'group',
    title: 'Action',
    children: [
      {
        key: 'custom-copy',
        componentsBefore: [<Copy key="copy-icon" />],
        children: 'Copy value',
        onClick: () => {}
      }
    ]
  },
  { key: 'custom-divider-1', type: 'divider', children: null },
  {
    key: 'custom-display-format',
    type: 'submenu',
    title: 'Display format',
    children: [
      {
        key: 'custom-format-text',
        componentsBefore: [<Clock key="clock-icon" />],
        children: 'Text'
      },
      { key: 'custom-format-time', children: 'Time' },
      { key: 'custom-format-date', children: 'Date' }
    ]
  },
  {
    key: 'custom-delete',
    componentsBefore: [<Delete key="delete-icon" />],
    children: 'Clear value',
    onClick: () => {}
  }
]

export const ColumnDropdownOpened: TableMockStory = {
  name: 'Column dropdown with custom items',
  args: {
    testId: 'table-column-screenshot',
    columns: modifyColumns(tableColumns, 'fullname', { customDropdownItems }),
    dataSource: generatedData.slice(0, 10)
  },
  render: args => (
    <ScreenshotTable
      {...args}
      autoOpenTestIds={['table-column-screenshot-table-header-dropdown-fullname-title']}
    />
  )
}

export const ColumnsSettingsOpened: TableMockStory = {
  name: 'Column settings sidebar opened',
  args: {
    testId: 'table-columns-settings-screenshot',
    toolbar: {
      showColumns: true,
      showGrouping: true
    },
    columns: tableColumns.map(col => ({
      ...col,
      ...(col.dataIndex !== 'fullname' && { hideColumnAvailable: true })
    }))
  },
  render: args => (
    <ScreenshotTable {...args} autoOpenTestIds={['table-settings']} />
  )
}

const sidebarDefaultFilters: FilterConfig[] = [
  {
    name: 'group',
    condition: FilterOperation.eq,
    type: FilterType.Enum,
    value: 'Developers'
  },
  {
    name: 'fullname',
    condition: FilterOperation.cont,
    type: FilterType.Text,
    value: 'a'
  },
  {
    name: 'salary',
    condition: FilterOperation.gt,
    type: FilterType.Number,
    value: 150000
  },
  {
    name: 'dateHired',
    condition: FilterOperation.eq,
    type: FilterType.DateRange,
    value: {
      from: 1672520400000,
      to: 1690837200000
    }
  }
]

export const SidebarFiltersOpened: TableMockStory = {
  name: 'Sidebar filters with presets opened',
  args: {
    testId: 'table-sidebar-filters-screenshot',
    useFiltersSidebar: true,
    toolbar: {
      showFilterSidebar: true
    },
    defaultFilters: sidebarDefaultFilters
  },
  render: args => (
    <ScreenshotTable {...args} autoOpenTestIds={['table-filter-sidebar']} />
  )
}

export const LoaderIsVisibleForWideTablesWithStickyHeader: TableMockStory = {
  name: 'Loader is visible for wide tables with sticky header',
  args: {
    columns: tableColumns.map(x => ({ ...x, width: 300 })),
    dataSourceFunction: () => new Promise(() => {}),
    resizingMode: 'scroll',
    stickyHeader: 0
  }
}