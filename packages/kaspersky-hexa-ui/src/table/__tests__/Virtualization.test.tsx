import { useWindowVirtualizer } from '@tanstack/react-virtual'
import { act, fireEvent, render } from '@testing-library/react'
import React from 'react'

import { ITableProps, TableColumn, TableRecord } from '..'
import { TableTestingClass } from '../test-utils/TableTestingClass'
import { installVirtualLayout, VirtualLayout } from '../test-utils/virtualLayout'

type Row = TableRecord & Record<string, string>

const ROW_HEIGHT = 40
const VIEWPORT = { width: 1000, height: 400 }
const COLUMN_WIDTH = 200
const ROWS = 100
const COLUMNS = 12

const makeRows = (count = ROWS): Row[] => Array.from({ length: count }, (_, index) => ({
  key: `r${index}`,
  [`name-${index}`]: `name ${index}`,
  [`note-${index}`]: `note ${index}`
}))

const makeColumns = (count = COLUMNS): TableColumn<Row>[] =>
  Array.from({ length: count }, (_, index) => ({
    key: `c${index}`,
    dataIndex: `${index % 2 ? 'note' : 'name'}-${index}`,
    title: `col ${index}`,
    width: COLUMN_WIDTH
  }))

let layout: VirtualLayout

beforeEach(() => {
  layout = installVirtualLayout({ viewport: VIEWPORT, rowHeight: ROW_HEIGHT })
})

afterEach(() => {
  layout.restore()
})

/**
 * `resizingMode: 'scroll'` is not incidental. The other modes deliberately leave one column without
 * a width so it can stretch, and a column with no width cannot be placed without rendering it —
 * which is exactly what `canVirtualizeColumns` checks for. 'scroll' is also what a table wider than
 * its container ends up in, so it is the mode where column windowing is worth anything.
 */
/**
 * Row heights are reported from a microtask, not from the ref callback itself — see useRowMeasure:
 * measuring in the middle of the commit makes the browser lay the page out once per row. The sizes
 * are in before the frame is painted, but not before `render()` returns, so anything that depends on
 * a measured height has to let the microtask run first.
 */
const flushMeasurements = async () => {
  await act(async () => { await Promise.resolve() })
}

const renderTable = (props: Partial<ITableProps<Row>> = {}) =>
  TableTestingClass.render<Row>({
    columns: makeColumns(),
    dataSource: makeRows(),
    pagination: false,
    resizingMode: 'scroll',
    virtualization: true,
    ...props
  })

describe('Virtualization — the layout shim itself', () => {
  /**
   * jsdom reports no sizes, and a virtualizer given no sizes either picks nothing or picks
   * everything. Both failures look exactly like a broken module, so this asserts the shim first:
   * if this test is red, there is no point reading the ones below.
   */
  it('gives a virtualizer a bounded, non-empty window', () => {
    let reported: number[] = []

    // The window is what scrolls here, same as in the table: nothing in jsdom reports an
    // overflowing box, so `findScroller` walks all the way up and lands on the window.
    const Probe = () => {
      const virtualizer = useWindowVirtualizer({
        count: ROWS,
        estimateSize: () => ROW_HEIGHT,
        overscan: 0
      })
      reported = virtualizer.getVirtualItems().map(item => item.index)

      return <div />
    }

    render(<Probe />)

    const visible = Math.ceil(VIEWPORT.height / ROW_HEIGHT)
    expect(reported.length).toBeGreaterThan(0)
    expect(reported.length).toBeLessThanOrEqual(visible + 2)
    expect(reported[0]).toBe(0)
  })
})

describe('Virtualization — when it engages', () => {
  it('stays out of the way without the prop', async () => {
    // explicit false, not undefined: the whole-suite virtual run fills undefined in on purpose
    const table = await renderTable({ virtualization: false })

    expect(table.virtual.getSpacers()).toHaveLength(0)
    expect(table.rows.getCount()).toBe(ROWS)
  })

  it('windows the rows when asked', async () => {
    const table = await renderTable()

    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
    expect(table.rows.getCount()).toBeLessThan(ROWS)
  })

  it.each([
    ['an expanded row renderer', { expandable: { expandedRowRender: () => <div /> } }],
    ['the older virtualization', { __EXPERIMENTAL__VIRTUAL: true }],
    ['a custom body component', { components: { body: () => <tbody /> } }],
    ['another implementation owning the table', { components: { table: (p: Record<string, unknown>) => <table {...p} /> } }]
  ])('leaves the table alone with %s', async (_label, props) => {
    const table = await renderTable(props as Partial<ITableProps<Row>>)

    expect(table.virtual.getSpacers()).toHaveLength(0)
  })
})

describe('Virtualization — the row window', () => {
  it('renders only what is near the viewport', async () => {
    const table = await renderTable()

    const visible = Math.ceil(VIEWPORT.height / ROW_HEIGHT)
    expect(table.rows.getCount()).toBeGreaterThanOrEqual(visible)
    // overscan plus the block the window snaps to; well under the full set either way
    expect(table.rows.getCount()).toBeLessThanOrEqual(visible + 24)
  })

  it('numbers the rendered rows by their place in the data, not in the slice', async () => {
    const table = await renderTable()

    expect(table.virtual.getRenderedIndexes()[0]).toBe(0)
    expect(table.virtual.getRenderedIndexes()).toEqual(
      table.virtual.getRenderedIndexes().map((_, index) => index)
    )
  })

  it('keeps spacer rows out of the row count and off the key lookup', async () => {
    const table = await renderTable()

    for (const spacer of table.virtual.getSpacers()) {
      expect(spacer.className).not.toContain('ant-table-row')
      expect(spacer.getAttribute('data-row-key')).toBeNull()
    }
    expect(table.rows.getAll().every(row => !row.className.includes('hexa-ui-virtual-spacer'))).toBe(true)
  })

  it('stands in for the rows it left out, so the table keeps its height', async () => {
    const table = await renderTable()

    const rendered = table.rows.getCount()
    const leftOut = ROWS - rendered
    const spacerHeight = table.virtual.getSpacerHeights().reduce((sum, height) => sum + height, 0)

    expect(spacerHeight).toBe(leftOut * ROW_HEIGHT)
  })

  it('moves the window as the page scrolls', async () => {
    const table = await renderTable()
    const before = table.virtual.getRenderedIndexes()

    layout.scrollTo(2000)
    const after = table.virtual.getRenderedIndexes()

    expect(after[0]).toBeGreaterThan(before[0])
    expect(after[0]).toBeLessThanOrEqual(2000 / ROW_HEIGHT)
    expect(table.rows.getByKey('r50')).not.toBeNull()
    expect(table.rows.getByKey('r0')).toBeNull()
  })

  it('puts no spacer above the first row while the window starts at the top', async () => {
    const table = await renderTable()

    expect(table.virtual.getSpacerHeights()[0]).toBe(0)
  })
})

describe('Virtualization — rows of different heights', () => {
  /**
   * The heights are not declared anywhere: each mounted row reports its own, and what is left over
   * is guessed at from that. So a table of taller rows has to end up taller, with no change other
   * than the rows themselves — which is what this compares.
   */
  const bottomSpacerOf = async (rowHeight: number | ((row: HTMLTableRowElement) => number)) => {
    layout.restore()
    layout = installVirtualLayout({ viewport: VIEWPORT, rowHeight })

    const table = await renderTable()
    await flushMeasurements()
    const heights = table.virtual.getSpacerHeights()

    return heights[heights.length - 1]
  }

  it('takes the leftover height from the rows it measured', async () => {
    const uniform = await bottomSpacerOf(ROW_HEIGHT)
    const mixed = await bottomSpacerOf(
      row => (Number(row.getAttribute('data-index')) % 2 ? ROW_HEIGHT * 3 : ROW_HEIGHT)
    )

    expect(uniform).toBeGreaterThan(0)
    expect(mixed).toBeGreaterThan(uniform)
  })

  it('reserves the right height straight away, even when the guess it starts from is wrong', async () => {
    // `compact` starts from 28px while the rows really measure 40. The guess has to be replaced by
    // what was measured at once: while it is too small the page is too short, and scrolling makes it
    // grow under the reader — which is what leaves blank stripes where rows should already be.
    const table = await renderTable({ rowMode: 'compact' })
    await flushMeasurements()

    const rendered = table.rows.getCount()
    const heights = table.virtual.getSpacerHeights()
    const reserved = heights.reduce((sum, height) => sum + height, 0)

    expect(reserved).toBe((ROWS - rendered) * ROW_HEIGHT)
  })

  it('does not grow the reserved height as the window moves', async () => {
    const table = await renderTable({ rowMode: 'compact' })
    await flushMeasurements()

    const totalAt = () => table.virtual.getSpacerHeights().reduce((sum, height) => sum + height, 0) +
      table.rows.getCount() * ROW_HEIGHT

    const atTop = totalAt()

    layout.scrollTo(1200)
    await flushMeasurements()
    const lower = totalAt()

    layout.scrollTo(2400)
    await flushMeasurements()

    expect(lower).toBe(atTop)
    expect(totalAt()).toBe(atTop)
  })

  it('measures each row on its own, not from one shared number', async () => {
    layout.restore()
    layout = installVirtualLayout({
      viewport: VIEWPORT,
      rowHeight: row => (Number(row.getAttribute('data-index')) === 0 ? ROW_HEIGHT * 4 : ROW_HEIGHT)
    })

    const table = await renderTable()

    // the tall first row pushes the rest down, so fewer rows fit the same viewport than when every
    // row is short — the window shrank because of one row's own height
    const withOneTallRow = table.rows.getCount()

    layout.restore()
    layout = installVirtualLayout({ viewport: VIEWPORT, rowHeight: ROW_HEIGHT })
    const allShort = (await renderTable()).rows.getCount()

    expect(withOneTallRow).toBeLessThanOrEqual(allShort)
  })
})

describe('Virtualization — what the callbacks are told', () => {
  it('passes the index in the data to render, after scrolling', async () => {
    const seen: Array<{ key: React.Key, index: number }> = []

    const table = await renderTable({
      columns: [{
        key: 'c0',
        dataIndex: 'name',
        title: 'col 0',
        width: COLUMN_WIDTH,
        render: (value: unknown, record: Row, index: number) => {
          seen.push({ key: record.key, index })
          return String(value)
        }
      }]
    })

    layout.scrollTo(2000)

    const row50 = seen.filter(entry => entry.key === 'r50')
    expect(row50.length).toBeGreaterThan(0)
    expect(row50[row50.length - 1].index).toBe(50)
    expect(table.rows.getByKey('r50')).not.toBeNull()
  })

  it('passes the index in the data to rowClassName', async () => {
    const seen = new Map<React.Key, number>()

    await renderTable({
      rowClassName: (record: Row, index: number) => {
        seen.set(record.key, index)
        return ''
      }
    })

    layout.scrollTo(2000)

    expect(seen.get('r50')).toBe(50)
  })
})

describe('Virtualization — the column window', () => {
  it('renders only the columns near the viewport, and keeps the table its full width', async () => {
    const table = await renderTable()

    const headers = table.columns.getHeaders().length
    expect(headers).toBeLessThan(COLUMNS)

    const widths = table.virtual.getColumnWidths()
    expect(widths.reduce((sum, width) => sum + width, 0)).toBe(COLUMNS * COLUMN_WIDTH)
  })

  it('stands in for the columns it left out', async () => {
    const table = await renderTable()

    expect(table.virtual.getSpacerCells().length).toBeGreaterThan(0)
  })

  it('leaves the columns alone in a mode that gives one of them no width', async () => {
    // 'last' deliberately strips the width off the last column so it can stretch; with no number to
    // place it by, the horizontal axis has to stand down. See canVirtualizeColumns.
    const table = await renderTable({ resizingMode: 'last' })

    expect(table.virtual.getSpacerCells()).toHaveLength(0)
    // rows are still windowed — only the horizontal axis is held back
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
    expect(table.rows.getCount()).toBeLessThan(ROWS)
  })

  it('counts columns hidden with show: false out of the window, and out of the width sum', async () => {
    const columns = makeColumns()
    // hidden and deliberately without the numeric width the others need to be placed: a column that
    // never renders must neither stand between windowing and its scrollbar nor pad its range
    columns[6] = { ...columns[6], show: false, width: undefined }
    const table = await renderTable({ columns, stickyHeader: 0 })

    // the hidden column never renders, wherever the window is
    expect(table.columns.getHeaders().some(th => th.textContent?.includes('col 6'))).toBe(false)

    // ...so the table keeps its full width minus the hidden column, not its width plus a phantom;
    // counting the body's own colgroup only, the portalled sticky one is the sticky table's business
    const stickyTable = table.query<HTMLTableElement>('.hexa-ui-table-sticky-header .ant-table table')
    const mainTable = table.query<HTMLTableElement>('.table-scrolling-wrapper table')
    const widthsOf = (el: HTMLElement | null) =>
      Array.from(el?.querySelectorAll<HTMLTableColElement>('colgroup col') ?? [])
        .map(col => Number.parseInt(col.style.width ?? '0', 10) || 0)
    const widths = widthsOf(mainTable)
    expect(widths.reduce((sum, width) => sum + width, 0)).toBe((COLUMNS - 1) * COLUMN_WIDTH)

    // windowing is not thrown off: it engages, and the sticky header stays in step with the body
    expect(table.virtual.getSpacerCells().length).toBeGreaterThan(0)
    expect(widthsOf(mainTable)).toEqual(widthsOf(stickyTable))
  })

  it('windows the columns while the sticky header is in play', async () => {
    const table = await renderTable({ stickyHeader: 0 })

    // the horizontal axis is on together with the sticky header now
    expect(table.virtual.getSpacerCells().length).toBeGreaterThan(0)
    // and so is the vertical one
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
  })

  it('keeps the sticky header steps in step with the windowed body', async () => {
    for (const props of [
      { stickyHeader: 0 },
      { stickyHeader: 0, rowSelection: { onChange: jest.fn() }, useDragDrop: true }
    ]) {
      const table = await renderTable(props)

      // the sticky header lives in its own table (portalled under .hexa-ui-table-sticky-header),
      // the body in the scrolling wrapper's table
      const stickyTable = table.query<HTMLTableElement>('.hexa-ui-table-sticky-header .ant-table table')
      const mainTable = table.query<HTMLTableElement>('.table-scrolling-wrapper table')
      expect(stickyTable).not.toBeNull()
      expect(mainTable).not.toBeNull()

      // a windowed `<colgroup>` cannot be reconciled by measuring, so the sticky table lays out fixed
      // like the body and draws its `<colgroup>` from the same windowed set of columns
      expect(stickyTable!.style.tableLayout).toBe('fixed')

      const widthsOf = (el: HTMLElement | null) =>
        Array.from(el?.querySelectorAll<HTMLTableColElement>('colgroup col') ?? [])
          .map(col => Number.parseInt(col.style.width ?? '0', 10) || 0)

      expect(widthsOf(mainTable)).toEqual(widthsOf(stickyTable))
    }
  })
})

describe('Virtualization — living with other modules', () => {
  it('keeps a body wrapper another module installed', async () => {
    const marker = jest.fn()

    const UpstreamBody = (props: Record<string, unknown>) => {
      marker()
      return <tbody {...props} data-upstream="yes" />
    }

    const table = await renderTable({ components: { body: { wrapper: UpstreamBody } } })

    expect(marker).toHaveBeenCalled()
    expect(table.query('tbody[data-upstream="yes"]')).not.toBeNull()
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
  })

  it('windows the rows of a dragging table too', async () => {
    const table = await renderTable({ useDragDrop: true })

    expect(table.rows.getCount()).toBeLessThan(ROWS)
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
  })

  it('keeps the drag handle column in the window however far the window scrolls', async () => {
    const table = await renderTable({ useDragDrop: true })

    // the handle column is reader-only, so windowing is not allowed to stand in for it; the window
    // moving right must leave it mounted where it is
    expect(table.queryAll('td.hexa-ui-dnd-column').length).toBeGreaterThan(0)

    layout.scrollRight(2000)

    expect(table.queryAll('td.hexa-ui-dnd-column').length).toBeGreaterThan(0)
  })
})

describe('Virtualization — rows are windowed while selection is not the table\'s', () => {
  /**
   * antd works selection out from the rows it was handed. Handed a window it used to answer about
   * the window: ticking a row dropped the ones that had scrolled away, "select all" covered a
   * screenful, a shift-click across the edge reached nothing. Now the module keeps selection itself
   * (see useWindowedSelection): keys stay in place, the header covers the whole list, and the
   * consumer's `onChange` is handed the merged keys — so a plain `rowSelection` window rows just
   * like any other. The selection column itself is antd's own and is never sliced here.
   */
  it('windows the rows even while a plain rowSelection is in play', async () => {
    const table = await renderTable({ rowSelection: { onChange: jest.fn() } })

    expect(table.rows.getCount()).toBeLessThan(ROWS)
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
  })

  it('windows them equally for the built-in selection', async () => {
    const table = await renderTable({ rowSelection: { builtInRowSelection: true } })

    expect(table.rows.getCount()).toBeLessThan(ROWS)
    expect(table.virtual.getSpacers().length).toBeGreaterThan(0)
  })

  it('windows them when there is no selection to keep', async () => {
    const table = await renderTable()

    expect(table.rows.getCount()).toBeLessThan(ROWS)
  })

  /** The header is the module's own by then: antd's default would only have the window to offer. */
  it('selects the whole list, not just the window, from the header', async () => {
    const onChange = jest.fn()
    const table = await renderTable({ rowSelection: { onChange } })

    const headerCheckbox = table.query<HTMLInputElement>('.ant-table-thead .ant-checkbox-input')
    expect(headerCheckbox).not.toBeNull()
    expect(table.rows.getCount()).toBeLessThan(ROWS)

    fireEvent.click(headerCheckbox!)

    const selectedKeys = new Set(onChange.mock.calls.flatMap(call => call[0] as React.Key[]))
    expect(selectedKeys.size).toBe(ROWS)
    // the whole list is selected, so the header is a checked box, not an indeterminate one
    expect(table.query('.ant-table-thead .ant-checkbox-indeterminate')).toBeNull()
  })

  it('clears the whole list from the same header', async () => {
    const onChange = jest.fn()
    const allKeys = makeRows().map(row => row.key)
    // start fully selected, as a prior "select all" left it
    const table = await renderTable({ rowSelection: { selectedRowKeys: allKeys, onChange } })

    fireEvent.click(table.query<HTMLInputElement>('.ant-table-thead .ant-checkbox-input')!)

    expect((onChange.mock.calls[onChange.mock.calls.length - 1]?.[0] as React.Key[])).toEqual([])
  })

  it('keeps keys of rows that are not in the window when another row is ticked', async () => {
    const onChange = jest.fn()
    // 'r90' is deliberately outside the rendered window (only the first few rows are mounted)
    const table = await renderTable({ rowSelection: { selectedRowKeys: ['r90'], onChange } })

    // a stored key whose row is not rendered keeps the header halfway there
    expect(table.query('.ant-table-thead .ant-checkbox-indeterminate')).not.toBeNull()

    // the row checkbox carries a data-testid, not the kl-id the global config looks for
    fireEvent.click(table.query<HTMLInputElement>('[data-testid="table-row__select-r0"]')!)

    const selectedKeys = new Set(onChange.mock.calls.flatMap(call => call[0] as React.Key[]))
    expect(selectedKeys).toEqual(new Set(['r90', 'r0']))
  })

  it('lets getCheckboxProps keep a row out of "select all"', async () => {
    const onChange = jest.fn()
    const table = await renderTable({
      rowSelection: {
        onChange,
        getCheckboxProps: row => ({ disabled: row.key === 'r5' })
      }
    })

    fireEvent.click(table.query<HTMLInputElement>('.ant-table-thead .ant-checkbox-input')!)

    const selectedKeys = new Set(onChange.mock.calls.flatMap(call => call[0] as React.Key[]))
    expect(selectedKeys.size).toBe(ROWS - 1)
    expect(selectedKeys.has('r5')).toBe(false)
    // every selectable row is selected even though r5 had to stay out
    expect(table.query('.ant-table-thead .ant-checkbox-indeterminate')).toBeNull()
  })
})

describe('Virtualization — a tree whose roots hold thousands of rows', () => {
  type TreeRow = TableRecord & { name: string, children?: TreeRow[] }

  const CHILDREN = 2000

  const makeTree = (): TreeRow[] => [
    {
      key: 'root-0',
      name: 'root 0',
      children: Array.from({ length: CHILDREN }, (_, index) => ({
        key: `child-${index}`,
        name: `child ${index}`
      }))
    },
    { key: 'root-1', name: 'root 1' },
    {
      key: 'root-2',
      name: 'root 2',
      children: [{ key: 'other-0', name: 'other 0' }]
    }
  ]

  const treeColumns: TableColumn<TreeRow>[] = [
    { key: 'name', dataIndex: 'name', title: 'Name', width: COLUMN_WIDTH }
  ]

  const renderTree = (props: Partial<ITableProps<TreeRow>> = {}) =>
    TableTestingClass.render<TreeRow>({
      columns: treeColumns,
      dataSource: makeTree(),
      pagination: false,
      resizingMode: 'scroll',
      virtualization: true,
      ...props
    })

  it('shows only the roots while everything is closed', async () => {
    const table = await renderTree()

    expect(table.rows.getCount()).toBe(3)
    expect(table.rows.getExpandIcon('root-0')).toBeInTheDocument()
    expect(table.rows.getExpandIcon('root-1')).not.toBeInTheDocument()
  })

  it('windows the children of an opened root instead of mounting all of them', async () => {
    const table = await renderTree()

    table.rows.clickExpandIcon('root-0')

    const visible = Math.ceil(VIEWPORT.height / ROW_HEIGHT)
    expect(table.rows.getCount()).toBeGreaterThanOrEqual(visible)
    expect(table.rows.getCount()).toBeLessThan(CHILDREN / 10)
    expect(table.rows.getByKey('child-0')).not.toBeNull()
    expect(table.rows.getByKey(`child-${CHILDREN - 1}`)).toBeNull()
  })

  it('counts the open children in the height it reserves', async () => {
    const table = await renderTree()
    const closed = table.virtual.getSpacerHeights().reduce((sum, height) => sum + height, 0)

    table.rows.clickExpandIcon('root-0')
    const opened = table.virtual.getSpacerHeights().reduce((sum, height) => sum + height, 0)

    expect(opened).toBeGreaterThan(closed + (CHILDREN / 2) * ROW_HEIGHT)
  })

  it('moves the window through the children as the page scrolls', async () => {
    const table = await renderTree()
    table.rows.clickExpandIcon('root-0')

    layout.scrollTo(ROW_HEIGHT * 900)

    expect(table.rows.getByKey('child-0')).toBeNull()
    expect(table.rows.getByKey('child-900')).not.toBeNull()
    // the root it belongs to comes along, so the rows stay nested under it
    expect(table.rows.getByKey('root-0')).not.toBeNull()
  })

  it('keeps the children nested, not promoted to the top level', async () => {
    const table = await renderTree()
    table.rows.clickExpandIcon('root-0')
    layout.scrollTo(ROW_HEIGHT * 900)

    const child = table.rows.getByKey('child-900')
    const indent = child?.querySelector('.ant-table-row-indent')

    expect(indent?.className).toContain('indent-level-1')
  })

  it('closes again', async () => {
    const table = await renderTree()

    table.rows.clickExpandIcon('root-0')
    expect(table.rows.getByKey('child-0')).not.toBeNull()

    table.rows.clickExpandIcon('root-0')
    expect(table.rows.getByKey('child-0')).toBeNull()
    expect(table.rows.getCount()).toBe(3)
  })

  /**
   * The table used to keep its `expandable` config in state and rewrite it from an effect, which
   * left it one render behind: closing a root rendered every one of its children first, with the
   * previous config still in force, and only then took them away. Nothing was visibly wrong
   * afterwards, which is why it went unnoticed — it cost 1.7 seconds of blocked main thread on a
   * root of five thousand. Counting what gets built is the only way to see it from a test.
   */
  it('does not build the rows it is closing', async () => {
    const table = await renderTree()
    table.rows.clickExpandIcon('root-0')

    const body = table.query('.ant-table-tbody')!
    const observer = new MutationObserver(() => undefined)
    observer.observe(body, { childList: true, subtree: true })

    table.rows.clickExpandIcon('root-0')

    const built = observer.takeRecords()
      .flatMap(record => Array.from(record.addedNodes))
      .filter(node => node.nodeName === 'TR')
      .length
    observer.disconnect()

    expect(table.rows.getCount()).toBe(3)
    expect(built).toBeLessThan(10)
  })

  it('tells the caller what it opened', async () => {
    const onExpandedRowsChange = jest.fn()
    const table = await renderTree({ expandable: { onExpandedRowsChange } })

    table.rows.clickExpandIcon('root-0')

    expect(onExpandedRowsChange).toHaveBeenCalledWith(['root-0'])
  })

  it('leaves control alone when the caller already has it', async () => {
    const table = await renderTree({ expandable: { expandedRowKeys: ['root-2'] } })

    expect(table.rows.getByKey('other-0')).not.toBeNull()
    expect(table.rows.getByKey('child-0')).toBeNull()
  })

  it('tells onPatchedColumnsChange about every column, not only the ones in the window', async () => {
    const onPatchedColumnsChange = jest.fn<void, [TableColumn<Row>[]]>()
    const calls = onPatchedColumnsChange.mock.calls

    await renderTable({ onPatchedColumnsChange })
    layout.scrollRight(COLUMNS * COLUMN_WIDTH)

    const reported = calls[calls.length - 1][0]
    expect(reported).toHaveLength(COLUMNS)
  })
})
