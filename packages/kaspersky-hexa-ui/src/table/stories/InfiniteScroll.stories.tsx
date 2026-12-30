import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { Button } from '@src/button'
import { Field } from '@src/field'
import { Textbox } from '@src/input'
import { Link } from '@src/link'
import { SectionMessage } from '@src/section-message'
import { Select } from '@src/select'
import { Sidebar } from '@src/sidebar'
import {
  Table
} from '@src/table'
import { Text } from '@src/typography'
import { Meta } from '@storybook/react'
import React, { Key, useMemo, useState } from 'react'
import styled from 'styled-components'

import MetaData from '../__meta__/meta.json'
import {
  createMockDataSourceFunction,
  generatedData,
  tableColumns,
  TableMockStory
} from '../__mocks__'
import { ITableProps, TablePaginationProps } from '../types'

import {
  basicArgTypes,
  basicDataSource,
  BasicRowType,
  BasicTableStory,
  basicTwoColumns,
  getBasicThirdColumn,
  Story
} from './_commonConstants'

const meta: Meta<ITableProps> = {
  title: 'Hexa UI Components/Table/InfiniteScroll',
  component: Table,
  args: {
    stickyHeader: 40,
    stickyFooter: true,
    toolbar: {
      sticky: 0,
      left: [
        {
          type: 'button',
          key: '1',
          label: 'Tool 1',
          onClick: () => console.log('Tool 1')
        },
        {
          type: 'divider',
          key: 'divider'
        },
        {
          type: 'button',
          key: '2',
          label: 'Tool 2',
          onClick: () => console.log('Tool 2')
        }
      ]
    },
    columns: basicTwoColumns,
    dataSource: basicDataSource.slice(0, 60)
  },
  parameters: {
    badges: [badges.stable, badges.needsDesignReview],
    docs: {
      page: withMeta(MetaData)
    },
    controls: {
      exclude: ['columns', 'dataSource']
    }
  },
  tags: ['!autodocs']
}
export default meta

const paginationDescription = 'pagination.infiniteScrollPageGetter: (page, pageSize) => Promise ' +
  '- function that returns Promise where you can set new data on resolve() and throw error on reject(); ' +
  'pagination.total: number'

type row = BasicRowType & { index?: number }

const columns = [
  {
    ...basicTwoColumns[0],
    isSortable: true,
    width: 200
  },
  {
    ...basicTwoColumns[1],
    isSortable: true,
    allowMultipleFilters: true,
    filters: [
      {
        name: 'Even',
        filter: (element: row): boolean => {
          const numbers = element.description.match(/\d+/gi)
          if (numbers) return Number(numbers[0]) % 2 === 0
          return false
        }
      },
      {
        name: 'Initial False',
        filter: (): boolean => false
      },
      {
        name: 'Greater than 20',
        filter: (element: row): boolean => {
          const numbers = element.description.match(/\d+/gi)
          if (numbers) return Number(numbers[0]) > 20
          return false
        }
      }
    ],
    width: 200
  },
  {
    ...getBasicThirdColumn(),
    filters: [
      {
        name: 'Even',
        filter: (element: row): boolean => {
          return Number(element.index) % 2 === 0
        }
      },
      {
        name: 'Odd',
        filter: (element: row): boolean => {
          return Number(element.index) % 2 !== 0
        }
      }
    ],
    width: 200
  }
] as ITableProps['columns']

type Row = {
  name: string | React.ReactNode
  description: string
  key: number,
  index: string
}

const generateData = (size: number, fullTable?: boolean) => {
  return Array.from({ length: size }).map((_, index) => ({
    name: `Value ${index + 1}`,
    description: `Description ${index + 1}`,
    index: `Index ${index + 1}`,
    ...(fullTable ? { group: `Group ${index + 1}`, role: `Role ${index + 1}` } : {}),
    key: index + 1
  }))
}

const DEFAULT_PAGE_SIZE = 20
const chunkSizeOptions = [
  {
    label: 20,
    value: 20
  },
  {
    label: 50,
    value: 50
  },
  {
    label: 100,
    value: 100
  },
  {
    label: 500,
    value: 500
  }
]
const DATASET_SIZE = 100
const dataSet = generateData(DATASET_SIZE)

const getData = (page: number, pageSize: number = DEFAULT_PAGE_SIZE, data: any) => {
  return new Promise(resolve =>
    setTimeout(() =>
      resolve(data.slice(pageSize * page, pageSize * (page + 1))), 500))
}

const StyledField = styled(Field)`
  margin-bottom: 8px;
`

export const LazyScrollLoading: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Key[]>([])
    const [chunkSize, setChunkSize] = useState<number>(20)
    const paginationProps = useMemo(
      () => ({
        infiniteScrollPageGetter: (page: number) => getData(page, chunkSize, dataSet)
      }),
      [chunkSize]
    ) as TablePaginationProps
    const firstPageData = useMemo(() => {
      return dataSet.slice(0, chunkSize)
    }, [chunkSize])

    return (
      <div>
        <StyledField
          label="Select chunk size"
          labelPosition="before"
          control={(
            <Select
              options={chunkSizeOptions}
              value={chunkSize}
              onChange={setChunkSize}
            />
          )}
          controlWidth={200}
        />
        <Text>Selected: {selected.length}</Text>
        <Table
          {...args}
          columns={columns}
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected
          }}
          pagination={paginationProps}
          dataSource={firstPageData}
        />
      </div>
    )
  },
  args: { infiniteScrollEndTableText: 'End table text' },
  argTypes: {
    infiniteScrollEndTableText: basicArgTypes.infiniteScrollEndTableText,
    pagination: { description: paginationDescription }
  }
}

export const LazyScrollWithDataSourceFunction: TableMockStory = {
  tags: ['skip-visual'],
  args: {
    columns: tableColumns,
    dataSourceFunction: createMockDataSourceFunction(generatedData, tableColumns, 300),
    pagination: { infiniteScroll: true, pageSize: 10 },
    toolbar: {
      showSearch: true,
      showFilterSidebar: true
    },
    rowSelection: {
      builtInRowSelection: true,
      processSelection: console.debug
    },
    useFiltersSidebar: true,
    isServerFiltering: true,
    infiniteScrollEndTableText: 'End of table',
    infiniteScrollErrorText: 'Load failed',
    infiniteScrollRetryText: 'Retry'
  }
}

export const LazyScrollLoadingWithTotalSummary: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Key[]>([])
    const [chunkSize, setChunkSize] = useState<number>(20)
    const paginationProps = useMemo(
      () => ({
        showOnlyTotalSummary: true,
        total: dataSet.length,
        infiniteScrollPageGetter: (page: number) => getData(page, chunkSize, dataSet)
      }),
      [chunkSize]
    ) as TablePaginationProps
    const firstPageData = useMemo(() => {
      return dataSet.slice(0, chunkSize)
    }, [chunkSize])

    return (
      <div>
        <StyledField
          label="Select chunk size"
          labelPosition="before"
          control={(
            <Select
              options={chunkSizeOptions}
              value={chunkSize}
              onChange={setChunkSize}
            />
          )}
          controlWidth={200}
        />
        <Text>Selected: {selected.length}</Text>
        <Table
          {...args}
          columns={columns}
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected
          }}
          pagination={paginationProps}
          stickyFooter
          dataSource={firstPageData}
        />
      </div>
    )
  },
  args: { infiniteScrollEndTableText: 'End table text' },
  argTypes: {
    infiniteScrollEndTableText: basicArgTypes.infiniteScrollEndTableText,
    pagination: { description: paginationDescription }
  }
}

export const LazyScrollLoadingError: Story = {
  render: (args: ITableProps) => (
    <div>
      <Table
        {...args}
        pagination={{
          infiniteScrollPageGetter: () => (
            // eslint-disable-next-line no-async-promise-executor
            new Promise(async (resolve, reject) => {
              await new Promise(resolve => setTimeout(resolve, 1500))
              reject(new Error())
            })
          )
        } as ITableProps['pagination']}
        dataSource={basicDataSource.slice(0, 20)}
      />
    </div>
  ),
  args: {
    infiniteScrollErrorText: 'Error text',
    infiniteScrollRetryText: 'Retry text'
  },
  argTypes: {
    infiniteScrollErrorText: basicArgTypes.infiniteScrollErrorText,
    infiniteScrollRetryText: basicArgTypes.infiniteScrollRetryText,
    pagination: { description: paginationDescription }
  }
}

export const LazyScrollLoadingWithEdit: Story = {
  render: (args) => {
    const editableDataSet = generateData(DATASET_SIZE)
    const [mockServerSata, setMockServerData] = useState<any>(editableDataSet)
    const [chunkSize, setChunkSize] = useState<number>(20)
    const [selected, setSelected] = useState<Key[]>([])

    const columnsWithEditLink = [
      {
        title: 'First column',
        key: 'name',
        dataIndex: 'name',
        isSortable: true,
        width: 200,
        render: (text: string, row: Row) => <Link onClick={handleEdit(row)}>{text}</Link>
      },
      {
        title: 'Second column',
        key: 'description',
        dataIndex: 'description',
        isSortable: true,
        width: 200
      }
    ] as ITableProps['columns']

    const handleEdit = (selectedRow: any) => (e: any) => {
      e.stopPropagation()
      setEditingRow(selectedRow)
    }

    const paginationProps = useMemo(
      () => ({
        infiniteScrollPageGetter: (page: number) => getData(page, chunkSize, mockServerSata)
      }),
      [chunkSize, mockServerSata]
    ) as TablePaginationProps

    const firstPageData = useMemo(() => {
      return mockServerSata.slice(0, chunkSize)
    }, [chunkSize, mockServerSata])
    const [editingRow, setEditingRow] = useState<any | null>(null)

    const handleEditRow = () => {
      if (!editingRow) return

      setMockServerData((prevRows: any) => {
        return prevRows.map((row: Row) => {
          if ((row.key) === editingRow.key) {
            return {
              ...row,
              ...editingRow
            }
          } else {
            return row
          }
        })
      })

      setEditingRow(null)
    }

    const handleRowChange = (value: string) => {
      setEditingRow((prev: any) => {
        return {
          ...prev,
          description: value
        }
      })
    }

    return (
      <div>
        <StyledField
          label="Select chunk size"
          labelPosition="before"
          control={(
            <Select
              options={chunkSizeOptions}
              value={chunkSize}
              onChange={setChunkSize}
            />
          )}
          controlWidth={200}
        />
        <Text>Selected: {selected.length}</Text>
        <Table
          {...args}
          columns={columnsWithEditLink}
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected
          }}
          pagination={paginationProps}
          dataSource={firstPageData}
        />
        <Sidebar
          size="extraSmall"
          visible={editingRow}
          onClose={() => setEditingRow(null)}
          title="Edit Row"
          footer={
            <Button onClick={handleEditRow}>Apply</Button>
          }
        >
          <Field label="Row description" control={<Textbox value={editingRow?.description} onChange={handleRowChange} />} />
        </Sidebar>
      </div>
    )
  },
  args: { infiniteScrollEndTableText: 'End table text' },
  argTypes: {
    infiniteScrollEndTableText: basicArgTypes.infiniteScrollEndTableText,
    pagination: { description: paginationDescription }
  }
}

const TABLE_BODY_HEIGHT = 500
const ROW_HEIGHT = 40
const PAGE_SIZE = 20
const TOTAL_ROW_COUNT = 1000

const DATA = generateData(TOTAL_ROW_COUNT, true)

const COLUMNS = [
  basicTwoColumns[0],
  {
    ...basicTwoColumns[1],
    width: 300
  },
  {
    title: 'Third column',
    key: 'index',
    dataIndex: 'index',
    width: 300
  },
  {
    title: 'Group',
    key: 'group',
    dataIndex: 'group',
    width: 300
  },
  {
    title: 'Role',
    key: 'role',
    dataIndex: 'role'
  }
]

const infiniteScrollPageGetter = async (page: number) => {
  await new Promise(resolve => setTimeout(resolve, 500))
  return DATA.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
}

export const InfiniteScrollWithPagination: Story = {
  render: (args) => (
    <>
      <SectionMessage mode="info">
        <div>Для правильной работы бесконечного скролла с виртуализацией и пагинацией необходимо:</div>
        <ul>
          <li>Включить флаг &quot;pagination.virtualInfiniteScroll&quot;</li>
          <li>Передать &quot;pagination.infiniteScrollPageGetter&quot; для получения данных постранично</li>
          <li>Передать &quot;pagination.total&quot; - общее количество данных</li>
          <li>Передать &quot;pagination.pageSize&quot; - количество данных на одной странице</li>
          <li>Передать &quot;pagination.rowHeight&quot; - высоту одной строки таблицы в пикселях
            (необходимо для правильного подсчета текущей страницы)
          </li>
          <li>Передать &quot;pagination.tableBodyHeight&quot; - высоту таблицы в пикселях
            (необходимо для правильной работы виртуализации)
          </li>
        </ul>
      </SectionMessage>
      <BasicTableStory {...args} />
    </>
  ),
  args: {
    dataSource: undefined,
    columns: COLUMNS,
    pagination: {
      virtualInfiniteScroll: true,
      jumper: true,
      infiniteScrollPageGetter,
      total: TOTAL_ROW_COUNT,
      pageSize: PAGE_SIZE,
      rowHeight: ROW_HEIGHT,
      tableBodyHeight: TABLE_BODY_HEIGHT
    },
    afterColumn: true,
    resizingMode: 'scroll'
  }
}
