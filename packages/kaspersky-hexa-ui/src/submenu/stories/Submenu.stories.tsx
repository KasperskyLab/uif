import { badges } from '@sb/badges'
import { buildStoryArgTypes, getControlsInclude } from '@sb/components/Documentation'
import { Button } from '@src/button'
import { Sidebar } from '@src/sidebar'
import { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'

import { Submenu as SubmenuComponent } from '../Submenu'
import { SubmenuProps } from '../types'

import { mockedItems } from './mocks'
import { defaultArgs, submenuPropPresentation } from './Submenu.controls'
import styles from './SubmenuStories.module.scss'

const meta = {
  title: 'Hexa UI Components/Submenu',
  component: SubmenuComponent,
  tags: ['!autodocs', 'skip-visual'],
  includeStories: ['Playground'],
  argTypes: buildStoryArgTypes(submenuPropPresentation),
  args: defaultArgs,
  parameters: {
    badges: [badges.stable, badges.reviewedByDesign]
  }
} satisfies Meta<SubmenuProps>

export default meta

type Story = StoryObj<SubmenuProps>

export const Playground: Story = {
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(submenuPropPresentation),
      sort: 'none'
    }
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open</Button>
        <Sidebar className={styles.submenuWrapper} title="Sidebar" visible={isOpen} onClose={() => setIsOpen(false)}>
          <SubmenuComponent {...args} items={mockedItems} />
        </Sidebar>
      </>
    )
  }
}
