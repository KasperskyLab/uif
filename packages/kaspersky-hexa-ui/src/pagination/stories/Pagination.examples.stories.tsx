import { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { Pagination } from '../Pagination'
import { PaginationProps } from '../types'

import { paginationStorySettings, PaginationTemplate } from './Pagination.stories'

const meta: Meta<PaginationProps> = {
  title: 'Hexa UI Components/Pagination/Stories',
  component: Pagination,
  tags: ['!autodocs'],
  ...paginationStorySettings
}

export default meta

type Story = StoryObj<PaginationProps>

export const Basic: Story = {
  render: PaginationTemplate
}

export const Simple: Story = {
  render: PaginationTemplate,
  args: {
    simple: true
  }
}

export const HideOnSinglePage: Story = {
  render: PaginationTemplate,
  args: {
    total: 5,
    hideOnSinglePage: true
  }
}

export const WithSizeChanger: Story = {
  render: PaginationTemplate,
  args: {
    showSizeChanger: true
  }
}

export const WithJumper: Story = {
  render: PaginationTemplate,
  args: {
    jumper: true,
    showSizeChanger: true
  }
}

export const Disabled: Story = {
  render: PaginationTemplate,
  args: {
    showSizeChanger: true,
    disabled: true
  }
}
