import { StatesMatrix, StatesMatrixItem } from '@sb/components/StatesMatrix'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { LicenseCard } from '../../LicenseCard'
import { LicenseCardProps } from '../../types'

const meta = {
  title: 'Screenshot Tests/LicenseCard',
  component: LicenseCard,
  tags: ['!autodocs']
} satisfies Meta<typeof LicenseCard>

export default meta

type Story = StoryObj<typeof LicenseCard>

type StateRow = StatesMatrixItem & Pick<LicenseCardProps, 'compact'>

type VariantColumn = StatesMatrixItem & Pick<LicenseCardProps, 'mode'>

const stateRows: StateRow[] = [
  { key: 'default', label: 'Default' },
  { key: 'compact', label: 'Compact', compact: true }
]

const variantColumns: VariantColumn[] = [
  { key: 'valid', label: 'valid', mode: 'valid' },
  { key: 'warning', label: 'warning', mode: 'warning' },
  { key: 'expiresSoon', label: 'expiresSoon', mode: 'expiresSoon' },
  { key: 'expired', label: 'expired', mode: 'expired' },
  { key: 'finished', label: 'finished', mode: 'finished' },
  { key: 'notActivated', label: 'notActivated', mode: 'notActivated' }
]

const renderStateCell = (row: StateRow, column: VariantColumn) => (
  <LicenseCard
    title="Kaspersky | Russian Edition"
    number="EB29584F-A5C7-4510-9B8B-01A6FA952B95"
    expirationDate={new Date('2025-03-01')}
    activationDate={new Date('2023-03-01')}
    term={730}
    daysRemaining={340}
    compact={row.compact}
    mode={column.mode}
  />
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
