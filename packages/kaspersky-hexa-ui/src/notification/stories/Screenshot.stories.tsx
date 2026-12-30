import { ConfigProvider } from '@design-system/context'
import { GlobalStyle } from '@design-system/global-style'
import { ThemeKey } from '@design-system/types'
import { Meta, StoryObj } from '@storybook/react'
import React, { useEffect } from 'react'

import { Notification } from '../Notification'
import { notificationDestroy, openNotification } from '../NotificationService'
import { NotificationApiParams, NotificationMode, NotificationProps } from '../types'

const meta = {
  title: 'Screenshot Tests/Notification',
  component: Notification,
  tags: ['!autodocs']
} satisfies Meta<typeof Notification>

export default meta

type Story = StoryObj<typeof Notification>

const actionButton: NotificationProps['actionButton'] =
  { title: 'Go To', onClick: () => {} }

const openNotificationByMode = (mode: NotificationMode, params: NotificationApiParams) => {
  switch (mode) {
    case 'info':
      openNotification.info(params)
      break
    case 'success':
      openNotification.success(params)
      break
    case 'warning':
      openNotification.warning(params)
      break
    case 'error':
      openNotification.error(params)
      break
    case 'ai':
      openNotification.ai(params)
      break
  }
}

const openAllNotifications = () => {
  const withoutActionButton: NotificationApiParams = {
    description: 'Body text',
    duration: 0
  }
  const withActionButton: NotificationApiParams = {
    description: 'Body text',
    duration: 0,
    actionButton
  }

  openNotificationByMode('error', withActionButton)
  openNotificationByMode('error', withoutActionButton)

  openNotificationByMode('warning', withActionButton)
  openNotificationByMode('warning', withoutActionButton)

  openNotificationByMode('success', withActionButton)
  openNotificationByMode('success', withoutActionButton)

  openNotificationByMode('info', withActionButton)
  openNotificationByMode('info', withoutActionButton)

  openNotificationByMode('ai', withoutActionButton)
  openNotificationByMode('ai', withActionButton)
}

export const DefaultLight: Story = {
  render: () => {
    useEffect(() => {
      notificationDestroy()
      openAllNotifications()
    }, [])

    return <Notification />
  }
}

export const NoIconLight: Story = {
  render: () => {
    useEffect(() => {
      notificationDestroy()
      openAllNotifications()
    }, [])

    return <Notification noIcon />
  }
}

export const DefaultDark: Story = {
  render: () => {
    useEffect(() => {
      notificationDestroy()
      openAllNotifications()
    }, [])

    return (
      <ConfigProvider theme={ThemeKey.Dark}>
        <GlobalStyle />
        <Notification />
      </ConfigProvider>
    )
  }
}

export const NoIconDark: Story = {
  render: () => {
    useEffect(() => {
      notificationDestroy()
      openAllNotifications()
    }, [])

    return (
      <ConfigProvider theme={ThemeKey.Dark}>
        <GlobalStyle />
        <Notification noIcon />
      </ConfigProvider>
    )
  }
}
