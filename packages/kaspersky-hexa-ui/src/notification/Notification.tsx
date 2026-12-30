import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { FC } from 'react'

import styles from './Notification.module.scss'
import { defaultContainerId } from './NotificationService'
import { NotificationContainerProps } from './types'

export const Notification: FC<NotificationContainerProps> = ({ id = defaultContainerId, noIcon, ...rawProps }) => {
  const { testAttributes, ...props } = useTestAttribute(rawProps)

  return (
    <div
      id={id}
      className={cn('hexa-ui-notification', noIcon && styles.noIcon)}
      {...testAttributes}
      {...props}
    />
  )
}

Notification.displayName = 'Notification'
