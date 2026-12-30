import cn from 'classnames'
import React, { HTMLAttributes } from 'react'

import styles from './ServicesNav.module.scss'

export const ServicesNav = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={cn(styles.servicesNav, className)} />
)
