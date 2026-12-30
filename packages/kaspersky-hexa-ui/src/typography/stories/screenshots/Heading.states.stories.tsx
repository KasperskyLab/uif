import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Heading, HeadingProps } from '../../heading'

import { ColorVariantColumn, colorVariantColumns } from './common'

const meta = {
  title: 'Screenshot Tests/Typography/Heading',
  component: Heading,
  tags: ['!autodocs']
} satisfies Meta<HeadingProps>

export default meta

type Story = StoryObj<HeadingProps>

type TypeRow = StatesMatrixItem & {
  type: HeadingProps['type']
}

const typeRows: TypeRow[] = (['H1', 'H2', 'H3', 'H4', 'H5', 'H6'] as const).map(type => ({
  key: type.toLowerCase(),
  label: type,
  type
}))

const renderTypeCell = (row: TypeRow, column: ColorVariantColumn) => (
  <Heading type={row.type} color={column.color}>
    {row.type}
  </Heading>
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
