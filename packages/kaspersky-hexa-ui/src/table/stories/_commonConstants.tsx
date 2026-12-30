import { SBArgType, SBArgTypeControl } from '@sb/helpers'
import {
  FilterOperation,
  FilterType,
  Table,
  TableColumn,
  TableRecord
} from '@src/table'
import { ITableProps } from '@src/table/types'
import { ToolbarItems } from '@src/toolbar'
import { StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import styled from 'styled-components'

import { MockRow } from '../__mocks__'
import { GetLeftItems } from '../modules/ToolbarIntegration'

// Components
export const Wrapper = styled.div`
  width: 100%;
`

// Stories helpers
export const BasicTableStory = <T extends TableRecord = TableRecord> (args: ITableProps<T>) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[] | undefined>(args.rowSelection?.selectedRowKeys)

  const onChange = (newSelectedRowKeys: React.Key[]) => {
    console.log(`selectedRowKeys changed: ${newSelectedRowKeys}`)
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange,
    ...args.rowSelection
  }

  return (
    <Wrapper>
      <Table
        rowSelection={rowSelection}
        {...args}
      />
    </Wrapper>
  )
}

// Helpers
export const patchKeys = (data: BasicTreeRowType[], prefix: number[] = []): BasicTreeRowType[] => {
  return data.map((item, index) => ({
    ...item,
    ...item.children && { children: patchKeys(item.children, [...prefix, index]) },
    key: [...prefix, index].join(',')
  }))
}

export const genArgType = (description?: string, control?: string, defaultValue?: string): SBArgType => ({
  description,
  control: control as SBArgTypeControl,
  table: defaultValue ? { defaultValue: { summary: defaultValue } } : undefined
})

export const basicArgTypes = {
  columns: genArgType('An array of column objects'),
  contextMenu: {
    description: 'Show context menu for table rows<br />\
    `rows` - rows for which the context menu is invoked.\
    If some of the rows are selected and the right-clicked row is one of them, contains all selected rows.\
    Otherwise, contains the single row that was right-clicked',
    table: {
      type: { summary: '(rows: ToolbarItems[], context: Object) => ToolbarItems[]' }
    }
  },
  dataSource: genArgType('An array of data. Each object should contain all field used as a "dataIndex" in "columns"'),
  rowSelection: genArgType(
    'rowSelection.selectedRowKeys - an array of selected rows<br/>\
      rowSelection.onChange - controlled handler<br/>\
      rowSelection.type (\'checkbox\' | \'radio\')',
    'object',
    '{}'
  ),
  useAccordion: genArgType('Is needed to use accordion in dataSource', 'boolean', 'false'),
  onDragStart: genArgType('Handler for start of dragging'),
  onDragEnd: genArgType('Handler for end of dragging'),
  useDragDrop: genArgType('Is drag-n-drop enabled', 'boolean', 'false'),
  emptyText: genArgType('Custom ReactElement that will be shown instead of default empty text'),
  groupBy: genArgType('dataIndex of column to group'),
  groupTitleRender: genArgType('Render function for title of group'),
  rowClassName: genArgType('Classname for each row. It can be used to style content (hover, for example)'),
  backgroundPattern: {
    ...genArgType('Background pattern that will be visible on rows with _blendedBackground', 'radio', 'diagonal'),
    options: [undefined, 'diagonal']
  },
  onColumnResize: genArgType('Handler on column resize'),
  resizingMode: {
    ...genArgType('Resizing mode', 'select'),
    options: ['max', 'last', 'scroll']
  },
  stickyHeader: genArgType('Intend from top in px. Set undefined if sticky is not needed', 'number', 'undefined'),
  stickySelection: genArgType('Stick selection column, available only with resizingMode: scroll', 'boolean', 'false'),
  loading: genArgType('Is table loading', 'boolean', 'false'),
  loaderProps: genArgType('loaderProps.indicator - custom loader component<br/>loaderProps.delay - delay to show loader'),
  pagination: {
    ...genArgType(
      'Go to Hexa UI Components/Pagination. Allowed props: current, pageSize, total, simple, onChange, onShowSizeChange.' +
      'External fields:<br/>pagination.infiniteScrollPageGetter: (page, pageSize) => Promise' +
      '- function that returns Promise where you can set new data on resolve() and throw error on reject()'
    )
  },
  infiniteScrollEndTableText: genArgType('End text when table is ended during infinite scrolling'),
  infiniteScrollRetryText: genArgType('Retry text when some error occurred during infinite scrolling'),
  infiniteScrollErrorText: genArgType('Error text when some error occurred during infinite scrolling'),
  toolbar: {
    ...genArgType(
      'Go to Hexa UI Components/Toolbar. External fields:<br/>' +
      'toolbar.showSearch - is search enabled<br/>' +
      'toolbar.showColumns - is columns selector shown<br/>' +
      'toolbar.showGrouping - is grouping selector shown<br/>' +
      'toolbar.sticky - sticky toolbar'
    )
  },
  enableSearchHighlighting: genArgType('Should the found text be highlighted', 'boolean', 'false'),
  filterItems: genArgType('An array of filters to show'),
  initialFilters: genArgType('Filters to set by default'),
  initialSorting: genArgType('initialSorting.field - column to sort by default<br/>initialSorting.direction - direction of sorting'),
  saveFilters: genArgType('saveFilters.storageKey - key name of saved filters'),
  expandable: genArgType('expandable.expandColumnName = "col1" - expanding the tree will be at col1'),
  defaultColumnWidth: genArgType('Default width of columns', 'number', 'undefined'),
  columnVerticalAlign: {
    ...genArgType('Column vertical align', 'radio', 'top'),
    options: ['top', 'middle', 'bottom', 'inherit']
  },
  rowMode: {
    ...genArgType('Row mode', 'radio', 'standard'),
    options: ['standard', 'compact']
  },
  disabled: genArgType('If rowSelection is disabled', 'boolean', 'false'),
  overflowTransition: genArgType('Enable resizingMode transtion from \'scroll\' to \'last\' on containerWidth > tableWidth', 'boolean', 'false'),
  fitLastColumn: genArgType('Fit last column if container > table width (resizingMode: \'scroll\' only)', 'boolean', 'true')
}

// Data
export const basicTwoColumns = [
  {
    title: 'First column',
    key: 'name',
    dataIndex: 'name',
    width: 300,
    hasEmptyCellDash: true
  },
  {
    title: 'Second column',
    key: 'description',
    dataIndex: 'description'
  }
]

export const getBasicThirdColumn = (key: string = 'index') => ({
  title: 'Third column',
  key,
  dataIndex: key
})

export const generateDataSource = (length: number) => (
  Array.from({ length }, (_, index): BasicRowType & { key: number | string, details?: { city: string, email: string } } => ({
    name: `Value ${index + 1}`,
    description: `Description ${index + 1}`,
    key: index + 1,
    details: {
      city: `city-${index + 1}`,
      email: `email-${length - index}`
    }
  }))
)

export const mockGetLeftItems: GetLeftItems<ToolbarItems, MockRow> = async (args) => {
  const {
    sidebarFilters,
    sorting,
    selectedRowKeys,
    deselectedRowKeys,
    isSelectedAll
  } = args
  console.log('getLeftItems', args)
  const left: ToolbarItems[] = [
    {
      type: 'button',
      key: 'sidebarFilters',
      label: 'Enabled if has sidebar filters',
      onClick: () => console.log('sidebarFilters'),
      testId: '123',
      disabled: !sidebarFilters?.length
    },
    {
      type: 'button',
      key: 'sorting',
      label: 'Enabled if has sorting',
      onClick: () => console.log('sorting'),
      disabled: !sorting?.field
    },
    {
      type: 'button',
      key: 'rowSelection',
      label: 'Enabled if has rowSelection',
      onClick: () => console.log('rowSelection'),
      disabled: !(isSelectedAll || selectedRowKeys?.length || deselectedRowKeys?.length)
    }
  ]
  return left
}

export const basicDataSource = generateDataSource(180)

export const basicTreeDataSource: BasicTreeRowType[] = [
  {
    name: 'John Doe',
    description: 'Nice guy',
    age: 34,
    key: 1
  },
  {
    name: 'Jane Doe',
    description: 'Cool girl',
    age: 33,
    key: 2
  },
  {
    name: 'James Doe',
    description: 'Noble man',
    age: 65,
    key: 3,
    children: [
      {
        name: 'Mary Sue',
        description: 'Dubious character',
        age: 41,
        key: 31,
        children: [{
          name: 'Dirk Gently',
          description: 'Best detective',
          age: 15,
          key: 311
        }]
      },
      {
        name: 'John Snow',
        description: 'Knows nothing',
        age: 45,
        key: 32
      }
    ]
  },
  {
    name: 'Judy Doe',
    description: 'Great person',
    age: 38,
    key: 4
  }
]

const paginatedTreeRawData: BasicTreeRowType[] = [
  {
    key: '1',
    name: '1. Department Alpha (Parent)',
    description: 'Main department Alpha',
    age: 50,
    children: [
      {
        key: '1.1',
        name: '1.1 Team Alpha-1 (Child)',
        description: 'Frontend team',
        age: 30,
        children: [
          {
            key: '1.1.1',
            name: '1.1.1 Dev Alice (Grandchild)',
            description: 'React dev',
            age: 24,
            _selectionDisabled: true
          },
          {
            key: '1.1.2',
            name: '1.1.2 Dev Bob (Grandchild)',
            description: 'CSS guru',
            age: 26,
            _selectionDisabled: true
          }
        ],
        _selectionDisabled: true
      },
      {
        key: '1.2',
        name: '1.2 Team Alpha-2 (Child)',
        description: 'Backend team',
        age: 35,
        children: [
          { key: '1.2.1', name: '1.2.1 Dev Charlie (Grandchild)', description: 'Go dev', age: 28 },
          {
            key: '1.2.2',
            name: '1.2.2 Dev Charlie (Grandchild)',
            description: 'Go dev',
            age: 28,
            _selectionDisabled: true
          }
        ]
      },
      {
        key: '1.3',
        name: '1.3 Team Alpha-3 (Child)',
        description: 'Another backend team',
        age: 35,
        children: [
          { key: '1.3.1', name: '1.3.1 Dev Tomas (Grandchild)', description: 'Java dev', age: 28 },
          {
            key: '1.3.2',
            name: '1.3.2 Dev Stacy (Grandchild)',
            description: 'Java dev',
            age: 28
          }
        ]
      }
    ]
  },
  {
    key: '2',
    name: '2. Department Beta (Parent)',
    description: 'QA department Beta',
    age: 42,
    children: [
      { key: '2.1', name: '2.1 QA Manual (Child)', description: 'Manual testing team', age: 29 },
      { key: '2.2', name: '2.2 QA Auto (Child)', description: 'Automation team', age: 31 }
    ]
  },
  {
    key: '3',
    name: '3. Department Gamma (Parent)',
    description: 'DevOps department Gamma',
    age: 48,
    children: [
      {
        key: '3.1',
        name: '3.1 SRE Team (Child)',
        description: 'Reliability engineers',
        age: 33,
        _selectionDisabled: true
      },
      {
        key: '3.2',
        name: '3.2 Cloud Infra (Child)',
        description: 'K8s maintainers',
        age: 36,
        _selectionDisabled: true
      }
    ]
  },
  {
    key: '4',
    name: '4. Department Delta (Parent)',
    description: 'Security department Delta',
    age: 45,
    children: [
      { key: '4.1', name: '4.1 AppSec (Child)', description: 'Application security', age: 32 },
      { key: '4.2', name: '4.2 SOC (Child)', description: 'Security operations', age: 34 }
    ]
  },
  {
    key: '5',
    name: '5. Department Epsilon (Parent)',
    description: 'Design department Epsilon',
    age: 39,
    children: [
      { key: '5.1', name: '5.1 UX Research (Child)', description: 'User research', age: 27 },
      { key: '5.2', name: '5.2 UI Kit Team (Child)', description: 'Hexa UI component maintainers', age: 29 }
    ]
  },
  {
    key: '6',
    name: '6. Department Zeta (Parent)',
    description: 'Product department Zeta',
    age: 44,
    children: [
      { key: '6.1', name: '6.1 Product Managers (Child)', description: 'Roadmap and requirements', age: 35 },
      { key: '6.2', name: '6.2 Analytics Team (Child)', description: 'Data analysis and telemetry', age: 30 }
    ]
  }
]

export const paginatedTreeData = patchKeys(paginatedTreeRawData)

// Types
export type Story = StoryObj<ITableProps>

export type BasicRowType = { name: string, description: string }

export type BasicTreeRowType = Omit<BasicRowType, 'name'> & {
  key?: number | string,
  name: React.ReactNode,
  age: number,
  children?: BasicTreeRowType[],
  _selectionDisabled?: boolean
}

const columnTitleMap = {
  name: 'Name',
  country: 'Country',
  age: 'Age',
  city: 'City',
  date: 'Date',
  isSortable: 'Is sortable',
  sorter: 'Sorter',
  sorterIsSortable: 'Sorting is available'
} as const

const mockCreateColumn = (name: keyof typeof columnTitleMap, width?: number, show = true, hideColumnAvailable = true) => ({
  key: name,
  // Plain key: the LocalizeColumnTitles module runs string titles through t()
  title: columnTitleMap[name],
  dataIndex: name,
  width: `${width}%`,
  show,
  hideColumnAvailable,
  groupingAvailable: true
})

const countries = [
  { label: 'Russian Federation', value: 'Russian Federation' },
  { label: 'China', value: 'China' },
  { label: 'Pakistan', value: 'Pakistan' },
  { label: 'United States', value: 'United States' },
  { label: 'France', value: 'France' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Italy', value: 'Italy' },
  { label: 'Spain', value: 'Spain' },
  { label: 'Brazil', value: 'Brazil' },
  { label: 'Australia', value: 'Australia' }
]

// TODO: remove after migrate to getAvailableOptions
export const legacyCountries = [
  'Russian Federation',
  'China',
  'Pakistan',
  'United States',
  'France',
  'Germany',
  'Italy',
  'Spain',
  'Brazil',
  'Australia'
]

export type TableRow = {
  name?: string,
  email?: string,
  country?: string,
  age?: string | number,
  currency?: string,
  address?: string,
  company?: string,
  city?: string,
}

export const columns: TableColumn<TableRow>[] = [
  mockCreateColumn('name', 19, true, false),
  {
    ...mockCreateColumn('country', 13),
    filterType: {
      type: FilterType.Enum,
      operations: [
        {
          operation: FilterOperation.eq
        },
        {
          operation: FilterOperation.neq
        },
        {
          // FIXME UIF: чтобы заработал кастомный фильтр для клиентской фильтрации тут должен быть predicate
          operation: FilterOperation.custom,
          label: 'My custom filter!' // Could be only single, use for server side
          // predicate: (row: any): boolean => {
          //   return row.country === 'ru'
          // }
        }
      ],
      getAvailableOptions: () => Promise.resolve(countries)
    },
    filters: [
      {
        name: 'Longer then 5',
        filter: (element: any): boolean => {
          const text = element.country
          if (text) return text.length > 5
          return false
        }
      },
      {
        name: 'Shorter than 5',
        filter: (element: any): boolean => {
          const text = element.country
          if (text) return text.length < 5
          return false
        }
      }
    ]
  },
  {
    ...mockCreateColumn('age', 10),
    filterType: {
      type: FilterType.Number
    },
    isSortable: true,
    allowMultipleFilters: true,
    filters: [
      {
        name: 'Greater than 18',
        filter: (element: any): boolean => {
          const age = Number(element.age)
          if (age) return age > 18
          return false
        }
      },
      {
        name: 'Less than 60',
        filter: (element: any): boolean => {
          const age = Number(element.age)
          if (age) return age < 60
          return false
        }
      }
    ]
  },
  {
    ...mockCreateColumn('city', 17),
    isSortable: true
  },
  {
    ...mockCreateColumn('date', 18),
    isSortable: true,
    sorter: function (a: any, b: any, isAsc: boolean) {
      const aDate = new Date(a.date).getTime()
      const bDate = new Date(b.date).getTime()
      return isAsc ? aDate - bDate : bDate - aDate
    },
    filterType: {
      type: FilterType.DateRange
    }
  }
]

// TODO: remove after migrate to getAvailableOptions
export const columnsWithLegacyEnumCountries = columns.map((col) => {
  if (col.dataIndex === 'country') {
    return {
      ...col,
      filterType: {
        type: FilterType.Enum,
        getAvailableValues: () => {
          return new Promise(resolve => {
            resolve(legacyCountries)
          })
        }
      }
    }
  }
  return col
})
