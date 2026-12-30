import cn from 'classnames'
import React from 'react'

import { ItemDivider, NavItemProps } from './types'
import { NavDivider } from './wrappers'

export const NavCaptionItem = ({
  data: { key, itemDivider, isRoot },
  className
}: NavItemProps) => (
  <>
    {itemDivider === ItemDivider.Before && <NavDivider />}
    <div className={cn(className, 'uif-nav-caption', { 'caption-root': isRoot })}>{key}</div>
    {itemDivider === ItemDivider.After && <NavDivider />}
  </>
)
