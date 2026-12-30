import { Size, Theme } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import * as React from 'react'

export type LoaderMode = 'default' | 'inverted'

export type LoaderSize = Size | `${Size}`

export type LoaderThemeProps = {
  /** Custom theme */
  theme?: Theme,
  /** Color mode */
  mode?: LoaderMode,
  /** Size */
  size?: LoaderSize
}

export type LoaderProps = {
  /** Is centered */
  centered?: boolean,
  /** Content that the spinner overlays */
  children?: React.ReactNode,
  /** Specifies a delay in milliseconds for loading state (prevent flush) */
  delay?: number,
  /** Whether Spin is visible */
  spinning?: boolean,
  /** Spinner className */
  className?: string,
  /** Customize description content when Spin has children */
  tip?: React.ReactNode
} & LoaderThemeProps & TestingProps
