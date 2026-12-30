import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { DropdownItemProps } from '@src/dropdown'
import { SectionMessage } from '@src/section-message'
import { Text } from '@src/typography'
import { Meta } from '@storybook/react'
import React, { useState } from 'react'

import { Clock, Export, Placeholder } from '@kaspersky/hexa-ui-icons/16'

import { ITableProps, Table, TableRecord } from '..'
import MetaData from '../__meta__/meta.json'

import {
  basicArgTypes,
  basicDataSource,
  BasicRowType,
  BasicTableStory,
  basicTwoColumns,
  getBasicThirdColumn,
  Story,
  Wrapper
} from './_commonConstants'

type row = BasicRowType & { index?: number }

const columns = [
  {
    ...basicTwoColumns[0],
    isSortable: true
  },
  {
    ...basicTwoColumns[1],
    isSortable: true,
    allowMultipleFilters: true,
    filters: [
      {
        name: 'Even (example of a long filter name that wraps to the next line when the maximum width of the dropdown is reached - 600 pixels)',
        elementBefore: <Placeholder />,
        truncateText: true,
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
    ]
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
    ]
  }
] as ITableProps['columns']

const dataSource = basicDataSource.map((item, index, arr) => ({
  ...item,
  description: `Description ${arr.length - index}`,
  index: index + 1
}))

const meta: Meta<ITableProps> = {
  title: 'Hexa UI Components/Table/Sorting and Filters in column',
  component: Table,
  args: {
    pagination: {
      restoreCurrentWhenDataChange: true
    },
    columns,
    dataSource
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

export const SortingAndFilters: Story = {
  render: BasicTableStory.bind({}),
  args: {
    initialFilters: {
      description: {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        'Initial False': (element: row): boolean => false
      }
    },
    initialSorting: {
      field: 'name',
      direction: 'asc'
    }
  },
  argTypes: {
    initialFilters: basicArgTypes.initialFilters,
    initialSorting: basicArgTypes.initialSorting
  }
}

export const AttributesSorting: Story = {
  render: BasicTableStory.bind({}),
  args: {
    initialFilters: {
      description: {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        'Initial False': (element: row): boolean => false
      }
    },
    initialSorting: {
      field: 'name',
      direction: 'asc'
    },
    columns: [
      {
        ...basicTwoColumns[0],
        isSortable: true
      },
      {
        ...basicTwoColumns[1],
        isSortable: true
      },
      {
        title: 'details',
        key: 'details',
        dataIndex: 'details',
        width: 200,
        isSortable: true,
        sortingAttributes: [
          {
            label: 'Email',
            attribute: 'email',
            field: 'details'
          },
          {
            label: 'City',
            attribute: 'city',
            field: 'details'
          }
        ],
        render: ({ email, city }) => (
          <div>
            <div>{email}</div>
            <div>{city}</div>
          </div>
        )
      },
      {
        title: 'key',
        key: 'key',
        dataIndex: 'key',
        width: 200,
        isSortable: true,
        render: (key) => key
      }
    ]
  },
  argTypes: {
    initialFilters: basicArgTypes.initialFilters,
    initialSorting: basicArgTypes.initialSorting
  }
}

export const FiltersSaving: Story = {
  render: BasicTableStory.bind({}),
  args: {
    saveFilters: { storageKey: 'storybook-table-saved-filters' },
    onFilterChange: (filter) => console.log(filter)
  },
  argTypes: { saveFilters: basicArgTypes.saveFilters }
}

export const FiltersWithORLogicOperation: Story = {
  render: BasicTableStory.bind({}),
  args: {
    columns: [
      {
        ...basicTwoColumns[0]
      },
      {
        ...basicTwoColumns[1],
        allowMultipleFilters: true,
        closeDropdownOnSelect: false,
        filterType: {
          logicOperation: 'OR'
        },
        filters: [
          {
            name: 'Lower than 10',
            filter: (element: row): boolean => {
              const numbers = element.description.match(/\d+/gi)
              if (numbers) return Number(numbers[0]) < 10
              return false
            }
          },
          {
            name: 'Greater than 20',
            filter: (element: row): boolean => {
              const numbers = element.description.match(/\d+/gi)
              if (numbers) return Number(numbers[0]) > 20
              return false
            }
          }
        ]
      }
    ] as ITableProps['columns']
  },
  argTypes: {
    initialFilters: basicArgTypes.initialFilters
  }
}

const CustomItemsColumnStory = <T extends TableRecord = TableRecord>(args: ITableProps<T>) => {
  const [format, setFormat] = useState<'text' | 'time'>('text')
  const [showDescription, setShowDescription] = useState(true)

  const customDropdownItemsFirstColumn: DropdownItemProps[] = [
    {
      key: 'custom-actions',
      type: 'group',
      title: 'Actions',
      children: [
        {
          key: 'custom-export',
          componentsBefore: [<Export key="export-icon" />],
          children: 'Export column',
          onClick: () => console.log('Export column clicked')
        },
        { key: 'custom-divider', type: 'divider', children: null },
        {
          key: 'custom-display-format',
          type: 'submenu',
          title: 'Display format',
          children: [
            {
              key: 'custom-format-text',
              children: 'Text',
              selected: format === 'text',
              onClick: () => setFormat('text')
            },
            {
              key: 'custom-format-time',
              children: 'Time',
              selected: format === 'time',
              onClick: () => setFormat('time')
            }
          ]
        }
      ]
    }
  ]

  const customDropdownItemsSecondColumn: DropdownItemProps[] = [
    {
      key: 'custom-toggle-description',
      type: 'toggle',
      checked: showDescription,
      onChange: () => setShowDescription(!showDescription),
      children: <Text>Show description</Text>
    }
  ]

  const columns = [
    {
      ...basicTwoColumns[0],
      isSortable: true,
      filters: [
        {
          name: 'Starts with "V"',
          filter: (element: T): boolean => element.name.startsWith('V')
        },
        {
          name: 'Contains "5"',
          filter: (element: T): boolean => element.name.includes('5')
        }
      ],
      customDropdownItems: customDropdownItemsFirstColumn,
      render: (value: string) => format === 'time'
        ? <span><Clock /> {value}</span>
        : value
    },
    {
      ...basicTwoColumns[1],
      filters: [
        {
          name: 'Ends with "0"',
          filter: (element: T): boolean => element.description.endsWith('0')
        }
      ],
      customDropdownItems: customDropdownItemsSecondColumn,
      render: (value: string) => showDescription ? value : 'Hidden'
    }
  ] as ITableProps<T>['columns']

  return (
    <Wrapper>
      <SectionMessage closable={false} mode="info" style={{ marginBottom: 16 }}>
        Эти пункты нужно использовать только для действий над данными, которые не синхронизированы с
        состоянием таблицы — они влияют только на отображение данных. Если нужны экшены для управления состоянием
        таблицы — нужно использовать встроенные контролы, и если чего-то не хватает — заводить требование на ДС.
        Для кастомных экшенов управления состоянием таблицы мы не гарантируем синхронизацию.
      </SectionMessage>
      <Table {...args} columns={columns} />
    </Wrapper>
  )
}

export const CustomItemsInColumnDropdown: Story = {
  render: CustomItemsColumnStory,
  tags: ['skip-visual']
}
