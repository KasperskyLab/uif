import { StatesMatrixItem } from '@sb/components/StatesMatrix'

import { TextProps } from '../../text/types'

export type ColorVariantColumn = StatesMatrixItem & {
  color?: TextProps['color']
}

export const colorVariantColumns: ColorVariantColumn[] = [
  { key: 'default', label: 'Default' },
  { key: 'primary', label: 'Primary', color: 'primary' },
  { key: 'secondary', label: 'Secondary', color: 'secondary' },
  { key: 'disabled', label: 'Disabled', color: 'disabled' },
  { key: 'critical', label: 'Critical', color: 'critical' },
  { key: 'warning', label: 'Warning', color: 'warning' },
  { key: 'positive', label: 'Positive', color: 'positive' }
]
