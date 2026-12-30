import { Sidebar } from '@src/sidebar'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Submenu as SubmenuComponent } from '../Submenu'

import { mockedItems } from './mocks'
import styles from './SubmenuStories.module.scss'

const meta = {
  title: 'Screenshot Tests/Submenu',
  component: SubmenuComponent,
  tags: ['!autodocs']
} satisfies Meta<typeof SubmenuComponent>

export default meta

type Story = StoryObj<typeof SubmenuComponent>

export const InSidebar: Story = {
  render: (args) => (
    <Sidebar className={styles.submenuWrapper} title="Sidebar" visible>
      <SubmenuComponent {...args} items={mockedItems} />
    </Sidebar>
  ),
  args: {
    truncateText: false,
    collapseOnTextClick: true,
    elementBefore: 'Element before',
    elementAfter: 'Element after',
    defaultActiveKey: 'row-1-2',
    defaultExpandedKeys: ['row-3', 'row-4'],
    items: mockedItems
  }
}
