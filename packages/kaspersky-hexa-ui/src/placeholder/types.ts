import { Theme } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import { ButtonProps } from '@src/button'
import { LinkProps } from '@src/link'
import { ReactNode } from 'react'

export const placeholderModes = ['base', 'filled'] as const

export type PlaceholderMode = typeof placeholderModes[number]

export const placeholderSizes = ['small', 'medium'] as const

export type PlaceholderSize = typeof placeholderSizes[number]

export type TextAlign = 'left' | 'center' | 'right'

export const placeholderImageVariants = [
  'error403',
  'error404',
  'error503',
  'noData',
  'success',
  'failed',
  'warning',
  'notChecked',
  'noLicense',
  'notFound',
  'configurationExport',
  'preparing',
  'noAccess',
  'deleting',
  'unavailable',
  'onMaintenance'
] as const

export type PlaceholderImageVariant = typeof placeholderImageVariants[number]

export type PlaceholderProps = {
  /** Title */
  title?: string,
  /** Description text */
  description?: ReactNode,
  /** Image */
  image?: PlaceholderImageVariant,
  /** Action buttons */
  actionButtons?: ButtonProps[] | React.ReactNode,
  /** Action links */
  actionLinks?: LinkProps[],
  /** Description Text alignment */
  textAlign?: TextAlign,
  /** Custom theme */
  theme?: Theme,
  /** Size */
  size?: PlaceholderSize,
  /** Color mode */
  mode?: PlaceholderMode,
  className?: string
} & TestingProps
