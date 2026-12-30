import { Theme } from '@design-system/types'
import { TestingAttributes, TestingProps } from '@helpers/typesHelpers'
import { ButtonProps } from '@src/button'
import { ReactNode } from 'react'

export const statusCardModes = ['success', 'warning', 'critical', 'error', 'unknown'] as const

export type StatusCardMode = typeof statusCardModes[number]

export const statusCardSizes = ['small', 'medium', 'large'] as const

export type StatusCardSize = typeof statusCardSizes[number]

export const iconVariants = ['default', 'shield'] as const

export type IconVariant = typeof iconVariants[number]

export type StatusCardProps = {
  /** Custom theme */
  theme?: Theme,
  /** Color mode */
  mode: StatusCardMode,
  /** Size */
  size?: StatusCardSize
  /** Card title */
  title?: string,
  /** Card description */
  description?: ReactNode,
  /** Action buttons */
  actions?: ButtonProps[],
  /** Whether to show the image */
  image?: boolean,
  /** Icon variant */
  iconVariant?: IconVariant,
  /** Width in pixels */
  width?: number,
  /** React children */
  children?: ReactNode
} & TestingProps

export type StatusCardImageProps = Required<Pick<StatusCardProps, 'mode' | 'iconVariant'>> & {
  testAttributes?: TestingAttributes
}
