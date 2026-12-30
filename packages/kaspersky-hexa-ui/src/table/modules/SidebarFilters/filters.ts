import { MakePartial } from '@helpers/index'
import get from 'lodash/get'
import merge from 'lodash/merge'
import { v4 as uuid } from 'uuid'

import { EnumFilterType, TableColumn, TableRecord } from '../../types'
import {
  isFilterConfig,
  isFilterFromColumn,
  isGroup,
  resolveInitialEnumOptions
} from '../Filters/helpers'
import {
  ActiveFilter,
  DateRangeFilter,
  EnumFilter,
  EnumOption,
  FilterConfig,
  FilterConfigInternal,
  FilterOperation,
  FilterType,
  LegacyEnumOption,
  NumberFilter,
  TextFilter,
  UnitedFilter
} from '../Filters/types'

const isDateValid = (date: Date) => !isNaN(date.valueOf())

export const getEnumOption = (
  value: EnumOption | LegacyEnumOption | undefined | null
): EnumOption | null => {
  if (typeof value === 'undefined' || value === null) {
    return null
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return {
      label: String(value),
      value
    }
  }

  return {
    label: value.label,
    value: value.value,
    dataLabel: value.dataLabel,
    ...(Array.isArray(value.options) && {
      options: value.options
        .map((el: EnumOption | LegacyEnumOption) => getEnumOption(el))
        .filter((el): el is EnumOption => el !== null)
    })
  }
}

export const getNewFilter = async <T extends TableRecord = TableRecord>(
  column: TableColumn<T>,
  attribute?: string
): Promise<FilterConfigInternal> => {

  const resultFilter: MakePartial<FilterConfigInternal, 'value'> = {
    id: uuid(),
    name: column.filterName || String(column.key),
    isUserDefined: true,
    type: column.filterType?.type as FilterConfigInternal['type'] || FilterType.Text,
    condition: FilterOperation.eq
  }

  const attributes = column.filterAttributes
  const resultAttribute = attributes?.find(el => el.name === attribute) || attributes?.[0]
  if (resultAttribute?.name) {
    resultFilter.attribute = {
      name: resultAttribute.name
    }
    resultFilter.type = resultAttribute.filter.type as FilterConfigInternal['type']
  }

  const operations = column.filterType?.operations
  if (operations?.length) {
    resultFilter.condition = operations[0].operation
  }

  const units = column.filterType?.type === FilterType.Number ? column.filterType.units : undefined

  switch (resultFilter.type) {
    case FilterType.Enum: {
      const enumFilter = resultFilter as EnumFilter & { id: string }
      const enumFilterType = column.filterType as EnumFilterType | undefined

      const getter = resultAttribute?.filter?.getAvailableOptions || enumFilterType?.getAvailableOptions
      const availableOptions = await resolveInitialEnumOptions({
        getAvailableOptions: getter,
        search: enumFilterType?.search
      }, column.key)
      const firstOption = availableOptions?.[0]
      const defaultEnumValue = firstOption?.options?.length ? firstOption.options[0] : firstOption

      return {
        ...enumFilter,
        value: defaultEnumValue?.value ?? null
      } as FilterConfigInternal
    }
    case FilterType.Boolean:
      return {
        ...resultFilter,
        type: FilterType.Boolean,
        value: true
      } as FilterConfigInternal
    case FilterType.DateRange:
      return {
        ...resultFilter,
        type: FilterType.DateRange,
        value: { from: null, to: null }
      } as FilterConfigInternal
    case FilterType.DateTime:
      return {
        ...resultFilter,
        type: FilterType.DateTime,
        value: null
      } as FilterConfigInternal
    case FilterType.Number:
      return {
        ...resultFilter,
        type: FilterType.Number,
        value: null,
        unit: units?.options[0]?.value
      } as FilterConfigInternal
    case FilterType.Text:
    default:
      return {
        ...resultFilter,
        type: FilterType.Text,
        value: null
      } as FilterConfigInternal
  }
}

export const getDateFilter = (filter: DateRangeFilter) => {
  return {
    date: (row: TableRecord) => {
      const date = new Date(row[filter.name])
      const minDate = new Date(filter.value.from || '')
      const maxDate = new Date(filter.value.to || '')

      switch (filter.condition) {
        case FilterOperation.eq:
          return (date >= minDate && date <= maxDate) || (!isDateValid(minDate) && date <= maxDate) || (!isDateValid(maxDate) && date >= minDate)
        default:
          return date < minDate || date > maxDate
      }
    }
  }
}

export const getNumberFilter = (filter: NumberFilter) => {
  return {
    number: (row: TableRecord) => {
      const filterValue = filter.value
      const value = row[filter.name]

      if (filterValue == null) {
        return value === '' || value == null
      }

      switch (filter.condition) {
        case (FilterOperation.eq):
          return value === filterValue
        case (FilterOperation.lt):
          return value < filterValue
        case (FilterOperation.gt):
          return value > filterValue
        default:
          return value !== filterValue
      }
    }
  }
}

export const getTextFilter = (filter: TextFilter) => {
  return {
    text: (row: TableRecord) => {
      const value = get(row, filter.name)?.toLowerCase?.() ?? ''
      const filterValue = filter.value?.toLowerCase?.() ?? ''

      switch (filter.condition) {
        case FilterOperation.eq:
          return value === filterValue
        case FilterOperation.cont:
          return value.includes(filterValue)
        case FilterOperation.ncont:
          return !value.includes(filterValue)
        default:
          return value !== filterValue
      }
    }
  }
}

export const getEnumFilter = (filter: EnumFilter) => {
  return {
    text: (row: TableRecord) => {
      const value = row?.[filter.name]?.toLowerCase?.() ?? ''
      const filterValue = filter.value?.toLowerCase?.() ?? ''

      switch (filter.condition) {
        case FilterOperation.eq:
          return value === filterValue
        default:
          return value !== filterValue
      }
    }
  }
}

export function getTableFilters (filters: FilterConfig[]): ActiveFilter {
  return filters.reduce(
    (activeFilter: ActiveFilter, filter: FilterConfig, index: number) => {
      switch (filter.type) {
        case FilterType.DateRange:
          activeFilter[index] = getDateFilter(filter)
          break
        case FilterType.Number:
          activeFilter[index] = getNumberFilter(filter)
          break
        case FilterType.Enum:
          activeFilter[index] = getEnumFilter(filter)
          break
        case FilterType.Text:
        default:
          // @ts-expect-error это легаси с ActiveFilter, которое использует современные типы
          activeFilter[index] = getTextFilter(filter)
      }
      return activeFilter
    },
    {}
  )
}

export const getColumnFilters = <T extends TableRecord = TableRecord>(filterItems: UnitedFilter<T>[]): ActiveFilter => (
  filterItems.reduce<ActiveFilter>((acc, filterItem) => {
    if (isGroup(filterItem) && filterItem.id.startsWith('column.')) {
      filterItem.items
        .filter(item => isFilterFromColumn(item))
        .forEach(columnFilter => {
          if (acc[columnFilter.name]) {
            acc[columnFilter.name][columnFilter.filterName] = columnFilter.predicate!
          } else {
            acc[columnFilter.name] = { [columnFilter.filterName]: columnFilter.predicate! }
          }
        })
    }
    return acc
  }, {})
)

export const getActiveFilters = <T extends TableRecord = TableRecord>(filterItems: UnitedFilter<T>[]): ActiveFilter => {
  const sidebarFilters = getTableFilters(filterItems.filter(isFilterConfig))
  const columnFilters = getColumnFilters(filterItems)
  return merge(sidebarFilters, columnFilters)
}
