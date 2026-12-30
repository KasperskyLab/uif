import { Theme } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import { FC } from 'react'

import { ToGroupProps } from '../helpers/Group'

export const StatusModes = [
  'default',
  'not-active',
  'new',
  'update',
  'inProgress',
  'resolved',
  'inIncident',
  'high',
  'critical',
  'medium',
  'info',
  'positive',
  'low'
] as const

export type StatusMode = typeof StatusModes[number]

export type StatusProps = {
  /** Icon - if not set indicator is used */
  icon?: React.ReactNode,
  /** Label */
  label?: string,
  /** Custom class */
  className?: string,
  /** Custom theme */
  theme?: Theme,
  /** Color mode */
  mode?: StatusMode,
} & TestingProps

export type StatusGroupProps = Omit<ToGroupProps<StatusProps>, 'orientation'>

export type StatusVarians = { Group: FC<StatusGroupProps> }
