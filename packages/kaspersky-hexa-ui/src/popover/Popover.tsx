import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { getRenderPropValue } from 'antd/es/_util/getRenderPropValue'
import cn from 'classnames'
import React, { FC } from 'react'

import { Tooltip as AntdTooltip } from '../tooltip/AntdTooltip'

import styles from './Popover.module.scss'
import { PopoverProps } from './types'

const ALIGNS: Record<
  Required<PopoverProps>['placement'],
  Required<PopoverProps>['align']
> = {
  bottom: { offset: [0, -1] },
  left: { offset: [1, 0] },
  right: { offset: [-1, 0] },
  top: { offset: [0, 1] },
  topLeft: { offset: [-18, 1] },
  topRight: { offset: [18, 1] },
  bottomLeft: { offset: [-18, -1] },
  bottomRight: { offset: [18, -1] },
  leftTop: { offset: [1, -18] },
  leftBottom: { offset: [1, 18] },
  rightTop: { offset: [-1, -18] },
  rightBottom: { offset: [-1, 18] }
}

export const Popover: FC<PopoverProps> = ({
  content,
  defaultVisible = false,
  placement = 'top',
  overlayClassName,
  overlayStyle,
  overlayInnerStyle,
  shouldLimitSize = true,
  width,
  height,
  ...rawProps
}: PopoverProps) => {
  const [visible, setVisible] = React.useState(defaultVisible)
  const tooltipRef = React.useRef<HTMLElement>(null)

  const onGlobalTooltipsVisibleChange = React.useCallback(
    (event: CustomEvent) => {
      if (event.detail.tooltipRef === tooltipRef) return
      setVisible(false)
    },
    [tooltipRef]
  )

  React.useEffect(() => {
    document.addEventListener('kl-components-v6:tooltip-open', onGlobalTooltipsVisibleChange as EventListener)

    return () => {
      document.removeEventListener('kl-components-v6:tooltip-open', onGlobalTooltipsVisibleChange as EventListener)
    }
  }, [])

  const overlay = (
    <div className="ant-popover-inner-content">
      {getRenderPropValue(content as any)}
    </div>
  )

  return (
    <AntdTooltip
      ref={tooltipRef}
      onVisibleChange={(visible) => {
        setVisible(visible)
        visible &&
          document.dispatchEvent(
            new CustomEvent('kl-components-v6:tooltip-open', {
              detail: { tooltipRef }
            })
          )
      }}
      overlayClassName={cn(
        getClassNameWithTheme(overlayClassName, rawProps.theme),
        styles.popover,
        {
          [styles.limitSize]: shouldLimitSize
        }
      )}
      overlayStyle={{
        ...overlayStyle,
        width: width ?? overlayStyle?.width,
        height: height == null ? overlayStyle?.height : undefined
      }}
      overlayInnerStyle={height == null ? overlayInnerStyle : { ...overlayInnerStyle, height }}
      visible={visible}
      defaultVisible={defaultVisible}
      align={{ ...ALIGNS[placement], autoArrow: false }}
      overlay={overlay}
      placement={placement}
      arrowPointAtCenter
      prefixCls="ant-popover"
      transitionName="ant-zoom-big"
      trigger="click"
      {...rawProps}
    />
  )
}
