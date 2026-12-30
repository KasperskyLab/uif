import { Submenu as SubmenuComponent } from '@src/submenu'
import cn from 'classnames'
import React, { HTMLAttributes } from 'react'

import styles from './SubmenuWrapper.module.scss'
import { MenuSubmenuProps } from './types'

export const MenuSubmenuWrapper = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={cn(styles.submenuWrapper, className)} />
)

export const SubmenuWrapper = ({ items, active }: MenuSubmenuProps) => {
  return (
    <MenuSubmenuWrapper className={cn({ 'submenu-active': active })}>
      {items.length && <SubmenuComponent items={items} className={styles.submenuNav} />}
    </MenuSubmenuWrapper>
  )
}
