import { Theme } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import { IndicatorMode } from '@src/indicator'
import type { TabPaneProps } from 'antd'
import {
  CSSProperties,
  FC,
  KeyboardEvent,
  MouseEvent,
  PropsWithChildren,
  ReactNode
} from 'react'

export type TabsVariants = {
  TabPane: FC<TabPaneProps>,
  TabPaneHead: FC<TabPaneHeadProps>
}

export type ComplexTabBarExtraContent = { right?: ReactNode, left?: ReactNode }

export const tabPositionArray = ['top', 'left'] as const
/** @deprecated Vertical tabs are not recommended. Use Submenu component instead. */
export type TabPosition = typeof tabPositionArray[number]

export type TabsProps = PropsWithChildren<{
  /** Extra content at left and right side of tabs. Intends should be set manually (until design review) */
  tabBarExtraContent?: ReactNode | ComplexTabBarExtraContent,
  /** TabPane's className */
  className?: string,
  /**
   * Tabs position.
   * @deprecated Vertical tabs are not recommended. Use Submenu component instead.
   */
  tabPosition?: TabPosition,
  /** Current TabPane's key */
  activeKey?: string,
  /** Initial active TabPane's key, if activeKey is not set */
  defaultActiveKey?: string,
  /** Callback executed when active tab is changed
  * If `false` is returned, tab transition will be prevented
  */
  onChange?: (activeKey: string) => void | boolean | Promise<void | boolean>,
  /** Callback executed when tab is clicked */
  onTabClick?: (activeKey: string, e: KeyboardEvent | MouseEvent) => void,
  /** Style properties */
  style?: CSSProperties,
  /** Whether destroy inactive TabPane when change tab */
  destroyInactiveTabPane?: boolean,
  /** Add horizontal padding (24px) */
  padding?: boolean,
  /** Removes the margin from the component */
  noMargin?: boolean,
  /** Custom theme */
  theme?: Theme
}> & TestingProps

export type TabPaneHeadProps = {
  /** Tab text */
  text: string,
  /** Icon before text */
  iconBefore?: ReactNode,
  /** Icon after text */
  iconAfter?: ReactNode,
  /** Tooltip content */
  infoTooltip?: ReactNode,
  /** Tooltip content for disabled tabs */
  disabledTooltip?: ReactNode,
  /** Badge counter */
  number?: number,
  /** Indicator after text */
  indicator?: boolean,
  /** Indicator mode,  */
  indicatorMode?: Extract<IndicatorMode, 'critical' | 'accent'>,
  /** Max count to show */
  overflowCount?: number
} & TestingProps

export type TabPaneHeaderProps = PropsWithChildren<{
  divider?: boolean,
  dividerClassName?: string,
  title?: ReactNode
}> & TabPaneProps

export type GroupTabsProps = Omit<TabsProps, 'tabPosition'>

export type GroupTabsVariants = {
  TabPaneHeader: FC<TabPaneHeaderProps>
}
