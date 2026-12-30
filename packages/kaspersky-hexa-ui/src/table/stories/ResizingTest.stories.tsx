import { Text } from '@src/typography'
import { Meta } from '@storybook/react'
import React from 'react'

import { ITableProps, Table } from '..'
import {
  generatedData,
  MockRow,
  tableColumns,
  TableMockProps,
  TableMockStory
} from '../__mocks__'

import { Wrapper } from './_commonConstants'

const dataSource = generatedData.slice(0, 1)

const widths = [200, 150, 225, 175, 250, 100, 150] // total 1250

const colsBigDefined = tableColumns.map((col, index) => ({ ...col, width: widths[index] }))
const colsSmallDefined = colsBigDefined.slice(0, 3)
const colsBigUndefined = colsBigDefined.map((col, index) => ({ ...col, width: index === 0 ? 200 : undefined }))
const colsSmallUndefined = colsBigUndefined.slice(0, 3)

const TableCases = (props: ITableProps<MockRow>): JSX.Element => {
  return (
    <div style={{ width: 1000 }}>
      <Wrapper>
        <Text>3 columns with a specified width</Text>
        <Table {...props} columns={colsSmallDefined} testId="table-1" />
      </Wrapper>
      <Wrapper style={{ marginTop: 20 }}>
        <Text>7 columns with a specified width</Text>
        <Table {...props} columns={colsBigDefined} testId="table-2" />
      </Wrapper>
      <Wrapper style={{ marginTop: 20 }}>
        <Text>3 columns with a width specified only for the first one</Text>
        <Table {...props} columns={colsSmallUndefined} testId="table-3" />
      </Wrapper>
      <Wrapper style={{ marginTop: 20 }}>
        <Text>7 columns with a width specified only for the first one</Text>
        <Table {...props} columns={colsBigUndefined} testId="table-4" />
      </Wrapper>
    </div>
  )
}

const meta: Meta<TableMockProps> = {
  title: 'Screenshot Tests/Table/Resizing states',
  component: Table,
  render: TableCases,
  args: {
    dataSource,
    pagination: false
  },
  tags: ['!autodocs', '!manifest'],
  parameters: {
    controls: { include: [] }
  }
}

export default meta

// Case1: stickyHeader: undefined, rowSelection: undefined, useDragDrop: false, resizingMode: 'last'
// Case2: stickyHeader: undefined, rowSelection: undefined, useDragDrop: false, resizingMode: 'scroll'
// Case3: stickyHeader: undefined, rowSelection: undefined, useDragDrop: true, resizingMode: 'last'
// Case4: stickyHeader: undefined, rowSelection: undefined, useDragDrop: true, resizingMode: 'scroll'
// Case5: stickyHeader: undefined, rowSelection: {}, useDragDrop: false, resizingMode: 'last'
// Case6: stickyHeader: undefined, rowSelection: {}, useDragDrop: false, resizingMode: 'scroll'
// Case7: stickyHeader: undefined, rowSelection: {}, useDragDrop: true, resizingMode: 'last'
// Case8: stickyHeader: undefined, rowSelection: {}, useDragDrop: true, resizingMode: 'scroll'
// Case9: stickyHeader: 0, rowSelection: undefined, useDragDrop: false, resizingMode: 'last'
// Case10: stickyHeader: 0, rowSelection: undefined, useDragDrop: false, resizingMode: 'scroll'
// Case11: stickyHeader: 0, rowSelection: undefined, useDragDrop: true, resizingMode: 'last'
// Case12: stickyHeader: 0, rowSelection: undefined, useDragDrop: true, resizingMode: 'scroll'
// Case13: stickyHeader: 0, rowSelection: {}, useDragDrop: false, resizingMode: 'last'
// Case14: stickyHeader: 0, rowSelection: {}, useDragDrop: false, resizingMode: 'scroll'
// Case15: stickyHeader: 0, rowSelection: {}, useDragDrop: true, resizingMode: 'last'
// Case16: stickyHeader: 0, rowSelection: {}, useDragDrop: true, resizingMode: 'scroll'

export const Case1: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: undefined,
    useDragDrop: false,
    resizingMode: 'last'
  },
  name: 'Without stickyHeader, without rowSelection, without DnD, resizingMode = "last"'
}

export const Case2: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: undefined,
    useDragDrop: false,
    resizingMode: 'scroll'
  },
  name: 'Without stickyHeader, without rowSelection, without DnD, resizingMode = "scroll"'
}

export const Case3: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: undefined,
    useDragDrop: true,
    resizingMode: 'last'
  },
  name: 'Without stickyHeader, without rowSelection, with DnD, resizingMode = "last"'
}

export const Case4: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: undefined,
    useDragDrop: true,
    resizingMode: 'scroll'
  },
  name: 'Without stickyHeader, without rowSelection, with DnD, resizingMode = "scroll"'
}

export const Case5: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: {},
    useDragDrop: false,
    resizingMode: 'last'
  },
  name: 'Without stickyHeader, with rowSelection, without DnD, resizingMode = "last"'
}

export const Case6: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: {},
    useDragDrop: false,
    resizingMode: 'scroll'
  },
  name: 'Without stickyHeader, with rowSelection, without DnD, resizingMode = "scroll"'
}

export const Case7: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: {},
    useDragDrop: true,
    resizingMode: 'last'
  },
  name: 'Without stickyHeader, with rowSelection, with DnD, resizingMode = "last"'
}

export const Case8: TableMockStory = {
  args: {
    stickyHeader: undefined,
    rowSelection: {},
    useDragDrop: true,
    resizingMode: 'scroll'
  },
  name: 'Without stickyHeader, with rowSelection, with DnD, resizingMode = "scroll"'
}

export const Case9: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: undefined,
    useDragDrop: false,
    resizingMode: 'last'
  },
  name: 'With stickyHeader, without rowSelection, without DnD, resizingMode = "last"'
}

export const Case10: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: undefined,
    useDragDrop: false,
    resizingMode: 'scroll'
  },
  name: 'With stickyHeader, without rowSelection, without DnD, resizingMode = "scroll"'
}

export const Case11: TableMockStory = {
  tags: ['skip-visual'],
  args: {
    stickyHeader: 0,
    rowSelection: undefined,
    useDragDrop: true,
    resizingMode: 'last'
  },
  name: 'With stickyHeader, without rowSelection, with DnD, resizingMode = "last"'
}

export const Case12: TableMockStory = {
  tags: ['skip-visual'],
  args: {
    stickyHeader: 0,
    rowSelection: undefined,
    useDragDrop: true,
    resizingMode: 'scroll'
  },
  name: 'With stickyHeader, without rowSelection, with DnD, resizingMode = "scroll"'
}

export const Case13: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: {},
    useDragDrop: false,
    resizingMode: 'last'
  },
  name: 'With stickyHeader, with rowSelection, without DnD, resizingMode = "last"'
}

export const Case14: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: {},
    useDragDrop: false,
    resizingMode: 'scroll'
  },
  name: 'With stickyHeader, with rowSelection, without DnD, resizingMode = "scroll"'
}

export const Case15: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: {},
    useDragDrop: true,
    resizingMode: 'last'
  },
  name: 'With stickyHeader, with rowSelection, with DnD, resizingMode = "last"'
}

export const Case16: TableMockStory = {
  args: {
    stickyHeader: 0,
    rowSelection: {},
    useDragDrop: true,
    resizingMode: 'scroll'
  },
  name: 'With stickyHeader, with rowSelection, with DnD, resizingMode = "scroll"'
}
