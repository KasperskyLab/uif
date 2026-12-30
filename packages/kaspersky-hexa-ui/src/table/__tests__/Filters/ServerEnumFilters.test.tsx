import { modifyColumns } from '@src/table/test-utils/helpers'
import { TableTestingClass } from '@src/table/test-utils/TableTestingClass'
import { EnumOptionsGetter } from '@src/table/types'
import {
  act,
  configure,
  fireEvent,
  screen,
  waitFor
} from '@testing-library/react'

import {
  generatedData,
  getMockEnumOptions,
  groupNames,
  tableColumns,
  TableMockProps
} from '../../__mocks__'
import { FilterOperation, FilterType } from '../../modules/Filters'
import { isFilterConfig } from '../../modules/Filters/helpers'

configure({ testIdAttribute: 'data-testid' })

const TABLE_TEST_ID = 'test-table-test-id'
const DROPDOWN_PREFIX = 'table-header-dropdown'
const DATA_INDEX = 'fullname'

const names = ['Anna Efimova', 'Boris Ershov', 'Darja Tolmacheva', 'Denis Nikiforov']
const flatNames = names.map(name => ({ value: name, label: name }))
const groupedNames = groupNames(names)

const dropdownTestId = (postfix: string) => `${TABLE_TEST_ID}-${DROPDOWN_PREFIX}-${postfix}`

const queryByTestId = (postfix: string) => document.querySelector<HTMLElement>(`[data-testid="${dropdownTestId(postfix)}"]`)

const getSearchInput = (): HTMLInputElement => {
  const element = queryByTestId(`${DATA_INDEX}-enum-search`)!
  return (element.tagName === 'INPUT' ? element : element.querySelector('input')) as HTMLInputElement
}

const getShowSelectedLink = () => queryByTestId(`${DATA_INDEX}-enum-show-selected`)!
const getApplyButton = () => queryByTestId('filters-apply-button')
const getResetButton = () => queryByTestId('filters-reset-button')!

const search = async (value: string) => {
  fireEvent.change(getSearchInput(), { target: { value } })
  await act(async () => { await Promise.resolve() })
}

const waitForOptions = async (table: TableTestingClass, ...values: string[]) => {
  await waitFor(() => values.forEach(value => expect(table.columnFilters.getOption(DATA_INDEX, value, false, true)).toBeInTheDocument()))
}

const renderTable = async (
  getter: EnumOptionsGetter,
  props: TableMockProps = {},
  filterType: Record<string, unknown> = {}
) => {
  const onFiltersChange = jest.fn()
  const table = await TableTestingClass.render({
    klId: 'test-table-kl-id',
    testId: TABLE_TEST_ID,
    dataSource: generatedData.slice(0, 5),
    filterVersion: 2,
    onFiltersChange,
    ...props,
    columns: modifyColumns(tableColumns, DATA_INDEX, {
      filters: undefined,
      allowMultipleFilters: false,
      showEnumFiltersInColumn: true,
      filterType: {
        type: FilterType.Enum,
        getAvailableOptions: getter,
        search: { isServer: true },
        ...filterType
      }
    })
  })
  return { table, onFiltersChange }
}

const lastEnumFilter = (onFiltersChange: jest.Mock) => {
  const filters = onFiltersChange.mock.lastCall?.[0] ?? []
  return filters.find((filter: unknown) => isFilterConfig(filter as never) && (filter as { name: string }).name === DATA_INDEX)
}

describe('Column enum filter with server-side options', () => {
  describe('loading and search', () => {
    it('should request the first page on open, show a loader and render the response', async () => {
      // Opening the dropdown takes a few hundred ms in jsdom, so the request must outlive it to see the loader
      const getter = jest.fn(getMockEnumOptions(flatNames, { delay: 1500 }))
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)

      expect(getter).toHaveBeenCalledWith('', 1)
      expect(queryByTestId(`${DATA_INDEX}-enum-loader`)).toBeInTheDocument()

      await waitFor(() =>
        names.forEach(value =>
          expect(table.columnFilters.getOption(DATA_INDEX, value, false, true)).toBeInTheDocument()), { timeout: 4000 })

      expect(queryByTestId(`${DATA_INDEX}-enum-loader`)).not.toBeInTheDocument()
      expect(getSearchInput()).toBeInTheDocument()
      expect(getApplyButton()).toBeInTheDocument()
      expect(getResetButton()).toBeInTheDocument()
    })

    it('should send the search string after debounce and render the response', async () => {
      const getter = jest.fn(getMockEnumOptions(flatNames, { delay: 0 }))
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)
      await search('D')

      await waitFor(() => expect(getter).toHaveBeenLastCalledWith('D', 1))
      await waitForOptions(table, 'Darja Tolmacheva', 'Denis Nikiforov')
      expect(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', false, true)).not.toBeInTheDocument()
    })

    it('should send the search string immediately on Enter', async () => {
      const getter = jest.fn(getMockEnumOptions(flatNames, { delay: 0 }))
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      await search('Bo')
      fireEvent.keyDown(getSearchInput(), { key: 'Enter', code: 'Enter' })

      expect(getter).toHaveBeenLastCalledWith('Bo', 1)
      await waitForOptions(table, 'Boris Ershov')
      expect(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', false, true)).not.toBeInTheDocument()
    })

    it('should show the empty message when nothing is found', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      await search('zzz')
      fireEvent.keyDown(getSearchInput(), { key: 'Enter', code: 'Enter' })

      await waitFor(() => expect(queryByTestId(`${DATA_INDEX}-enum-empty`)).toBeInTheDocument())
    })

    it('should render group titles of a hierarchical response described', async () => {
      const getter = getMockEnumOptions(groupedNames, { delay: 0 })
      const { table } = await renderTable(getter)

      const popup = await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      const groupTitles = Array.from(popup.querySelectorAll('[data-dropdown-item-group]'))
        .map(el => el.textContent)
        .filter(text => text?.length === 1)
      expect(groupTitles).toEqual(['A', 'B', 'D'])
    })
  })

  describe('single choice', () => {
    it('should apply the value on click and close the dropdown', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table, onFiltersChange } = await renderTable(getter, { filterVersion: 1 })

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      expect(getApplyButton()).not.toBeInTheDocument()
      expect(getResetButton()).toBeInTheDocument()
      expect(queryByTestId(`${DATA_INDEX}-enum-show-selected`)).not.toBeInTheDocument()

      await act(async () => { fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', false, true)!) })

      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))
      expect(lastEnumFilter(onFiltersChange)).toMatchObject({ condition: FilterOperation.eq, value: 'Anna Efimova' })
    })
  })

  describe('multiple choice (draft, Apply, Reset)', () => {
    it('should keep the dropdown open on click and apply the draft on Apply', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table, onFiltersChange } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Boris Ershov', true, true)!)

      expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(false)
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(true)
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Boris Ershov', true, true)).toBe(true)
      expect(lastEnumFilter(onFiltersChange)).toBeUndefined()

      await act(async () => { fireEvent.click(getApplyButton()!) })

      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))
      expect(lastEnumFilter(onFiltersChange)).toMatchObject({
        name: DATA_INDEX,
        type: FilterType.Enum,
        condition: FilterOperation.cont_or,
        value: ['Anna Efimova', 'Boris Ershov']
      })
    })

    it('should apply a single draft value with the = (eq) condition', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table, onFiltersChange } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      await act(async () => { fireEvent.click(getApplyButton()!) })

      expect(lastEnumFilter(onFiltersChange)).toMatchObject({ condition: FilterOperation.eq, value: 'Anna Efimova' })
    })

    it('should discard the draft when the dropdown is closed without Apply', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table, onFiltersChange } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(true)

      // The column title toggles the dropdown
      fireEvent.click(screen.getByTestId(dropdownTestId(`${DATA_INDEX}-title`)))
      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))

      expect(lastEnumFilter(onFiltersChange)).toBeUndefined()

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(false)
    })

    it('should start the draft from the applied filter on reopen', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)
      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      await act(async () => { fireEvent.click(getApplyButton()!) })
      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(true)
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Boris Ershov', true, true)).toBe(false)
    })

    it('should remove the filter and clear the draft on Reset', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table, onFiltersChange } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)
      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      await act(async () => { fireEvent.click(getApplyButton()!) })
      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))
      expect(lastEnumFilter(onFiltersChange)).toBeDefined()

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)
      await act(async () => { fireEvent.click(getResetButton()) })

      await waitFor(() => expect(table.header.isDropdownClosed(DATA_INDEX)).toBe(true))
      expect(lastEnumFilter(onFiltersChange)).toBeUndefined()

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(false)
    })
  })

  describe('show selected', () => {
    it('should be disabled without selected values', async () => {
      const getter = getMockEnumOptions(flatNames, { delay: 0 })
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      expect(getShowSelectedLink()).toHaveTextContent('Show selected (0)')
      expect(getShowSelectedLink()).toHaveAttribute('aria-disabled', 'true')

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)
      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Boris Ershov', true, true)!)
      await act(async () => { await Promise.resolve() })

      expect(getShowSelectedLink()).toHaveTextContent('Show selected (2)')
      expect(getShowSelectedLink()).toHaveAttribute('aria-disabled', 'false')
    })

    it('should show only the selected values and restore the list with a reset search string on Show all', async () => {
      const getter = jest.fn(getMockEnumOptions(flatNames, { delay: 0 }))
      const { table } = await renderTable(getter)

      await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', true, true)!)

      // Search for something that no longer contains the selected value
      await search('Bo')
      fireEvent.keyDown(getSearchInput(), { key: 'Enter', code: 'Enter' })
      await waitForOptions(table, 'Boris Ershov')
      expect(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', false, true)).not.toBeInTheDocument()

      fireEvent.click(getShowSelectedLink())

      expect(table.columnFilters.getOption(DATA_INDEX, 'Anna Efimova', false, true)).toBeInTheDocument()
      expect(table.columnFilters.getOption(DATA_INDEX, 'Boris Ershov', false, true)).not.toBeInTheDocument()
      expect(table.columnFilters.isOptionSelected(DATA_INDEX, 'Anna Efimova', true, true)).toBe(true)
      expect(getShowSelectedLink()).toHaveTextContent('Show all')

      fireEvent.click(getShowSelectedLink())

      await waitFor(() => expect(getter).toHaveBeenLastCalledWith('', 1))
      await waitForOptions(table, ...names)
      expect(getSearchInput().value).toBe('')
      expect(getShowSelectedLink()).toHaveTextContent('Show selected (1)')
    })

    it('should keep the group title of selected values from a grouped response', async () => {
      const getter = getMockEnumOptions(groupedNames, { delay: 0 })
      const { table } = await renderTable(getter)

      const popup = await table.header.openColumnDropdown(DATA_INDEX)
      await waitForOptions(table, ...names)

      fireEvent.click(table.columnFilters.getOption(DATA_INDEX, 'Darja Tolmacheva', true, true)!)
      fireEvent.click(getShowSelectedLink())
      await act(async () => { await Promise.resolve() })

      const groupTitles = Array.from(popup.querySelectorAll('[data-dropdown-item-group]'))
        .map(el => el.textContent)
        .filter(text => text?.length === 1)
      expect(groupTitles).toEqual(['D'])
      expect(table.columnFilters.getOption(DATA_INDEX, 'Darja Tolmacheva', false, true)).toBeInTheDocument()
      expect(table.columnFilters.getOption(DATA_INDEX, 'Denis Nikiforov', false, true)).not.toBeInTheDocument()
    })
  })
})
