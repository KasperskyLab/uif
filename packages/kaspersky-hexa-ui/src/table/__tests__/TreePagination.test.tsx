import { configure, waitFor } from '@testing-library/react'
import React from 'react'

import { FilterOperation, FilterType, TableColumn, TableRecord } from '..'
import { MODES, renderByMode } from '../test-utils/renderByMode'

configure({ testIdAttribute: 'data-testid' })

type TreeRow = TableRecord & {
  key: string,
  name: string,
  children?: TreeRow[]
}

const treeRows: TreeRow[] = [
  { key: 'blue-1', name: 'Blue Alpha', children: [{ key: 'blue-1-1', name: 'Blue A child' }] },
  {
    key: 'blue-2',
    name: 'Blue Beta',
    children: [
      { key: 'blue-2-1', name: 'Blue B child' },
      { key: 'blue-2-2', name: 'Blue B child 2' }
    ]
  },
  { key: 'red-1', name: 'Red Alpha', children: [{ key: 'red-1-1', name: 'Red A child' }] },
  { key: 'red-2', name: 'Red Beta', children: [{ key: 'red-2-1', name: 'Red B child' }] },
  { key: 'green-1', name: 'Green Alpha', children: [{ key: 'green-1-1', name: 'Green A child' }] },
  { key: 'green-2', name: 'Green Beta', children: [{ key: 'green-2-1', name: 'Green B child' }] }
]

const treeColumns: TableColumn<TreeRow>[] = [
  {
    title: 'Name',
    key: 'name',
    dataIndex: 'name',
    show: true,
    width: 300,
    filterType: {
      type: FilterType.Text,
      operations: [{ operation: FilterOperation.cont }]
    }
  }
]

describe('Table tree pagination', () => {
  describe.each(MODES)('$description', ({ mode }) => {
    const renderTree = () => renderByMode(mode, treeRows, {
      columns: treeColumns,
      rowSelection: { builtInRowSelection: true },
      useFiltersSidebar: true,
      toolbar: { showFilterSidebar: true },
      ...(mode === 'server' ? { isServerFiltering: true } : {}),
      pagination: { pageSize: 2, restoreCurrentWhenDataChange: true }
    })

    it('shows root/rows totals and selected totals in the footer', async () => {
      const { table } = await renderTree()
      await table.rows.waitForData()

      const summary = () => table.query('[data-testid="total"]')
      await waitFor(() => expect(summary()).toHaveTextContent('Total: 6 / 13'))

      table.selection.toggleRow('blue-1')

      await waitFor(() => expect(summary()).toHaveTextContent('Selected: 1 / 1'))
    })

    it('sidebar filtering keeps a single root-based page without extras', async () => {
      const { table } = await renderTree()
      await table.rows.waitForData()

      expect(table.pagination.getTotal()).toBe(6)

      await table.filters.openSidebar()
      await table.filters.add()
      table.filters.setValue(0, 'Red')
      await table.filters.apply()

      await waitFor(() => expect(table.pagination.getTotal()).toBe(2))
      expect(table.pagination.getActivePage()).toBe(1)
      expect(table.pagination.getItem(2)).not.toBeInTheDocument()
    })

    it('shows root-based pages and no extra pages after sidebar filtering', async () => {
      const { table } = await renderTree()
      await table.rows.waitForData()

      expect(table.pagination.getTotal()).toBe(6)
      expect(table.pagination.getItem(3)).toBeInTheDocument()
      expect(table.pagination.getItem(4)).not.toBeInTheDocument()

      table.pagination.goToPage(3)
      expect(table.pagination.getActivePage()).toBe(3)

      await table.filters.openSidebar()
      await table.filters.add()
      table.filters.setValue(0, 'Green')
      await table.filters.apply()

      await waitFor(() => expect(table.pagination.getActivePage()).toBe(1))
      await waitFor(() => expect(table.pagination.getTotal()).toBe(2))
      expect(table.pagination.getItem(2)).not.toBeInTheDocument()
    })
  })

  describe('Server: current page exceeds totalRoot', () => {
    it('resets current page when it exceeds root-based pages', async () => {
      const { table, dataSourceFunction } = await renderByMode('server', treeRows.slice(0, 2), {
        columns: treeColumns,
        pagination: { pageSize: 2, current: 3, restoreCurrentWhenDataChange: true }
      })

      await waitFor(() => expect(table.pagination.getActivePage()).toBe(1))
      const calls = dataSourceFunction!.mock.calls
      await waitFor(() => expect(calls[calls.length - 1][0].page).toBe(0))
    })
  })
})
