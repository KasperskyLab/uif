import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Checkbox } from '../../Checkbox'
import { CheckboxProps } from '../../types'

const meta = {
  title: 'Screenshot Tests/Checkbox',
  component: Checkbox,
  tags: ['!autodocs']
} satisfies Meta<CheckboxProps>

export default meta

type Story = StoryObj<CheckboxProps>

type StateRow = StatesMatrixItem & {
  disabled?: boolean,
  readonly?: boolean
}

type VariantColumn = StatesMatrixItem & {
  checked: boolean,
  indeterminate: boolean,
  invalid: boolean
}

const stateRows: StateRow[] = [
  { key: 'default', label: 'Default' },
  { key: 'hover', label: 'Hover' },
  { key: 'active', label: 'Active' },
  { key: 'focus-visible', label: 'Focus visible' },
  { key: 'readonly', label: 'Readonly', readonly: true },
  { key: 'disabled', label: 'Disabled', disabled: true }
]

const variantColumns: VariantColumn[] = [
  {
    key: 'unselected',
    label: 'Unselected',
    checked: false,
    indeterminate: false,
    invalid: false
  },
  {
    key: 'selected',
    label: 'Selected',
    checked: true,
    indeterminate: false,
    invalid: false
  },
  {
    key: 'indeterminate',
    label: 'Indeterminate',
    checked: false,
    indeterminate: true,
    invalid: false
  },
  {
    key: 'invalid-unselected',
    label: 'Invalid Unselected',
    checked: false,
    indeterminate: false,
    invalid: true
  },
  {
    key: 'invalid-selected',
    label: 'Invalid Selected',
    checked: true,
    indeterminate: false,
    invalid: true
  },
  {
    key: 'invalid-indeterminate',
    label: 'Invalid Indeterminate',
    checked: false,
    indeterminate: true,
    invalid: true
  }
]

const renderStateCell = (row: StateRow, column: VariantColumn) => (
  <Checkbox
    checked={column.checked}
    indeterminate={column.indeterminate}
    onChange={() => {}}
    disabled={row.disabled}
    readonly={row.readonly}
    invalid={column.invalid}
    description="Text value"
    tooltip="Text value"
  >
    Text value
  </Checkbox>
)

export const States: Story = {
  name: 'States',
  parameters: {
    controls: { include: [] },
    layout: 'fullscreen'
  },
  render: () => (
    <StatesMatrix
      rows={stateRows}
      columns={variantColumns}
      renderCell={renderStateCell}
    />
  )
}