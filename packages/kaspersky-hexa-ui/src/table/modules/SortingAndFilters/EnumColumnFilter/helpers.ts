import { TableRecord } from '../../../types'
import {
  EnumFilterInternal,
  FilterApi,
  FilterOperation,
  FilterType,
  SidebarFilter,
  UnitedFilter
} from '../../Filters'
import { getEnumFilters, isFilterConfig, isSidebarFilter } from '../../Filters/helpers'
import { EnumOption } from '../../Filters/types'
import { createEnumFilter } from '../../SortingAndFilters/helpers'

import { EnumValue } from './types'

export const getAppliedEnumValues = <T extends TableRecord> (
  filters: UnitedFilter<T>[] | undefined,
  filterName: string
): EnumValue[] => (
  getEnumFilters(filters)
    .filter(filter => (
      filter.name === filterName &&
      (filter.condition === FilterOperation.eq || filter.condition === FilterOperation.cont_or)
    ))
    .flatMap(filter => (Array.isArray(filter.value) ? filter.value : [filter.value]) as EnumValue[])
)

export const withoutColumnEnumFilters = <T extends TableRecord> (
  filters: UnitedFilter<T>[] | undefined,
  filterName: string
) => (
  (filters ?? []).filter((filter): filter is SidebarFilter<T> => (
    isSidebarFilter(filter) &&
    !(isFilterConfig(filter) && filter.type === FilterType.Enum && filter.name === filterName)
  ))
)

export const filterEnumOptions = (options: EnumOption[], searchString: string): EnumOption[] => {
  const normalizedQuery = String(searchString ?? '').trim().toLowerCase()

  if (!normalizedQuery) return options

  return options
    .map(option => {
      if (Array.isArray(option.options)) {
        const filteredOptions = filterEnumOptions(option.options, searchString)
        return filteredOptions.length > 0 ? { ...option, options: filteredOptions } : null
      }

      const label = String(option.dataLabel ?? option.label ?? '')
      return label.toLowerCase().includes(normalizedQuery) ? option : null
    })
    .filter((option): option is EnumOption => option !== null)
}

export const applyEnumValues = <T extends TableRecord> (
  filterApi: FilterApi<T>,
  filters: UnitedFilter<T>[] | undefined,
  filterName: string,
  values: EnumValue[]
): void => {
  const rest = withoutColumnEnumFilters(filters, filterName)

  if (!values.length) {
    filterApi.setExternalSidebarFilters(rest)
    return
  }

  const filter = createEnumFilter(filterName, values[0])
  const next: EnumFilterInternal = values.length > 1
    ? { ...filter, value: values, condition: FilterOperation.cont_or }
    : filter

  filterApi.setExternalSidebarFilters([...rest, next])
}
