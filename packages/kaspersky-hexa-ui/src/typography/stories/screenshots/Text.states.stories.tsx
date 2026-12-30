import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Text, TextProps } from '../../text'

import { ColorVariantColumn, colorVariantColumns } from './common'

const meta = {
  title: 'Screenshot Tests/Typography/Text',
  component: Text,
  tags: ['!autodocs']
} satisfies Meta<TextProps>

export default meta

type Story = StoryObj<TextProps>

type TypeRow = StatesMatrixItem & {
  type: TextProps['type']
}

const typeRows: TypeRow[] = ([
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'BTR2',
  'BTR3',
  'BTR4',
  'BTR5',
  'BTS4',
  'BTM2',
  'BTM3',
  'BTM4',
  'BTM5',
  'MTR3',
  'MTR4'
] as const).map(type => ({
  key: type.toLowerCase(),
  label: type,
  type
}))

const renderTypeCell = (row: TypeRow, column: ColorVariantColumn) => (
  <Text type={row.type} color={column.color}>
    {row.type}
  </Text>
)

export const States: Story = {
  name: 'States',
  parameters: {
    controls: { include: [] },
    layout: 'fullscreen'
  },
  render: () => (
    <StatesMatrix
      rows={typeRows}
      columns={colorVariantColumns}
      renderCell={renderTypeCell}
    />
  )
}
