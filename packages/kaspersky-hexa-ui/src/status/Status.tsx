import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { Indicator } from '@src/indicator'
import cn from 'classnames'
import React, { FC } from 'react'

import { Group } from '../helpers/Group'

import styles from './Status.module.scss'
import { StatusProps, StatusVarians } from './types'

export const Status: FC<StatusProps> & StatusVarians = ({
  icon,
  label,
  mode = 'default',
  theme,
  className,
  ...rest
}: StatusProps): JSX.Element => {
  const { testAttributes } = useTestAttribute(rest)
  const hasElement = icon || mode !== 'default'

  return (
    <span
      className={getClassNameWithTheme(
        cn('kl6-status', styles[mode], className),
        theme
      )}
      {...testAttributes}
    >
      {hasElement && (
        <span className={styles.element}>
          {icon || (mode !== 'default' && <Indicator mode={mode} />)}
        </span>
      )}
      {label}
    </span>
  )
}

Status.Group = props => <Group<StatusProps> Component={Status} orientation="vertical" {...props} />
Status.Group.displayName = 'StatusGroup'
