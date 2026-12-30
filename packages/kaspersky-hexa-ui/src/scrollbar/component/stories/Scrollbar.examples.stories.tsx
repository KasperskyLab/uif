import { useTheme } from '@design-system/theme'
import { withDesignControls } from '@sb/components/designControls'
import { Button } from '@src/button'
import { Meta, StoryObj } from '@storybook/react'
import React, { useRef } from 'react'
import { Scrollbars } from 'react-custom-scrollbars-2'

import { content, StoryWrapper } from '../../common'
import styles from '../../common.module.scss'
import { Scrollbar as ScrollbarComponent } from '../Scrollbar'
import { scrollbarStorySettings } from './Scrollbar.stories'
import { ScrollbarProps } from '../types'

const meta = {
  title: 'Hexa UI Components/Scrollbar/Stories',
  component: ScrollbarComponent,
  tags: ['!autodocs'],
  ...withDesignControls({
    componentName: 'scrollbar',
    meta: scrollbarStorySettings
  })
} satisfies Meta<typeof ScrollbarComponent>

export default meta

type Story = StoryObj<ScrollbarProps>

export const Vertical: Story = {
  render: (args) => {
    const theme = useTheme()

    return (
      <StoryWrapper theme={theme.key}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>
    )
  }
}

export const Horizontal: Story = {
  render: (args) => {
    const theme = useTheme()

    return (
      <StoryWrapper theme={theme.key} className={styles.paragraph800}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>
    )
  }
}

export const Both: Story = {
  render: (args) => {
    const theme = useTheme()

    return (
      <StoryWrapper theme={theme.key} className={styles.paragraph600}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>
    )
  }
}

export const WithRef: Story = {
  render: (args) => {
    const theme = useTheme()
    const ref = useRef<Scrollbars | null>(null)

    return (
      <StoryWrapper theme={theme.key}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key} ref={ref}>
          <Button onClick={() => ref.current?.scrollToBottom()}>Scroll to bottom</Button>
          <p>{content}</p>
          <Button onClick={() => ref.current?.scrollToTop()}>Scroll to top</Button>
        </ScrollbarComponent>
      </StoryWrapper>
    )
  }
}
