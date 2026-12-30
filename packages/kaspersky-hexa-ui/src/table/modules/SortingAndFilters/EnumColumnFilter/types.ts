import { DropdownItemProps, DropdownProps } from '@src/dropdown'

import { TableRecord } from '../../../types'
import { EnumOption, UnitedFilter } from '../../Filters'
import { DropdownColumnTitleProps } from '../types'

export type EnumValue = EnumOption['value']

export type CachedOption = { option: EnumOption, group?: EnumOption }

type ShowSelectedState = {
  count: number,
  active: boolean,
  onToggle: () => void
}

export type EnumSearchHeaderProps = {
  showSearch: boolean,
  searchString: string,
  /** Focus the search field (set when the dropdown opens) */
  autoFocus: boolean,
  onSearch: (value: string, immediate?: boolean) => void,
  showSelected?: ShowSelectedState,
  filterName: string,
  testId?: string
}

export type EnumFilterFooterProps = {
  onReset: () => void,
  onApply?: () => void,
  testId?: string
}

export type UseEnumColumnFilterParams<T extends TableRecord> = Pick<
  DropdownColumnTitleProps<T>,
  'filterApi' |
  'columnKey' |
  'enumFilterType' |
  'hasMultichoiceEnumFilter' |
  'allowMultipleFilters'
> & {
  filterName: string,
  filters?: UnitedFilter<T>[],
  /** `showEnumFiltersInColumn` and no custom column `filters` */
  enabled: boolean,
  dropdownOpened: boolean,
  closeDropdown: () => void,
  testId?: string
}

export type UseEnumColumnFilterResult = {
  /** Enum option items for the "Filter" group of the dropdown, `false` when the column has no enum options */
  items: DropdownItemProps[] | false,
  /** Sticky header items: search field and "Show selected" link */
  header: DropdownProps['header'],
  /** Sticky footer with Reset and (for multiple choice) Apply buttons */
  footer?: DropdownProps['footer'],
  /** `false` for multiple choice: the dropdown stays open until Apply, Reset or click outside */
  closeOnSelect: boolean
}
