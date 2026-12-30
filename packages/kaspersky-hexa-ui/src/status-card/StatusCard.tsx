import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { Button } from '@src/button'
import { Space } from '@src/space'
import { H5, Text } from '@src/typography'
import cn from 'classnames'
import React, { FC } from 'react'

import styles from './StatusCard.module.scss'
import { StatusCardImage } from './StatusCardImage'
import { StatusCardProps } from './types'

export const StatusCard: FC<StatusCardProps> = ({
  mode = 'critical',
  size = 'medium',
  title,
  image = true,
  description,
  children,
  actions,
  iconVariant = 'default',
  width,
  theme,
  ...rawProps
}) => {
  const { testAttributes, ...rest } = useTestAttribute(rawProps)

  return (
    <div
      className={getClassNameWithTheme(
        cn(
          styles.statusCard,
          styles[mode],
          styles[size],
          { [styles.shield]: iconVariant === 'shield' }
        ),
        theme
      )}
      style={{ '--status-card-width': width ? `${width}px` : '100%' }}
      {...testAttributes}
      {...rest}
    >
      {image && <StatusCardImage mode={mode} iconVariant={iconVariant} testAttributes={testAttributes} />}
      <Space gap={8} direction="vertical" align="start">
        <Space gap={4} align="start" justify="space-between" width="100%" wrap="nowrap">
          <Space gap={4} direction="vertical" align="start" width="unset" style={{ paddingTop: '4px' }}>
            {title && <H5>{title}</H5>}
            {description && <Text type="BTR3">{description}</Text>}
          </Space>
          {actions && (
            <Space gap={8} align="start" width="unset" wrap="nowrap">
              {actions.map((actionProps, index) => <Button key={index} mode="secondary" {...actionProps} />)}
            </Space>
          )}
        </Space>
        {children}
      </Space>
    </div>
  )
}
