import { SetState } from '@helpers/hooks/useStateProps'

import {
  CustomSorter,
  EnumFilterType,
  ITableProps,
  TableColumn,
  TableRecord
} from '../../types'
import { FilterApi } from '../Filters'

export type SortType = 'asc' | 'desc'

export type ActiveSorting<T extends TableRecord = TableRecord> = {
  field?: string,
  attribute?: string,
  direction?: SortType,
  columnId?: string,
  columnServerField?: string,
  isDefaultSortDisabled?: boolean,
  customSorter?: CustomSorter<T>
}

export type DropdownColumnTitleProps<T extends TableRecord = TableRecord> = Pick<
  TableColumn<T>,
  'title' |
  'columnId' |
  'columnServerField' |
  'isSortable' |
  'filterName' |
  'sortingAttributes' |
  'filters' |
  'allowMultipleFilters' |
  'showEnumFiltersInColumn' |
  'showFilterIcon' |
  'closeDropdownOnSelect' |
  'customDropdownItems'
> & {
  columnKey: string,
  filterApi?: FilterApi<T> | null,
  hasMultichoiceEnumFilter: boolean,
  enumFilterType?: EnumFilterType,
  activeSorting: ActiveSorting<T>,
  setActiveSorting: SetState<ActiveSorting<T>>
} & Pick<ITableProps<T>, 'klId' | 'testId' | 'onDropdownFiltersChange'>
