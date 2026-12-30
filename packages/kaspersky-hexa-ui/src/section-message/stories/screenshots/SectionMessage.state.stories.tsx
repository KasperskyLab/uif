import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { SectionMessage } from '../../SectionMessage'
import { SectionMessageMode, SectionMessageProps } from '../../types'

const meta = {
  title: 'Screenshot Tests/SectionMessage',
  component: SectionMessage,
  tags: ['!autodocs']
} satisfies Meta<typeof SectionMessage>

export default meta

type Story = StoryObj<typeof SectionMessage>

type StateRow = StatesMatrixItem & {
  actions?: boolean
} & Pick<SectionMessageProps, 'defaultExpanded' | 'closable' | 'title' | 'expandable' | 'children'>

type VariantColumn = StatesMatrixItem & {
  mode: SectionMessageMode
}

const longTitle = 'Длинный заголовок который переносится на вторую строку'
const longText = 'Длинный текст который переносится на вторую строку'

const stateRows: StateRow[] = [
  { key: 'default', label: 'Default', title: 'Заголовок', children: 'Текст' },
  {
    key: 'actions',
    label: 'With actions',
    actions: true,
    title: 'Заголовок',
    children: 'Текст'
  },
  {
    key: 'non closable',
    label: 'Non-closable',
    closable: false,
    title: 'Заголовок',
    children: 'Текст'
  },
  {
    key: 'with title, expanded',
    label: 'Expanded with title',
    title: longTitle,
    defaultExpanded: true,
    expandable: true,
    children: longText
  },
  {
    key: 'without title, expanded',
    label: 'Expanded without title',
    expandable: true,
    children: longText
  },
  {
    key: 'with title, collapsed',
    label: 'Collapsed with title',
    title: longTitle,
    defaultExpanded: false,
    expandable: true,
    children: longText
  },
  {
    key: 'without title, collapsed',
    label: 'Collapsed without title',
    defaultExpanded: false,
    expandable: true,
    children: longText
  }
]

const variantColumns: VariantColumn[] = [
  { key: 'info', label: 'Info', mode: 'info' },
  { key: 'success', label: 'Success', mode: 'success' },
  { key: 'warning', label: 'Warning', mode: 'warning' },
  { key: 'error', label: 'Error', mode: 'error' }
]

const actionsProp: SectionMessageProps['actions'] = {
  FIRST_ACTION: {
    text: 'Action 1',
    onClick: () => {}
  },
  SECOND_ACTION: {
    text: 'Action 2',
    onClick: () => {}
  }
}

const renderStateCell = (row: StateRow, column: VariantColumn) => (
  <div style={{ width: 320 }}>
    <SectionMessage
      mode={column.mode}
      closable={row.closable}
      expandable={row.expandable}
      defaultExpanded={row.defaultExpanded}
      actions={row.actions ? actionsProp : undefined}
      title={row.title}
    >
      {row.children}
    </SectionMessage>
  </div>
)

export const States: Story = {
  name: 'States',
  parameters: {
    controls: { include: [] },
    layout: 'fullscreen'
  },
  render: () => (
    <StatesMatrix
      labelWidth={160}
      rows={stateRows}
      columns={variantColumns}
      renderCell={renderStateCell}
    />
  )
}
