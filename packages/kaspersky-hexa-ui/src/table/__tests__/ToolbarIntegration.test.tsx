import {
  act,
  configure,
  fireEvent,
  screen,
  waitFor
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'

import { generatedData, MockRow, tableColumns } from '../__mocks__'
import { TableTestingClass } from '../test-utils/TableTestingClass'
import { TableRowSelection, TableToolbarProps } from '../types'

configure({ testIdAttribute: 'data-testid' })

const defaultProps = {
  columns: tableColumns,
  dataSource: generatedData
}

describe('Table ToolbarIntegration module', () => {
  const getToolbarWithAllElements = (): TableToolbarProps<MockRow> => ({
    left: [
      {
        type: 'button',
        key: '1',
        label: 'Tool 1',
        disabled: true,
        testId: 'item-1'
      },
      {
        type: 'divider',
        key: 'divider'
      },
      {
        type: 'button',
        key: '2',
        label: 'Tool 2',
        testId: 'item-2'
      }
    ],
    showSearch: true,
    showFilterSidebar: true,
    onRefresh: jest.fn(),
    showColumns: true,
    importExportButton: {
      dropdown: true,
      onClick: jest.fn(),
      onImport: jest.fn(),
      onExport: jest.fn()
    }
  })
  const toolbarWithAllElements = getToolbarWithAllElements()

  it('should not render toolbar', async () => {
    const table = await TableTestingClass.render(defaultProps)

    expect(table.toolbar.getRoot()).not.toBeInTheDocument()
  })

  it('should render toolbar with all elements', async () => {
    const table = await TableTestingClass.render<MockRow>({ ...defaultProps, toolbar: toolbarWithAllElements })

    expect(table.toolbar.getRoot()).toBeInTheDocument()
    expect(table.toolbar.getCustomItem(1)).toBeInTheDocument()
    expect(table.toolbar.getCustomItem(2)).toBeInTheDocument()
    expect(table.toolbar.getFilterSidebarButton()).toBeInTheDocument()
    expect(table.toolbar.getRefreshButton()).toBeInTheDocument()
    expect(table.toolbar.getSettingsButton()).toBeInTheDocument()
    expect(table.toolbar.getImportExportButton()).toBeInTheDocument()
  })

  it('should render toolbar without refresh button', async () => {
    const table = await TableTestingClass.render<MockRow>({
      ...defaultProps,
      toolbar: {
        ...toolbarWithAllElements,
        onRefresh: undefined
      }
    })

    expect(table.toolbar.getRefreshButton()).not.toBeInTheDocument()
  })

  it('should call refresh callback when refresh button is clicked', async () => {
    const refreshCallback = jest.fn()

    const table = await TableTestingClass.render<MockRow>({
      ...defaultProps,
      toolbar: {
        ...toolbarWithAllElements,
        onRefresh: refreshCallback
      }
    })

    await act(async () => { await userEvent.click(table.toolbar.getRefreshButton() as Element) })

    expect(refreshCallback).toHaveBeenCalledTimes(1)
  })

  it('should call import export callbacks when buttons are clicked', async () => {
    const onClick = jest.fn()
    const onImport = jest.fn()
    const onExport = jest.fn()

    const table = await TableTestingClass.render<MockRow>({
      ...defaultProps,
      toolbar: {
        ...toolbarWithAllElements,
        importExportButton: {
          dropdown: true,
          onClick,
          onImport,
          onExport
        }
      }
    })

    await act(async () => { await userEvent.click(table.toolbar.getImportExportButton()!) })

    expect(onClick).toHaveBeenCalledTimes(1)

    await act(async () => { await userEvent.click(screen.getByText('Import')) })
    expect(onImport).toHaveBeenCalledTimes(1)

    await act(async () => { await userEvent.click(table.toolbar.getImportExportButton()!) })

    await act(async () => { await userEvent.click(screen.getByText('Export')) })
    expect(onExport).toHaveBeenCalledTimes(1)
  })

  it('should render the settings button when only the grouping tab is enabled', async () => {
    const table = await TableTestingClass.render({ ...defaultProps, toolbar: { showColumns: false, showGrouping: true } })

    expect(table.toolbar.getSettingsButton()).toBeInTheDocument()
  })

  it('should not render the settings button when both columns and grouping tabs are disabled', async () => {
    const table = await TableTestingClass.render({ ...defaultProps, toolbar: { showColumns: false, showGrouping: false } })

    expect(table.toolbar.getSettingsButton()).not.toBeInTheDocument()
  })

  it('should render async getLeftItems in the toolbar', async () => {
    const getLeftItems: TableToolbarProps<MockRow>['getLeftItems'] = async () => ([
      {
        type: 'button',
        key: 'x',
        label: 'Custom',
        testId: 'item-99'
      }
    ])
    const table = await TableTestingClass.render<MockRow>({ ...defaultProps, toolbar: { getLeftItems } })

    await waitFor(() => expect(table.toolbar.getCustomItem(99)).toBeInTheDocument())
  })

  it('should collapse the search behind a toggle icon when collapsibleSearch is true', async () => {
    await TableTestingClass.render({ ...defaultProps, toolbar: { showSearch: true, collapsibleSearch: true } })

    expect(document.querySelector('.hexa-ui-collapsible-search-hidden')).toBeInTheDocument()
    expect(document.querySelector('.hexa-ui-collapsible-search')).not.toBeInTheDocument()

    const toggleInput = document.querySelector('[data-testid="toolbar-search-icon-input"]') as HTMLElement
    expect(toggleInput).toBeInTheDocument()

    fireEvent.click(toggleInput)
    expect(document.querySelector('.hexa-ui-collapsible-search')).toBeInTheDocument()
  })

  it('should append custom elements returned by the right callback', async () => {
    const right: TableToolbarProps['right'] = existing => [
      ...existing,
      <button key="custom" data-testid="right-custom">Custom right</button>
    ]
    const table = await TableTestingClass.render({ ...defaultProps, toolbar: { showColumns: true, right } })

    expect(table.query('[data-testid="right-custom"]')).toBeInTheDocument()
  })
})

describe('Table ToolbarIntegration row selection data', () => {
  const cascadeTreeData = [
    {
      ...generatedData[0],
      key: 'g1',
      children: [
        {
          ...generatedData[1],
          key: 'p1',
          children: [
            { ...generatedData[2], key: 'c1' },
            { ...generatedData[3], key: 'c2' }
          ]
        }
      ]
    },
    { ...generatedData[4], key: 'leaf' }
  ] as MockRow[]

  const renderCascadeWithToolbar = async (rowSelection?: Partial<TableRowSelection<MockRow>>) => {
    const getLeftItems = jest.fn()
    getLeftItems.mockImplementation(async () => [
      { type: 'button', key: 'export', label: 'Export', testId: 'export-btn' }
    ])
    const processSelection = jest.fn()

    const table = await TableTestingClass.render<MockRow>({
      columns: tableColumns,
      dataSource: cascadeTreeData,
      testId: 'test-table',
      toolbar: { getLeftItems },
      rowSelection: {
        builtInRowSelection: true,
        checkStrictly: false,
        processSelection,
        ...rowSelection
      }
    })
    await table.rows.waitForData()

    table.rows.clickExpandIcon('g1')
    await table.rows.findByKey('p1')
    table.rows.clickExpandIcon('p1')
    await table.rows.findByKey('c1')

    return { getLeftItems, processSelection, table }
  }

  it('should pass the whole checked subtree keys to getLeftItems when a parent is selected', async () => {
    const { getLeftItems, processSelection, table } = await renderCascadeWithToolbar()

    table.selection.toggleRow('p1')

    await waitFor(() => {
      const callbackData = processSelection.mock.lastCall[0]
      expect(new Set(callbackData.selectedRowKeys)).toEqual(new Set(['p1', 'c1', 'c2', 'g1']))

      const leftItemsParams = getLeftItems.mock.lastCall[0]
      expect(new Set(leftItemsParams.selectedRowKeys)).toEqual(new Set(['p1', 'c1', 'c2', 'g1']))
    })
  })

  it('should exclude disabled children from keys passed to getLeftItems', async () => {
    const { getLeftItems, table } = await renderCascadeWithToolbar({
      getCheckboxProps: row => ({ disabled: row.key === 'c2' })
    })

    table.selection.toggleRow('p1')

    await waitFor(() => {
      const leftItemsParams = getLeftItems.mock.lastCall[0]
      expect(new Set(leftItemsParams.selectedRowKeys)).toEqual(new Set(['p1', 'c1', 'g1']))
    })
  })
})
