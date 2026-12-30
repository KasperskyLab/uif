import { Size, Theme } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import { ReactNode } from 'react'

export const segmentedButtonSize = [Size.Medium as string, Size.Large as string] as const
export type SegmentedButtonSize = typeof segmentedButtonSize[number]

export type SegmentedButtonMode =
  'grey' | 'red' | 'orange' | 'yellow' | 'grass' | 'emerald' | 'marengo' | 'marina' | 'purple' | 'violet'

/** @deprecated checkbox is deprecated, use ToggleButtonGroup instead. Radio button is used by default */
export type SegmentedButtonType = 'checkbox' | 'radio'

export type SegmentedButtonItemClickFunc = (handledValue: string, selectedValues: string[]) => void

export type SegmentedButtonProps = {
  /** @deprecated Not used, always defaults to marina */
  mode?: SegmentedButtonMode,
  /** Size */
  size?: SegmentedButtonSize,
  /** Custom theme */
  theme?: Theme,
  /** @deprecated Checkbox or radio behavior the default is radio if checkbox behavior is needed,
  * use ToggleButtonGroup
  */
  type?: SegmentedButtonType,
  /** Is SegmentedButton stretched to the full container's width */
  isStretch?: boolean,
  /** Is disabled */
  disabled?: boolean,
  /** Array of options */
  items: SegmentedButtonOption[],
  /** Controlled array value of selected options */
  value: string[],
  /** Handler */
  onChange: (value: string[]) => void,
  /** Custom class name of the container */
  className?: string,
  style?: React.CSSProperties
} & TestingProps

export type SegmentedButtonOption = {
  /** Unique input ID. Defaults to an ID derived from the group and option value. */
  id?: string,
  /** Unique within the group. */
  value: string,
  text?: ReactNode,
  className?: string,
  disabled?: boolean,
  tooltip?: string,
  mode?: SegmentedButtonMode,
  componentsBefore?: ReactNode[],
  componentsAfter?: ReactNode[]
} & TestingProps

export type SegmentedButtonOptionMapped = SegmentedButtonOption & {
  id: string
}

export type SegmentedButtonItemProps = SegmentedButtonOptionMapped & {
  type: SegmentedButtonType,
  name?: string,
  selectedValues: string[],
  size?: SegmentedButtonSize,
  theme?: Theme,
  onChange: SegmentedButtonItemClickFunc
}
