import { Button } from '@src/button'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Popover } from '../../Popover'
import { defaultArgs } from '../Popover.controls'

const meta: Meta<typeof Popover> = {
  title: 'Screenshot Tests/Popover',
  component: Popover,
  tags: ['!autodocs', '!manifest'],
  args: {
    ...defaultArgs,
    defaultVisible: true
  },
  parameters: {
    controls: { include: [] }
  }
}

export default meta

type Story = StoryObj<typeof Popover>

export const Opened: Story = {
  render: ({ children, ...args }) => (
    <div style={{ padding: 120 }}>
      <Popover {...args}>
        <Button>{children}</Button>
      </Popover>
    </div>
  )
}