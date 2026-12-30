import { badges } from '@sb/badges'
import { withDesignControls } from '@sb/components/designControls'
import { withMeta } from '@sb/components/Meta'
import { Meta, StoryObj } from '@storybook/react'

import MetaData from '../__meta__/meta.json'
import { Menu as MenuComponent } from '../Menu'
import { MenuProps } from '../types'

import { MenuStoryProps, MockMenuStory } from './helpers'
import { navUserItems } from './menu-items'

const storySettings: Meta<MenuProps & MenuStoryProps> = {
  args: {
    width: 280,
    collapsedWidth: 64,
    testId: 'menu-test-id',
    showLogo: true,
    onItemsChanged: () => {},
    navUserItems
  },
  argTypes: {
    collapsible: { control: false },
    submenuMarginActive: { control: false }
  },
  parameters: {
    actions: { argTypesRegex: '^(on.*)' },
    badges: [badges.stable, badges.reviewedByDesign],
    docs: {
      page: withMeta(MetaData)
    }
  }
}

const meta: Meta<MenuProps & MenuStoryProps> = {
  component: MenuComponent,
  title: 'Hexa UI Components/Menu',
  ...withDesignControls<MenuProps & MenuStoryProps>({
    componentName: 'menu',
    meta: storySettings
  })
}
export default meta

export const Menu: StoryObj<MenuProps> = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: true
  }
}

export const WithoutLogo: StoryObj<MenuProps & MenuStoryProps> = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: true,
    showLogo: false
  }
}

export { WithPanel } from './WithPanel'

export const MinimizerBottom: StoryObj<MenuProps & MenuStoryProps> = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: true,
    showLogo: false,
    minimizerBottom: true,
    navUserItems: []
  }
}

export const Dark: StoryObj<MenuProps> = {
  render: MockMenuStory.bind({}),
  args: {
    applyAppTheme: false
  }
}
