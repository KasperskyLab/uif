import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { Meta } from '@storybook/react'
import React from 'react'

import { Table } from '..'
import MetaData from '../__meta__/meta.json'
import {
  generatedData,
  getMockEnumOptions,
  groupedNames,
  groups,
  tableColumns as baseColumns,
  TableMockStory
} from '../__mocks__'
import { FilterOperation, FilterType } from '../modules/Filters'
import { EnumOption } from '../modules/Filters/types'
import { modifyColumns } from '../test-utils/helpers'

import { Wrapper } from './_commonConstants'
import ColumnEnumFiltersDocs from './docs/ColumnEnumFiltersDocs.md'

const tableColumns = baseColumns.map(col => ({
  ...col,
  isSortable: false,
  sortingAttributes: undefined,
  filters: undefined
}))

export default {
  title: 'Hexa UI Components/Table/Filters/Enum',
  component: Table,
  tags: ['skip-visual'],
  args: {
    useFiltersSidebar: true,
    toolbar: {
      showFilterSidebar: true
    },
    columns: tableColumns,
    dataSource: generatedData,
    filterVersion: 2
  },
  parameters: {
    badges: [badges.stable],
    docs: {
      page: withMeta(MetaData, ColumnEnumFiltersDocs, false)
    },
    controls: {
      exclude: /(columns|dataSource|pagination|toolbar|filterVersion)/
    }
  },
  decorators: [
    (Story, context) => <Wrapper><Story {...context} /></Wrapper>
  ]
} as Meta

export const ShowEnumFiltersInColumn: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'group', { showEnumFiltersInColumn: true })
  }
}

const groupedGroupOptions: EnumOption[] = [
  {
    value: 'group-leadership',
    label: 'Leadership',
    options: [
      { value: 'CEO', label: 'CEO' },
      { value: 'Managers', label: 'Managers' }
    ]
  },
  {
    value: 'group-people',
    label: 'People',
    options: [
      { value: 'HR', label: 'HR' },
      { value: 'Teamleads', label: 'Teamleads' }
    ]
  },
  {
    value: 'group-engineering',
    label: 'Engineering',
    options: [
      { value: 'Developers', label: 'Developers' },
      { value: 'Financials', label: 'Financials' }
    ]
  },
  {
    value: 'group-other',
    label: 'Other',
    options: [
      { value: 'Sales', label: 'Sales' },
      { value: 'Unmanaged', label: 'Unmanaged' }
    ]
  }
]

export const ClientMultipleSearchGrouped: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'group', {
      showEnumFiltersInColumn: true,
      isSortable: true,
      filterType: {
        type: FilterType.Enum,
        getAvailableOptions: async () => groupedGroupOptions,
        search: { enabled: true }
      }
    })
  }
}

export const ClientMultipleSearchCustom: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'group', {
      showEnumFiltersInColumn: true,
      filterType: {
        type: FilterType.Enum,
        getAvailableOptions: async (searchString) => {
          const query = searchString?.toLowerCase() || ''
          const options = groups.map(group => ({ value: group, label: group }))

          return options.filter(option => String(option.label ?? '').toLowerCase().startsWith(query))
        },
        search: {
          enabled: true,
          customSearch: true
        }
      }
    })
  }
}

export const ServerSingleSearch: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'fullname', {
      showEnumFiltersInColumn: true,
      allowMultipleFilters: false,
      isSortable: true,
      filterType: {
        type: FilterType.Enum,
        operations: [{ operation: FilterOperation.eq }, { operation: FilterOperation.neq }],
        search: { isServer: true },
        getAvailableOptions: getMockEnumOptions()
      }
    })
  }
}

export const ServerMultipleSearch: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'fullname', {
      showEnumFiltersInColumn: true,
      isSortable: true,
      filterType: {
        type: FilterType.Enum,
        search: { isServer: true },
        getAvailableOptions: getMockEnumOptions()
      }
    })
  }
}

export const ServerMultipleSearchGrouped: TableMockStory = {
  args: {
    columns: modifyColumns(tableColumns, 'fullname', {
      showEnumFiltersInColumn: true,
      filterType: {
        type: FilterType.Enum,
        search: { isServer: true },
        getAvailableOptions: getMockEnumOptions(groupedNames)
      }
    })
  }
}
