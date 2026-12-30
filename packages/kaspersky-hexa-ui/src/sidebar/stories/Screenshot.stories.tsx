import { Badge } from '@src/badge'
import { Button } from '@src/button'
import { Toolbar } from '@src/toolbar'
import { getItemsLeft, getItemsRight } from '@src/toolbar/stories/Toolbar.stories'
import { Text } from '@src/typography'
import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Star } from '@kaspersky/hexa-ui-icons/24'

import { StyledBorder, SubHeaderWrapper } from '../components/SidebarHeader'
import { Sidebar } from '../Sidebar'
import { SidebarProps } from '../types'

const SidebarHeader = () => (
  <SubHeaderWrapper paddingBottom>
    <Toolbar left={getItemsLeft()} right={getItemsRight()} />
  </SubHeaderWrapper>
)

const ScreenshotSidebar = (props: SidebarProps) => (
  <Sidebar {...props} visible={true}>
    {props.children || <Text>Content</Text>}
  </Sidebar>
)

const meta: Meta<SidebarProps> = {
  title: 'Screenshot Tests/Sidebar',
  component: ScreenshotSidebar,
  tags: ['!autodocs', '!manifest'],
  parameters: {
    controls: { include: [] }
  }
}

export default meta

export const LongTitleWithFooter: StoryObj<SidebarProps> = {
  name: 'Sidebar with long title and footer',
  args: {
    title: 'I am a long sidebar title. You can configure my behavior via \'titleLineClamp\' prop. If the value is 1, the text is truncated as usual. The value of this prop determines the number of lines that are not truncated.',
    subtitle: 'Sidebar subtitle',
    truncateTitle: true,
    titleLineClamp: 2,
    titlePostfix: <div><Badge count={10} /></div>,
    titlePrefix: <Star />,
    footerLeft: (
      <>
        <Button mode="primary">Save</Button>
        <Button mode="secondary">Cancel</Button>
      </>
    ),
    footerRight: <Button mode="dangerFilled">Action</Button>
  },
  render: (args) => <ScreenshotSidebar {...args} />
}

export const FixedElements: StoryObj<SidebarProps> = {
  name: 'Sidebar with fixed elements',
  args: {
    title: 'Sidebar',
    subHeader: (
      <>
        <SidebarHeader />
        <StyledBorder />
      </>
    ),
    children: (
      <div>
        <p style={{ height: '200vh' }}>Scrollable content</p>
      </div>
    )
  },
  render: (args) => <ScreenshotSidebar {...args} />
}
