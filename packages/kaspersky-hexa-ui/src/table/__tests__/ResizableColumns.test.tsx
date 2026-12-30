import React from 'react'

import { generatedData, tableColumns } from '../__mocks__'
import { getPersistentStorageValue, updatePersistentStorage } from '../helpers/persistentStorage/persistentStorage'
import { TableTestingClass, TestTable } from '../test-utils/TableTestingClass'

const STORAGE_KEY = 'resizable-columns-storage-test'

describe('ResizableColumns', () => {
  beforeEach(() => {
    localStorage.clear()

    window.ResizeObserver = jest.fn((callback) => ({
      // Two things a real ResizeObserver does that this mock has to do as well: name the element it
      // measured, and deliver after the call rather than inside it. Anything that measures an element
      // and observes it in the same breath — the row virtualizer does — otherwise recurses forever.
      observe: jest.fn((target) => {
        queueMicrotask(() => callback([
          {
            target,
            contentRect: {
              width: 1000,
              height: 500
            }
          }
        ]))
      }),
      unobserve: jest.fn(),
      disconnect: jest.fn()
    })) as any
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('should keep saved column width after table data is restored', async () => {
    updatePersistentStorage({
      storageKey: STORAGE_KEY,
      featureKey: 'columns',
      updatedValue: {
        fullname: {
          width: 300,
          show: true,
          sortIndex: 1,
          isUserDefinedWidth: true
        }
      }
    })

    const table = await TableTestingClass.render({
      columns: tableColumns,
      dataSource: generatedData,
      storageKey: STORAGE_KEY,
      resizingMode: 'last'
    })

    expect(getPersistentStorageValue({ storageKey: STORAGE_KEY, featureKey: 'columns' })?.fullname?.width).toBe(300)
    expect(table.columns.getWidthFromColgroup()).toBe(300)

    table.columns.resize(0, 80)

    expect(getPersistentStorageValue({ storageKey: STORAGE_KEY, featureKey: 'columns' })?.fullname?.width).toBe(380)
    expect(table.columns.getWidthFromColgroup()).toBe(380)

    table.rerender(
      <TestTable
        columns={tableColumns}
        storageKey={STORAGE_KEY}
        resizingMode="last"
        dataSource={[]}
      />
    )

    table.rerender(
      <TestTable
        columns={tableColumns}
        dataSource={generatedData}
        storageKey={STORAGE_KEY}
        resizingMode="last"
      />
    )

    expect(getPersistentStorageValue({ storageKey: STORAGE_KEY, featureKey: 'columns' })?.fullname?.width).toBe(380)
    expect(table.columns.getWidthFromColgroup()).toBe(380)
  })

  it('should restore original column widths after Reset settings', async () => {
    const table = await TableTestingClass.render({
      columns: tableColumns,
      dataSource: generatedData,
      storageKey: STORAGE_KEY,
      resizingMode: 'last',
      toolbar: { showColumns: true, showGrouping: false }
    })

    const originalWidth = table.columns.getWidthFromColgroup(0)
    table.columns.resize(0, 150)
    expect(table.columns.getWidthFromColgroup(0)).toBe(originalWidth + 150)

    await table.columnSettings.open()
    table.columnSettings.reset()
    table.columnSettings.apply()

    expect(table.columns.getWidthFromColgroup(0)).toBe(originalWidth)
    expect(getPersistentStorageValue({ storageKey: STORAGE_KEY, featureKey: 'columns' })?.fullname?.isUserDefinedWidth).toBeFalsy()

    table.unmount()

    const restored = await TableTestingClass.render({
      columns: tableColumns,
      dataSource: generatedData,
      storageKey: STORAGE_KEY,
      resizingMode: 'last',
      toolbar: { showColumns: true, showGrouping: false }
    })

    expect(restored.columns.getWidthFromColgroup(0)).toBe(originalWidth)
  })
})
