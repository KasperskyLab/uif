import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { WizardPageProps, WizardModalProps, WizardSidebarProps } from '../types'
import { Wizard as WizardComponent } from '../Wizard'

const steps: WizardPageProps['steps'] = [
  { name: 'Шаг 1', description: 'Описание шага', render: () => <>Содержимое первого шага</> },
  { name: 'Шаг 2', render: () => <>Содержимое второго шага</> },
  { name: 'Шаг 3', render: () => <>Содержимое третьего шага</> }
]

const meta = {
  title: 'Screenshot Tests/Wizard',
  component: WizardComponent,
  tags: ['!autodocs', '!manifest'],
  parameters: {
    controls: { include: [] }
  }
} satisfies Meta<typeof WizardComponent>

export default meta

export const Modal: StoryObj<WizardModalProps> = {
  args: {
    steps,
    modal: { title: 'My title', visible: true }
  },
  render: (args) => <WizardComponent view="modal" {...args} />
}

export const Sidebar: StoryObj<WizardSidebarProps> = {
  args: {
    steps,
    sidebar: { title: 'Wizard in sidebar', visible: true }
  },
  render: (args) => <WizardComponent view="sidebar" {...args} />
}
