import { TableContext, useTableContext, useTableUpdate } from './context/TableContext'
import { composeWithModules, tableModules } from './modules'
import { Table } from './Table'
export { useVT, type VtOpts } from './virtualizedtableforantd4'

const tableWithModules = composeWithModules(Table, tableModules)
const TableWithoutModules = Table

export {
  TableContext,
  tableModules, // don't use it!
  tableWithModules as Table,
  TableWithoutModules,
  useTableContext,
  useTableUpdate
}

export type { ToolbarCommonProps, ToolbarWithAllVisibleTabHeaders, ToolbarWithOnlyOneHiddenTabHeader } from './modules/ToolbarIntegration'
export * from './modules/SidebarFilters'
export type {
  ActiveFilter,
  DateRangeFilter,
  EnumFilter,
  EnumOption,
  FilterAttributes,
  FilterConfig,
  FilterFromColumn,
  FilterGroup,
  UnitedFilter
} from './modules/Filters'
export { FilterOperation, FilterType, MAX_ENUM_OPTIONS } from './modules/Filters'
export type { ActiveSorting, SortType } from './modules/SortingAndFilters'
export { isFilterConfig, isFilterFromColumn, isGroup, isSidebarFilter } from './modules/Filters/helpers'
export type { CustomFilterOperations } from './modules/Filters/types'
export { PresetsLocalStorage, usePresetsLocalStorage } from './modules/Presets'
export type { TablePreset, TablePresetDraft, TablePresetsProp, TableView } from './modules/Presets'

export type {
  EnumFilterType,
  EnumOptionsGetter,
  ITableProps,
  TableColumn,
  TableFilterUnits,
  TableFilterUnitsOption,
  TablePaginationProps,
  TableRecord,
  TableRef,
  TableRowSelection,
  TableRowSelectionData,
  TableToolbarProps
} from './types'
