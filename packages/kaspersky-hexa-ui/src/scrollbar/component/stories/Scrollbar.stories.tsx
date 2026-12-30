import { useTheme } from '@design-system/theme'
import { badges } from '@sb/badges'
import {
  buildStoryArgTypes,
  getControlsInclude
} from '@sb/components/Documentation'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import MetaData from '../../__meta__/meta.json'
import { StoryWrapper } from '../../common'
import styles from '../../common.module.scss'

import { Scrollbar } from '../Scrollbar'
import { ScrollbarProps } from '../types'
import {
  defaultArgs,
  scrollbarPropPresentation
} from './Scrollbar.controls'

export const scrollbarStorySettings: Meta<ScrollbarProps> = {
  argTypes: buildStoryArgTypes(scrollbarPropPresentation),
  args: defaultArgs,
  parameters: {
    badges: [badges.stable, badges.reviewedByDesign],
    design: MetaData.pixsoView
  }
}

const meta = {
  title: 'Hexa UI Components/Scrollbar',
  component: Scrollbar,
  tags: ['!autodocs'],
  includeStories: ['Playground'],
  excludeStories: ['scrollbarStorySettings'],
  ...scrollbarStorySettings
} satisfies Meta<ScrollbarProps>
export default meta

export const Playground: StoryObj<ScrollbarProps> = {
  name: 'Playground',
  render: (args: ScrollbarProps) => {
    const theme = useTheme()
    const children = args.children ? <p>{args.children}</p> : undefined

    return (
      <StoryWrapper theme={theme.key} className={styles.paragraph600}>
        <Scrollbar {...args} theme={args.theme ?? theme.key}>
          {children}
        </Scrollbar>
      </StoryWrapper>
    )
  },
  parameters: {
    controls: {
      include: getControlsInclude(scrollbarPropPresentation),
      sort: 'none'
    }
  }
}
