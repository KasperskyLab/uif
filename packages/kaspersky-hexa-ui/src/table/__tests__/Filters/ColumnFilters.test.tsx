import { modifyColumns } from '@src/table/test-utils/helpers'
import { MODES, renderByMode } from '@src/table/test-utils/renderByMode'
import { TableTestingClass } from '@src/table/test-utils/TableTestingClass'
import {
  act,
  configure,
  fireEvent,
  screen,
  waitFor
} from '@testing-library/react'

import { generatedData, tableColumns, TableMockProps } from '../../__mocks__'

configure({ testIdAttribute: 'data-testid' })

// Серверные сценарии (мок dataSourceFunction + debounce) не укладываются в дефолтный таймаут jest.
jest.setTimeout(15000)

const TABLE_TEST_ID = 'test-table-test-id'

const defaultProps = {
  klId: 'test-table-kl-id',
  testId: TABLE_TEST_ID,
  columns: tableColumns,
  // Тестам колоночных фильтров не нужен объём данных (проверяют UI дропдауна/сайдбара),
  // а на 100 строках открытие enum-дропдауна + синк с сайдбаром не укладывались в дефолтный таймаут jest.
  dataSource: generatedData.slice(0, 5)
}

const modifiedColumns = modifyColumns(tableColumns, 'group', { showEnumFiltersInColumn: true })

const renderTable = (props: TableMockProps) => TableTestingClass.render({ ...defaultProps, ...props })

/** Enum-опции колоночного фильтра подгружаются асинхронно — дождаться появления опции. */
const waitForEnumOption = async (
  table: TableTestingClass,
  dataIndex: string,
  value: string,
  multiple = false
) => {
  await waitFor(() => {
    expect(table.columnFilters.getOption(dataIndex, value, multiple, true)).not.toBeNull()
  })
}

describe('Table column dropdown filters', () => {
  describe('Basic rendering', () => {
    it('should render filters in column with custom filters', async () => {
      const dataIndex = 'fullname'
      const table = await renderTable({ columns: modifiedColumns })

      const popup = await table.header.openColumnDropdown(dataIndex)
      expect(popup).toBeInTheDocument()

      expect(table.header.getDropdownArrow(dataIndex)).toBeInTheDocument()

      expect(table.columnFilters.getOption(dataIndex, '0')).toBeInTheDocument()
      expect(table.columnFilters.getOption(dataIndex, '1')).toBeInTheDocument()
    })

    it('should render enum filters in column with enum options', async () => {
      const dataIndex = 'group'
      const table = await renderTable({ columns: modifiedColumns })

      const popup = await table.header.openColumnDropdown(dataIndex)
      expect(popup).toBeInTheDocument()

      expect(table.header.getDropdownArrow(dataIndex)).toBeInTheDocument()

      await waitForEnumOption(table, dataIndex, 'Unmanaged')
      await waitForEnumOption(table, dataIndex, 'Sales')
      await waitForEnumOption(table, dataIndex, 'Developers')
      expect(table.columnFilters.getOption(dataIndex, 'Unmanaged', false, true)).toBeInTheDocument()
      expect(table.columnFilters.getOption(dataIndex, 'Sales', false, true)).toBeInTheDocument()
      expect(table.columnFilters.getOption(dataIndex, 'Developers', false, true)).toBeInTheDocument()
    })

    it('should not render dropdown for column without filters and sorting', async () => {
      const dataIndex = 'dateHired'
      const table = await renderTable({ columns: modifiedColumns })

      const title = screen.getByText('Date hired')
      fireEvent.click(title)

      expect(table.header.getDropdownArrow(dataIndex)).not.toBeInTheDocument()

      await waitFor(() => {
        expect(table.header.getDropdown(dataIndex)).not.toBeInTheDocument()
      })
    })
  })

  describe('Filter interactions on group column', () => {
    const columnFilterNames = ['0', '1', '2']
    const enumFilterNames = ['Unmanaged', 'Sales', 'Developers']
    const filterTestCases = [
      {
        name: 'column filters multiple selection',
        allowMultiple: true,
        dataIndex: 'fullname',
        filterNames: columnFilterNames
      },
      {
        name: 'column filters single selection',
        allowMultiple: false,
        dataIndex: 'fullname',
        filterNames: columnFilterNames
      },
      {
        name: 'enum filters multiple selection',
        allowMultiple: true,
        dataIndex: 'group',
        filterNames: enumFilterNames
      },
      {
        name: 'enum filters single selection',
        allowMultiple: false,
        dataIndex: 'group',
        filterNames: enumFilterNames
      }
    ]

    test.each(filterTestCases)('$name', async ({ allowMultiple, dataIndex, filterNames }) => {
      const table = await renderTable({ columns: modifyColumns(modifiedColumns, dataIndex, { allowMultipleFilters: allowMultiple }) })

      const isEnum = dataIndex === 'group'

      const selectFilter = async (value: string) => {
        if (isEnum) await waitForEnumOption(table, dataIndex, value, allowMultiple)
        table.columnFilters.selectFilter(dataIndex, value, allowMultiple, isEnum)
      }
      const isFilterSelected = async (value: string) => {
        return table.columnFilters.isOptionSelected(dataIndex, value, allowMultiple, isEnum)
      }
      const isDropdownClosed = () => table.header.isDropdownClosed(dataIndex)

      await table.header.openColumnDropdown(dataIndex)

      await selectFilter(filterNames[0])
      expect(isDropdownClosed()).toBe(true)

      await table.header.openColumnDropdown(dataIndex)

      if (isEnum) {
        await waitForEnumOption(table, dataIndex, filterNames[0], allowMultiple)
      }
      expect(await isFilterSelected(filterNames[0])).toBe(true)
      expect(await isFilterSelected(filterNames[1])).toBe(false)
      expect(await isFilterSelected(filterNames[2])).toBe(false)

      await selectFilter(filterNames[1])
      expect(isDropdownClosed()).toBe(true)

      await table.header.openColumnDropdown(dataIndex)

      if (isEnum) {
        await waitForEnumOption(table, dataIndex, filterNames[0], allowMultiple)
      }
      if (allowMultiple) {
        expect(await isFilterSelected(filterNames[0])).toBe(true)
        expect(await isFilterSelected(filterNames[1])).toBe(true)
        expect(await isFilterSelected(filterNames[2])).toBe(false)
      } else {
        expect(await isFilterSelected(filterNames[0])).toBe(false)
        expect(await isFilterSelected(filterNames[1])).toBe(true)
        expect(await isFilterSelected(filterNames[2])).toBe(false)
      }

      await selectFilter(filterNames[1])
      expect(isDropdownClosed()).toBe(true)

      await table.header.openColumnDropdown(dataIndex)

      if (isEnum) {
        await waitForEnumOption(table, dataIndex, filterNames[0], allowMultiple)
      }
      if (allowMultiple) {
        expect(await isFilterSelected(filterNames[0])).toBe(true)
        expect(await isFilterSelected(filterNames[1])).toBe(false)
        expect(await isFilterSelected(filterNames[2])).toBe(false)
      } else {
        expect(await isFilterSelected(filterNames[0])).toBe(false)
        expect(await isFilterSelected(filterNames[1])).toBe(false)
        expect(await isFilterSelected(filterNames[2])).toBe(false)
      }

      await selectFilter(filterNames[2])
      expect(isDropdownClosed()).toBe(true)

      await table.header.openColumnDropdown(dataIndex)

      if (isEnum) {
        await waitForEnumOption(table, dataIndex, filterNames[2], allowMultiple)
      }
      if (allowMultiple) {
        expect(await isFilterSelected(filterNames[0])).toBe(true)
        expect(await isFilterSelected(filterNames[1])).toBe(false)
        expect(await isFilterSelected(filterNames[2])).toBe(true)
      } else {
        expect(await isFilterSelected(filterNames[0])).toBe(false)
        expect(await isFilterSelected(filterNames[1])).toBe(false)
        expect(await isFilterSelected(filterNames[2])).toBe(true)
      }
    })
  })

  describe('Enum filters integration', () => {
    const dataIndex = 'group'
    const filterLabel = 'CEO'
    const additionalProps: TableMockProps = {
      useFiltersSidebar: true,
      toolbar: {
        showFilterSidebar: true
      }
    }

    it('should sync filters when added from column', async () => {
      const table = await renderTable({ columns: modifiedColumns, ...additionalProps })

      await table.header.openColumnDropdown(dataIndex)
      await waitForEnumOption(table, dataIndex, filterLabel)
      table.columnFilters.selectFilter(dataIndex, filterLabel, false, true)

      expect(table.filters.getChip({ dataIndex, condition: '=', value: filterLabel })).toBeInTheDocument()

      await table.filters.openSidebar()

      expect(table.filters.getItem(0)).toBeInTheDocument()

      expect(table.filters.getSelectedText(0, 'filter-item-property-select-0')).toBe('Group')
      expect(table.filters.getSelectedText(0, 'filter-item-condition-select-0')).toBe('=')
      expect(table.filters.getSelectedText(0, 'filter-item-value-select-0')).toBe(filterLabel)

      table.filters.remove(0)

      expect(table.filters.getCount()).toBe(0)

      await table.filters.apply()

      expect(table.filters.getChip({ dataIndex, condition: '=', value: filterLabel })).not.toBeInTheDocument()

      await table.header.openColumnDropdown(dataIndex)
      expect(table.columnFilters.isOptionSelected(dataIndex, filterLabel, false, true)).toBeFalsy()
    })

    it('should sync filters when added from sidebar', async () => {
      const table = await renderTable({
        columns: modifyColumns(modifiedColumns, 'fullname', { filteringAvailable: false }),
        ...additionalProps
      })

      await table.filters.openSidebar()
      await table.filters.add()
      await table.filters.apply()

      expect(table.filters.getChip({ dataIndex, condition: '=', value: filterLabel })).toBeInTheDocument()

      await table.header.openColumnDropdown(dataIndex)
      await waitForEnumOption(table, dataIndex, filterLabel)
      expect(table.columnFilters.isOptionSelected(dataIndex, filterLabel, false, true)).toBeTruthy()

      table.columnFilters.selectFilter(dataIndex, filterLabel, false, true)
      await waitFor(() => {
        expect(table.filters.getChip({ dataIndex, condition: '=', value: filterLabel })).not.toBeInTheDocument()
      })
    })
  })
})

describe.each(MODES)('Table column filters - $description', ({ mode }) => {
  const data = generatedData.slice(0, 25)

  it('should apply a column enum filter', async () => {
    const columns = modifyColumns(tableColumns, 'group', { showEnumFiltersInColumn: true })
    const { table, dataSourceFunction } = await renderByMode(mode, data, {
      columns,
      useFiltersSidebar: true,
      toolbar: { showFilterSidebar: true },
      pagination: { pageSize: 20 }
    })
    await table.rows.waitForData()

    await table.header.openColumnDropdown('group')
    await waitForEnumOption(table, 'group', 'CEO')
    table.columnFilters.selectFilter('group', 'CEO', false, true)

    await waitFor(() => expect(table.pagination.getTotal()).toBeLessThan(data.length))
    if (mode === 'server') {
      const dsf = dataSourceFunction as jest.Mock
      await waitFor(() => expect((dsf.mock.lastCall?.[0]?.params.filters ?? []).length).toBeGreaterThan(0))
    }
  })

  it('should apply a predicate column filter on the client but not send it to the server', async () => {
    const { table, dataSourceFunction } = await renderByMode(mode, data, {
      columns: tableColumns,
      pagination: { pageSize: 20 }
    })
    await table.rows.waitForData()

    await table.header.openColumnDropdown('salary')
    table.columnFilters.selectFilter('salary', '0', false, false)

    if (mode === 'client') {
      await waitFor(() => expect(table.pagination.getTotal()).toBeLessThan(data.length))
    } else {
      // Предикатные колоночные фильтры не сериализуются на сервер: params.filters пустой, набор не меняется.
      await act(async () => { await new Promise(resolve => setTimeout(resolve, 400)) })
      const dsf = dataSourceFunction as jest.Mock
      expect(dsf.mock.lastCall?.[0]?.params.filters ?? []).toEqual([])
      expect(table.pagination.getTotal()).toBe(data.length)
    }
  })
})
