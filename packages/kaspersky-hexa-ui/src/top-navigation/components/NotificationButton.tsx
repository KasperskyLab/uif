import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { TestingProps } from '@helpers/typesHelpers'
import { Badge, BadgeProps } from '@src/badge'
import { Button } from '@src/button'
import { Indicator } from '@src/indicator'
import cn from 'classnames'
import React from 'react'

import { Bell } from '@kaspersky/hexa-ui-icons/16'

import styles from '../TopNavigation.module.scss'

export type NotificationButtonConfigProps = Pick<BadgeProps, 'count' | 'overflowCount'> & {
  /** On click handler for notification button */
  onClick?: (...args: any) => void
}

type NotificationButtonProps = {
  /** Whether to show red indicator on notification button */
  indicator?: boolean
} & NotificationButtonConfigProps & TestingProps

export const NotificationButton = (props: NotificationButtonProps): JSX.Element => {
  const { count, overflowCount, indicator, onClick, testAttributes, ...rest } = useTestAttribute(props)

  return (
    <div className={cn(styles.notificationButton)} {...testAttributes} {...rest}>
      <Button mode="secondary" iconBefore={<Bell />} onClick={onClick} />
      {count
        ? <Badge mode="critical" count={count} overflowCount={overflowCount} />
        : (indicator && <Indicator className={styles.notificationIndicator} mode="critical" />)}
    </div>
  )
}
