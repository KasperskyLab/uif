import { Meta, StoryObj } from '@storybook/react'

import { Menu as MenuComponent } from '../../Menu'
import { MenuProps } from '../../types'
import { MenuStoryProps, MockMenuStory } from '../helpers'
import { navUserItems } from '../menu-items'

const meta = {
  title: 'Screenshot Tests/Menu/RTL',
  component: MenuComponent,
  tags: ['!autodocs'],
  args: {
    width: 280,
    collapsedWidth: 64,
    testId: 'menu-test-id',
    showLogo: true,
    onItemsChanged: () => {},
    navUserItems
  }
} satisfies Meta<MenuProps & MenuStoryProps>

export default meta

type Story = StoryObj<MenuProps & MenuStoryProps>

export const Expanded: Story = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: true,
    rtl: true
  }
}

export const Minimized: Story = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: true,
    rtl: true,
    collapsed: true
  }
}
