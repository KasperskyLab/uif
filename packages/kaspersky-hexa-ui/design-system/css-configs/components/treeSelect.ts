import { ComponentContext } from '@design-system/css-configs/types'
import { TreeSelectColorConfig } from '@src/tree-select/types'

import { select } from './select'

export const treeSelect = ({ effects }: ComponentContext): TreeSelectColorConfig => ({
  select: select({ effects })
})
