import cn from 'classnames'
import React, { HTMLAttributes } from 'react'

import styles from './Nav.module.scss'

export const NavDivider = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={cn(styles.divider, className)} />
)
