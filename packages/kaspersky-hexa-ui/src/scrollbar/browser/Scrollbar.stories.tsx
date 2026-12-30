import { useTheme } from '@design-system/theme'
import { badges } from '@sb/badges'
import { withMeta } from '@sb/components/Meta'
import { Meta, StoryObj } from '@storybook/react'
import cn from 'classnames'
import React from 'react'

import MetaData from '../__meta__/meta.json'
import { content, StoryWrapper } from '../common'
import styles from '../common.module.scss'

import { ScrollbarProps } from './types'

const meta: Meta<ScrollbarProps> = {
  title: 'Hexa UI Components/Scrollbar/Stories/Browser',
  parameters: {
    badges: [badges.stable, badges.reviewedByDesign],
    docs: {
      page: withMeta(MetaData)
    },
    design: MetaData.pixsoView
  }
}
export default meta

export const Vertical: StoryObj<ScrollbarProps> = {
  render: () => {
    const theme = useTheme()
    return (
      <StoryWrapper theme={theme.key} className={cn(styles.nativeVertical, styles.browserScrollbar)}>
        <p>{content}</p>
      </StoryWrapper>
    )
  }
}

export const Horizontal: StoryObj<ScrollbarProps> = {
  render: () => {
    const theme = useTheme()
    return (
      <StoryWrapper theme={theme.key} className={cn(styles.nativeHorizontal, styles.paragraph800, styles.browserScrollbar)}>
        <p>{content}</p>
      </StoryWrapper>
    )
  }
}

export const Both: StoryObj<ScrollbarProps> = {
  render: () => {
    const theme = useTheme()
    return (
      <StoryWrapper theme={theme.key} className={cn(styles.nativeBoth, styles.paragraph600, styles.browserScrollbar)}>
        <p>{content}</p>
      </StoryWrapper>
    )
  }
}
