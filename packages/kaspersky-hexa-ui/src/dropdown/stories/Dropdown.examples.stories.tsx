import { PopupConfigProvider } from '@helpers/components/PopupConfigProvider'
import { ContentContainer, ScrollableContainer } from '@sb/components/ScrollableContainer'
import { StoryColumn } from '@sb/StoryComponents'
import { Button } from '@src/button'
import { SegmentedButton, SegmentedButtonOption } from '@src/segmented-button'
import { Space } from '@src/space'
import { Meta, StoryObj } from '@storybook/react'
import React, { CSSProperties, useRef, useState } from 'react'

import { Plus } from '@kaspersky/hexa-ui-icons/16'

import { Dropdown } from '../Dropdown'
import { DropdownItemProps, DropdownProps } from '../types'

import { dropdownStorySettings } from './Dropdown.stories'
import { componentsOverlay, defaultDropdownOverlay } from './dropdownStoryFixtures'

const viewItems: SegmentedButtonOption[] = [
  { text: 'custom item', value: 'custom' },
  { text: 'action item', value: 'action' },
  { text: 'submenu item', value: 'submenu' }
]

const commonSticky = {
  testId: 'sticky-item',
  sticky: true
}

const stickyItems: Record<string, DropdownItemProps> = {
  custom: {
    ...commonSticky,
    children: 'Custom sticky element'
  },
  action: {
    ...commonSticky,
    type: 'action',
    children: <Space key="action-sticky-space" gap="dependent"><Plus /> Action sticky element</Space>
  },
  submenu: {
    ...commonSticky,
    type: 'submenu',
    title: 'Submenu sticky element',
    children: [{ children: 'Submenu item' }]
  }
}

const meta: Meta<typeof Dropdown> = {
  title: 'Hexa UI Components/Dropdown/Stories',
  component: Dropdown,
  tags: ['!autodocs', 'skip-visual'],
  ...dropdownStorySettings
}

export default meta

type Story = StoryObj<DropdownProps>

export const Overlay: Story = {
  render: (args: DropdownProps) => (
    <StoryColumn>
      <Dropdown {...args}>
        <Button>Json overlay</Button>
      </Dropdown>
      <Dropdown
        {...args}
        overlay={componentsOverlay()}
      >
        <Button>Components overlay</Button>
      </Dropdown>
    </StoryColumn>
  ),
  args: {
    overlay: defaultDropdownOverlay,
    trigger: ['click']
  }
}

export const WithinScrollableContainer: Story = {
  render: (args: DropdownProps) => (
    <ScrollableContainer>
      <ContentContainer>
        <Dropdown {...args} getPopupContainer={trigger => trigger.parentElement as HTMLElement} />
      </ContentContainer>
    </ScrollableContainer>
  ),
  args: {
    overlay: defaultDropdownOverlay,
    children: <Button>Click me and scroll my container</Button>,
    trigger: ['click']
  }
}

export const WithStickyHeaderAndFooter: Story = {
  render: (args: DropdownProps) => {
    const [view, setView] = useState<string[]>(['custom'])

    return (
      <StoryColumn>
        <SegmentedButton items={viewItems} value={view} onChange={setView} />
        <Dropdown {...args} header={stickyItems[view[0]]} footer={stickyItems[view[0]]}>
          <Button>Sticky header and footer</Button>
        </Dropdown>
      </StoryColumn>
    )
  },
  args: {
    overlay: defaultDropdownOverlay,
    popupMaxHeight: 250,
    trigger: ['click']
  }
}

export const CustomPopupContainer: Story = {
  render: (args: DropdownProps) => {
    const containerRef = useRef<HTMLDivElement | null>(null)

    const containerStyle: CSSProperties = {
      padding: '20px',
      border: '1px solid green'
    }

    const hiddenContainer: CSSProperties = {
      overflow: 'hidden',
      height: '50px',
      border: '1px solid gray'
    }

    return (
      <PopupConfigProvider getPopupContainer={() => containerRef.current!}>
        <div style={containerStyle} ref={containerRef}>
          <span>popup container</span>
          <div style={hiddenContainer}>
            <Dropdown {...args} />
            <span>overflow: hidden</span>
          </div>
        </div>
      </PopupConfigProvider>
    )
  },
  args: {
    overlay: defaultDropdownOverlay,
    children: <Button>Click</Button>,
    trigger: ['click']
  }
}
