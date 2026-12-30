import { Text } from '@src/typography'
import React from 'react'

import { Placeholder } from '@kaspersky/hexa-ui-icons/16'

import {
  FilterType,
  TableColumn,
  TableRecord
} from '..'
import { flattenDataSource } from '../helpers/common'
import { EnumOption, FilterApi, SidebarFilter, TableCustomFilterFunction } from '../modules/Filters'
import { isFilterConfig, isGroup } from '../modules/Filters/helpers'
import { EnumOptionsGetter, TableDataSourceFunction } from '../types'

import {
  cities,
  FILE_SIZE_UNIT_FACTORS,
  fileSizeUnitsOptionsSegmented,
  fileSizeUnitsOptionsSelect,
  groups,
  SIZE_UNITS
} from './constants'
import { generatedData } from './generatedData'
import { MockRow } from './types'

const formatFileSize = (valueInMb: number): string => {
  let value = valueInMb * 1e6
  let unitIndex = 0
  while (value >= 1000 && unitIndex < SIZE_UNITS.length - 1) {
    value /= 1000
    unitIndex += 1
  }
  return `${Math.round(value)} ${SIZE_UNITS[unitIndex]}`
}

const columnName = {
  fullname: 'Fullname',
  group: 'Group',
  salary: 'Salary',
  dateHired: 'Date hired',
  datetime: 'Datetime',
  isTrainee: 'Trainee',
  details: 'Details',
  fileSize: 'Storage space'
} as const

const createColumn = (dataIndex: keyof typeof columnName): TableColumn<MockRow> => ({
  title: columnName[dataIndex],
  hideColumnAvailable: true,
  key: dataIndex,
  dataIndex,
  show: true
})

export const fileSizeColumn = (control: 'select' | 'segmented-button' = 'segmented-button'): TableColumn<MockRow> => ({
  ...createColumn('fileSize'),
  filterType: {
    type: FilterType.Number,
    min: 0,
    units: { control, options: control === 'select' ? fileSizeUnitsOptionsSelect : fileSizeUnitsOptionsSegmented }
  },
  render: function FileSizeCell (value) {
    return value == null ? undefined : formatFileSize(Number(value))
  },
  width: 100
})

const normalizeFilterUnits = <T extends TableRecord = TableRecord> (
  filters: SidebarFilter<T>[],
  columns: TableColumn<T>[]
): SidebarFilter<T>[] => filters.map(filter => {
  if (!isFilterConfig(filter) || filter.type !== FilterType.Number) return filter
  if (filter.unit == null || filter.value == null) return filter

  const unitColumn = columns.find(column => column.key === filter.name)
  const units = unitColumn?.filterType?.type === FilterType.Number ? unitColumn?.filterType?.units : undefined

  if (!units) return filter

  const unitFactor = FILE_SIZE_UNIT_FACTORS[filter.unit]
  const canonicalFactor = FILE_SIZE_UNIT_FACTORS['mb']

  if (unitFactor == null) return filter
  return { ...filter, value: (filter.value as number) * unitFactor / canonicalFactor }
})

export const createMockDataSourceFunction = <T extends TableRecord = TableRecord> (
  dataSource: T[],
  columns: TableColumn<T>[],
  delayMs = 0
): TableDataSourceFunction<T> => {
  const isTree = dataSource.some(row => Boolean(row.children?.length))
  return async ({
    page,
    pageSize,
    params,
    sorting
  }) => {
    if (delayMs > 0) {
      await new Promise(resolve => setTimeout(resolve, delayMs))
    }

    let processedData = [...dataSource]

    if (params?.searchString) {
      processedData = applySearch(processedData, params.searchString)
    }

    if (params?.filters && params.filters.length > 0) {
      // use your filter system instead of FilterApi
      const filterApi = new FilterApi<T>({ defaultFilters: normalizeFilterUnits(params.filters, columns), columns })
      processedData = filterApi.filterRows(processedData)
    }

    if (sorting) {
      const sortField = sorting.field || sorting.attribute
      if (sortField) {
        processedData = applySorting(processedData, sorting.field, sorting.attribute, sorting.isAsc)
      }
    }

    if (params?.groupBy) {
      processedData = applyGrouping(processedData, params.groupBy)
    }

    const startIndex = page * pageSize
    const endIndex = startIndex + pageSize
    const rows = processedData.slice(startIndex, endIndex)

    if (isTree) {
      return {
        rows,
        totalCount: flattenDataSource(processedData).length,
        totalRoot: processedData.length
      }
    }

    const totalCount = processedData.length

    return {
      rows,
      totalCount
    }
  }
}

const applySearch = <T extends TableRecord = TableRecord> (data: T[], searchString?: string): T[] => {
  if (!searchString?.trim()) return data

  const searchLower = searchString.toLowerCase().trim()
  return data.filter(item => (
    Object.values(item).some(value => (
      value !== null &&
      value !== undefined &&
      String(value).toLowerCase().includes(searchLower)
    ))
  ))
}

const applySorting = <T extends TableRecord = TableRecord> (
  data: T[],
  field: string | undefined,
  attribute: string | undefined,
  isAsc: boolean
): T[] => {
  const getSortValue = (row: T): T[keyof T] | undefined => {
    const base = field ? row[field as keyof T] : undefined
    if (attribute && base && typeof base === 'object') {
      return (base as T['details'])[attribute as keyof T['details']]
    }
    return field ? base : row[attribute as keyof T]
  }

  return [...data].sort((a, b) => {
    const aValue = getSortValue(a)
    const bValue = getSortValue(b)

    if (aValue == null && bValue == null) return 0
    if (aValue == null) return isAsc ? -1 : 1
    if (bValue == null) return isAsc ? 1 : -1

    const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    return isAsc ? comparison : -comparison
  })
}

const applyGrouping = <T extends TableRecord = TableRecord> (data: T[], groupBy: keyof T): T[] => {
  return [...data].sort((a, b) => {
    const aGroupValue = a[groupBy] || ''
    const bGroupValue = b[groupBy] || ''

    if (aGroupValue < bGroupValue) return -1
    if (aGroupValue > bGroupValue) return 1
    return 0
  })
}

export const mockCustomFilterFunction: TableCustomFilterFunction<MockRow> = (rows, filters, renderList, { rowMatchesFilter, rowMatchesGroup }) => {
  const filteredRows = rows.filter(row => (
    filters.every(filter => isGroup(filter) ? rowMatchesGroup(row, filter) : rowMatchesFilter(row, filter))
  ))
  renderList(filteredRows)
}

export const tableColumns: TableColumn<MockRow>[] = [
  {
    ...createColumn('fullname'),
    allowMultipleFilters: true,
    filterType: { type: FilterType.Text },
    filters: [
      {
        name: 'Should start with A (example of a long filter name that wraps to the next line when the maximum width of the dropdown is reached - 600 pixels)',
        elementBefore: <Placeholder />,
        filter: row => !!row.fullname.match(/^A.*$/g)
      },
      {
        name: 'Should contain "Evgenija"',
        filter: row => !!row.fullname.match(/Evgenija/g)
      },
      {
        name: 'Should start with E',
        filter: row => !!row.fullname.match(/^E.*$/g)
      }
    ],
    isSortable: true,
    width: 160
  },
  {
    ...createColumn('group'),
    filterType: {
      type: FilterType.Enum,
      getAvailableOptions: async () => groups.map(group => ({ value: group, label: <>{group}</> }))
    },
    groupingAvailable: true,
    showEnumFiltersInColumn: true,
    width: 100
  },
  {
    ...createColumn('salary'),
    filterType: { type: FilterType.Number },
    filters: [
      {
        name: 'Should be >300000',
        filter: row => row.salary > 300000
      },
      {
        name: 'Should be <300000',
        filter: row => row.salary < 300000
      }
    ],
    width: 100
  },
  {
    ...createColumn('dateHired'),
    filterType: { type: FilterType.DateTime, dateOnly: true },
    width: 120
  },
  {
    ...createColumn('datetime'),
    filterType: { type: FilterType.DateTime },
    width: 200
  },
  {
    ...createColumn('isTrainee'),
    filterType: {
      type: FilterType.Boolean,
      onStateName: 'Yes',
      offStateName: 'No'
    },
    groupingAvailable: true,
    render: function IsTraineeCell (value) {
      return value ? 'Yes' : 'No'
    },
    width: 100
  },
  {
    ...createColumn('details'),
    sortingAttributes: [
      {
        label: 'Email',
        attribute: 'email',
        field: 'details'
      },
      {
        label: 'City',
        attribute: 'city',
        field: 'details'
      }
    ],
    filterAttributes: [
      {
        label: 'Email',
        name: 'email',
        filter: {
          type: FilterType.Text
        }
      },
      {
        label: 'City',
        name: 'city',
        filter: {
          type: FilterType.Enum,
          getAvailableOptions: async () => cities.map(city => ({ value: city, label: city }))
        }
      }
    ],
    render: function DetailsCell (value) {
      return (
        <div>
          <div>
            <Text color="secondary">Email: </Text>
            <Text>{value?.email}</Text>
          </div>
          <div>
            <Text color="secondary">City: </Text>
            <Text>{value?.city}</Text>
          </div>
        </div>
      )
    }
  }
]

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const mockFullnames: string[] = Array.from(new Set(generatedData.map(row => row.fullname))).sort()

export const groupNames = (names: string[]) => Array.from(
  names.reduce((groups, name) => {
    const letter = name.charAt(0).toUpperCase()
    return groups.set(letter, [...(groups.get(letter) ?? []), name])
  }, new Map<string, string[]>()),
  ([letter, names]) => ({
    value: `group-${letter}`,
    label: letter,
    options: names.map(name => ({ value: name, label: name }))
  })
)

export const flatNames: EnumOption[] = mockFullnames.map(name => ({ value: name, label: name }))
export const groupedNames: EnumOption[] = groupNames(mockFullnames)

const filterEnumOptions = (options: EnumOption[], normalizedQuery: string): EnumOption[] => (
  options
    .map(option => {
      if (Array.isArray(option.options)) {
        const filteredOptions = filterEnumOptions(option.options, normalizedQuery)
        return filteredOptions.length > 0 ? { ...option, options: filteredOptions } : null
      }

      const label = String(option.dataLabel ?? option.label ?? '')
      return !normalizedQuery || label.toLowerCase().includes(normalizedQuery)
        ? option
        : null
    })
    .filter((option): option is EnumOption => option !== null)
)

export const getMockEnumOptions = (
  options: EnumOption[] = flatNames,
  { delay = 300 }: { delay?: number } = {}
): EnumOptionsGetter => async (searchString, page) => {
  await wait(delay)

  if (searchString === undefined) return []
  if (page !== 1) return []

  const normalizedQuery = searchString.trim().toLowerCase()

  return filterEnumOptions(options, normalizedQuery)
}
