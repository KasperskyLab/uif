import { ThemeKey } from '@design-system/types'
import { TestingProps } from '@helpers/typesHelpers'
import { LinkProps } from '@src/link'
import { AllHTMLAttributes, DetailedHTMLProps, MouseEventHandler } from 'react'

export const sectionMessageModes = ['error', 'success', 'info', 'warning'] as const

export type SectionMessageMode = typeof sectionMessageModes[number]

export enum ActionsMap {
  FIRST_ACTION = 'firstAction',
  SECOND_ACTION = 'secondAction'
}

type ActionType = {
  text?: string,
  onClick?: MouseEventHandler<HTMLElement> | undefined
} & LinkProps

type ActionConfig = Partial<Record<keyof typeof ActionsMap, ActionType>>

type DivProps = DetailedHTMLProps<AllHTMLAttributes<HTMLDivElement>, HTMLDivElement>

export type SectionMessageProps = Omit<DivProps, 'title' | 'ref' | 'as' | 'type'> & {
  /** Custom theme */
  theme?: ThemeKey,
  /** Color mode */
  mode: SectionMessageMode
  /** If alert can be closed */
  closable?: boolean,
  /** If alert can be expanded */
  expandable?: boolean,
  /** Initial expanded / collapsed state. Default is `true`. Use in conjunction with `expandable` prop */
  defaultExpanded?: boolean,
  /** Title of SectionMessage */
  title?: string,
  /** Callback on close */
  onClose?: () => void,
  /** Actions set. Use the actions prop to let users act on the content in the section message */
  actions?: ActionConfig,
  /** Width */
  width?: string | number
} & TestingProps
