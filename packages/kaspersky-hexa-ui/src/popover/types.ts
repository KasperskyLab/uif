import { Theme } from '@design-system/types'
import type { RenderFunction } from 'antd/es/_util/getRenderPropValue'

import { AbstractTooltipProps } from '../tooltip/AntdTooltip'

export type PopoverProps = Omit<AbstractTooltipProps, 'placement'> & {
  content?: React.ReactNode | RenderFunction | React.ComponentType<any>,
  /** Popover position relative to the target */
  placement?:
    'top' |
    'left' |
    'right' |
    'bottom' |
    'topLeft' |
    'topRight' |
    'bottomLeft' |
    'bottomRight' |
    'leftTop' |
    'leftBottom' |
    'rightTop' |
    'rightBottom',
  /** Should set max width and max height */
  shouldLimitSize?: boolean,
  /** Width */
  width?: number,
  /** Height */
  height?: number,
  /** Custom theme */
  theme?: Theme
}
