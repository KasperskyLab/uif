import { Button } from '@src/button'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Dropdown } from '../Dropdown'
import { DropdownProps } from '../types'

import { componentsOverlay, defaultDropdownOverlay } from './dropdownStoryFixtures'

const meta: Meta<DropdownProps> = {
  title: 'Screenshot Tests/Dropdown',
  component: Dropdown,
  tags: ['!autodocs', '!manifest'],
  parameters: {
    controls: { include: [] }
  }
}

export default meta

export const JsonOverlay: StoryObj<DropdownProps> = {
  name: 'JSON Overlay',
  args: {
    overlay: defaultDropdownOverlay,
    defaultOpenKeys: ['submenu-item', 'sub-submenu-item']
  },
  render: (args) => (
    <Dropdown {...args} visible>
      <Button>Open</Button>
    </Dropdown>
  )
}

export const ComponentsOverlay: StoryObj<DropdownProps> = {
  render: () => (
    <Dropdown
      visible
      overlay={componentsOverlay(['submenu-item', 'sub-submenu-item'])}
    >
      <Button>Open</Button>
    </Dropdown>
  )
}
