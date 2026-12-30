import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { StyledTag, TableTreeInfo } from '@sb/components/Warnings'
import { Link } from '@src/link'
import { SectionMessage } from '@src/section-message'
import MetaData from '@src/table/__meta__/meta.json'
import { Text } from '@src/typography'
import { Meta, StoryObj } from '@storybook/react'
import React, { useEffect, useState } from 'react'

import { flattenDataSource } from '../helpers/common'
import {
  FilterOperation,
  FilterType,
  ITableProps,
  Table,
  TableColumn,
  TableRecord
} from '../index'
import { FilterApi, TextFilter } from '../modules/Filters'
import { modifyColumns } from '../test-utils/helpers'

import {
  basicArgTypes,
  BasicTableStory,
  basicTreeDataSource,
  basicTwoColumns,
  genArgType,
  getBasicThirdColumn,
  paginatedTreeData,
  patchKeys,
  Story,
  Wrapper
} from './_commonConstants'

const columns = [
  {
    ...basicTwoColumns[0],
    show: true,
    hideColumnAvailable: true,
    isSortable: true
  },
  {
    ...basicTwoColumns[1],
    show: true,
    hideColumnAvailable: true
  },
  {
    ...getBasicThirdColumn('age'),
    width: 200,
    show: true,
    hideColumnAvailable: false
  }
]

type TreeCascadeControls = {
  checkStrictly: boolean
}

type TreeCascadeStory = StoryObj<ITableProps & TreeCascadeControls>

const TableCascadeSelectionInfo = () => (
  <SectionMessage closable={false} mode="info">
    <Text>
      Cascade row selection can be enabled via <StyledTag>rowSelection.checkStrictly: false</StyledTag>
      <br />
      Checking a parent selects its whole subtree, unchecking deselects it; if all children are checked, the parent gets selected automatically.
    </Text>
  </SectionMessage>
)

const TableTotalInfo = () => (
  <SectionMessage closable={false} mode="info">
    <Text>
      The tree pagination summary is driven by
      {' '}<StyledTag>pagination.total</StyledTag> (all rows) and
      {' '}<StyledTag>pagination.totalRoot</StyledTag> (top-level rows).
      <br />
      With both set, the summary shows top-level rows and all rows.
      Without <StyledTag>totalRoot</StyledTag> only all rows are displayed.
    </Text>
  </SectionMessage>
)

const meta: Meta<ITableProps> = {
  title: 'Hexa UI Components/Table/Tree',
  component: Table,
  args: {
    dataSource: patchKeys(basicTreeDataSource),
    columns,
    pagination: {
      showSizeChanger: true
    }
  },
  argTypes: {
    columns: basicArgTypes.columns,
    dataSource: genArgType(basicArgTypes.dataSource.description, 'object')
  },
  parameters: {
    badges: [badges.stable, badges.needsDesignReview],
    docs: {
      page: withMeta(MetaData)
    },
    controls: {
      exclude: ['columns']
    }
  },
  tags: ['!autodocs']
}
export default meta

export const Tree: Story = {
  render: (args) => {
    return (
      <>
        <TableTreeInfo />
        <BasicTableStory {...args} />
      </>
    )
  }
}

export const TreeWithBuiltInRowSelection: Story = {
  render: (args) => {
    return (
      <>
        <TableTotalInfo />
        <BasicTableStory {...args} />
      </>
    )
  },
  args: {
    rowSelection: {
      builtInRowSelection: true,
      processSelection: console.debug
    },
    pagination: {
      showSizeChanger: true
    },
    columns: modifyColumns(columns, 'name', {
      render: (value, row) => <div style={{ width: '100%' }}>{value}</div>,
      expandableText: true
    })
  }
}

export const TreeWithoutRowSelectionColumn: Story = {
  render: (args) => (
    <>
      <TableTreeInfo />
      <BasicTableStory {...args} />
    </>
  ),
  args: {
    rowSelection: undefined
  }
}

const treeWithLinks = {
  name: <Link href="#">James Doe</Link>,
  description: 'Noble man',
  age: 65,
  children: [
    {
      name: <Link href="#">Mary Sue</Link>,
      description: 'Dubious character',
      age: 41,
      children: [{
        name: <Link href="#">Dirk Gently</Link>,
        description: 'Best detective',
        age: 15
      }]
    },
    {
      name: <Link href="#">John Snow</Link>,
      description: 'Knows nothing',
      age: 45
    }
  ]
}

export const TreeWithLinks: Story = {
  render: BasicTableStory.bind({}),
  args: {
    dataSource: patchKeys([...basicTreeDataSource.map((el) => el.name === 'James Doe' ? treeWithLinks : el)])
  }
}

export const TreeCustomColumn: Story = {
  render: BasicTableStory.bind({}),
  args: {
    expandable: { expandColumnName: 'description' },
    columns: [
      columns[0],
      {
        ...columns[1],
        show: false
      },
      columns[2]
    ]
  },
  argTypes: { expandable: basicArgTypes.expandable }
}

type RowKeys = Readonly<React.Key[]>

const getRowKeysFromStorage = (): RowKeys | null => {
  const rowKeys = localStorage.getItem('expandedRowKeys')
  return rowKeys && JSON.parse(rowKeys)
}

const setRowKeysInStorage = (rowKeys: RowKeys) => {
  localStorage.setItem('expandedRowKeys', JSON.stringify(rowKeys))
}

export const ExpandedRowsMemorization: Story = {
  render: (props: ITableProps) => {
    const { expandable, ...rest } = props
    const [expandedRowKeys, setExpandedRowKeys] = useState<RowKeys | undefined>(
      expandable?.expandedRowKeys
    )

    useEffect(() => {
      const preexpanded = getRowKeysFromStorage()
      setExpandedRowKeys(preexpanded || [])
    }, [])

    const onExpandedRowsChange = (newExpandedRowKeys: RowKeys) => {
      console.log(`expandedRowKeys changed: ${newExpandedRowKeys}`)

      setExpandedRowKeys(newExpandedRowKeys)
      setRowKeysInStorage(newExpandedRowKeys)
    }

    return (
      <Wrapper>
        <Table
          {...rest}
          expandable={{
            ...expandable,
            expandedRowKeys,
            onExpandedRowsChange
          }}
        />
      </Wrapper>
    )
  }
}

const treePaginationColumns: TableColumn<TableRecord>[] = [
  {
    ...basicTwoColumns[0],
    show: true,
    hideColumnAvailable: true,
    isSortable: true,
    filterType: {
      type: FilterType.Text,
      operations: [{ operation: FilterOperation.cont }]
    }
  },
  ...columns.slice(1)
]

const nameFilter: TextFilter = {
  name: 'name',
  type: FilterType.Text,
  condition: FilterOperation.cont,
  value: 'Alpha'
}

export const TreeCascadeSelection: TreeCascadeStory = {
  render: (args) => {
    const { checkStrictly, ...rest } = args
    return (
      <div style={{ width: '100%' }}>
        <TableCascadeSelectionInfo />
        <BasicTableStory
          {...rest}
          rowSelection={{
            ...args.rowSelection,
            checkStrictly: checkStrictly
          }}
        />
      </div>
    )
  },
  name: 'Tree Cascade Selection',
  tags: ['skip-visual'],
  args: {
    dataSource: paginatedTreeData,
    pagination: { pageSize: 2 },
    checkStrictly: false,
    rowSelection: {
      builtInRowSelection: true
    }
  },
  argTypes: {
    checkStrictly: genArgType('Cascade tree row selection', 'boolean', 'false')
  }
}

export const TreePaginationWithSidebarFilters: Story = {
  render: (args) => (
    <>
      <TableTotalInfo />
      <BasicTableStory {...args} />
    </>
  ),
  tags: ['skip-visual'],
  args: {
    dataSource: paginatedTreeData,
    columns: treePaginationColumns,
    useFiltersSidebar: true,
    toolbar: {
      showFilterSidebar: true
    },
    pagination: {
      pageSize: 2,
      restoreCurrentWhenDataChange: true,
      showSizeChanger: true
    },
    defaultFilters: [nameFilter]
  }
}

export const TreeServerPaginationWithSidebarFilters: Story = {
  render: (args) => (
    <>
      <TableTotalInfo />
      <BasicTableStory {...args} />
    </>
  ),
  tags: ['skip-visual'],
  args: {
    dataSource: undefined,
    dataSourceFunction: async ({ page, pageSize, params }) => {
      let roots: TableRecord[] = paginatedTreeData
      if (params?.filters?.length) {
        roots = new FilterApi<TableRecord>({ defaultFilters: params.filters, columns: treePaginationColumns }).filterRows(roots)
      }
      const rows = roots.slice(page * pageSize, page * pageSize + pageSize)
      return {
        rows,
        totalCount: flattenDataSource(roots).length,
        totalRoot: roots.length
      }
    },
    isServerFiltering: true,
    useFiltersSidebar: true,
    toolbar: {
      showFilterSidebar: true
    },
    pagination: {
      pageSize: 2,
      current: 3,
      restoreCurrentWhenDataChange: true
    },
    defaultFilters: [nameFilter]
  }
}
