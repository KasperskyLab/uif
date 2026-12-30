import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { StatusCard } from '../../StatusCard'
import {
  IconVariant,
  StatusCardMode,
  statusCardModes,
  StatusCardProps,
  StatusCardSize,
  statusCardSizes
} from '../../types'

const meta = {
  title: 'Screenshot Tests/StatusCard',
  component: StatusCard,
  tags: ['!autodocs']
} satisfies Meta<StatusCardProps>

export default meta

type Story = StoryObj<StatusCardProps>

type StateRow = StatesMatrixItem & {
  iconVariant?: IconVariant,
  image?: boolean,
  actions?: boolean,
  content?: boolean
}

type VariantColumn = StatesMatrixItem & {
  mode: StatusCardMode
}

type SizeRow = StatesMatrixItem & {
  size: StatusCardSize
}

const stateRows: StateRow[] = [
  { key: 'default', label: 'Default' },
  { key: 'shield', label: 'Shield', iconVariant: 'shield' },
  { key: 'without-image', label: 'Without image', image: false },
  { key: 'actions', label: 'With actions', actions: true },
  { key: 'content', label: 'With content', content: true }
]

const variantColumns: VariantColumn[] = statusCardModes.map(mode => ({
  key: mode,
  label: mode,
  mode
}))

const sizeRows: SizeRow[] = statusCardSizes.map(size => ({
  key: size,
  label: size,
  size
}))

const actions: StatusCardProps['actions'] = [
  { text: 'Action 1', onClick: () => {} },
  { text: 'Action 2', onClick: () => {} }
]

const renderStateCell = (row: StateRow, column: VariantColumn, size: SizeRow) => (
  <StatusCard
    mode={column.mode}
    size={size.size}
    iconVariant={row.iconVariant}
    image={row.image}
    title="Text value"
    description="Text value"
    actions={row.actions ? actions : undefined}
    width={400}
  >
    {row.content ? 'Additional content' : null}
  </StatusCard>
)

export const States: Story = {
  name: 'States',
  parameters: {
    controls: { include: [] },
    layout: 'fullscreen'
  },
  render: () => (
    <StatesMatrix
      labelWidth={120}
      rows={stateRows}
      columns={variantColumns}
      sizes={sizeRows}
      renderCell={renderStateCell}
    />
  )
}
