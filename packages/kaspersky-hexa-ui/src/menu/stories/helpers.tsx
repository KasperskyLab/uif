import { Button } from '@src/button'
import { ServicesNav } from '@src/menu'
import { getStatusIcon } from '@src/menu/NavUserItem'
import { Notification } from '@src/notification'
import { Space } from '@src/space'
import AntLayout from 'antd/es/layout'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

import {
  AppUpdate,
  BookmarkOutline,
  BookmarkSolid,
  Help,
  Moon
} from '@kaspersky/hexa-ui-icons/16'

import { Hamburger, Menu as MenuComponent } from '../Menu'
import { MenuProps, UserStatus } from '../types'

import { AppLogo } from './AppLogo'
import { clickHandler } from './CustomItem'
import { beforeItems, favItems, navItems } from './menu-items'
import { getNotificationsIcon } from './Notifications'

export type MenuStoryProps = {
  showLogo?: boolean,
  rtl?: boolean
}

const RootLayout = styled(AntLayout)`
  height: 100vh;
  background: transparent;
  padding: 0;
  margin: -8px;
`

const Section = styled(Space)`
  padding: 16px;
`

export const MockMenuStory = ({ rtl, ...args }: MenuProps & MenuStoryProps) => {
  const [collapsed, setCollapsed] = useState(args.collapsed ?? false)
  const [menuNavState, setMenuNavState] = useState(navItems)
  const [userMenuState, setUserMenuState] = useState(args.navUserItems)
  const [isAdded, setIsAdded] = useState(false)

  const addMenuItem = () => {
    setMenuNavState([{
      state: 'new',
      weight: 100,
      key: 'New item',
      icon: AppUpdate,
      klId: 'navigation.main.newItem',
      items: [],
      isRoot: true,
      onClick: () => clickHandler('New item')
    }, ...menuNavState.filter(item => item.state !== 'new')])
    setIsAdded(true)
  }

  const removeMenuItem = () => {
    setMenuNavState([...menuNavState.filter(item => item.state !== 'new')])
    setIsAdded(false)
  }

  const toggleUser = () => {
    userMenuState && setUserMenuState([...userMenuState.map((item) => {
      if (item.state === 'user') {
        if (item.userProps?.role !== 'Administrator') {
          item.userProps = {
            role: 'Administrator',
            name: 'Leonardo'
          }
        } else {
          item.userProps = {
            role: 'Operator',
            name: 'Raphael'
          }
        }
      }
      return item
    })])
    setIsAdded(false)
  }

  const changeUserStatus = (status?: UserStatus) => {
    userMenuState && setUserMenuState([...userMenuState.map((item) => {
      if (item.state === 'user' && item.userProps) {
        if (status) {
          item.userProps && (item.userProps.status = status)
        } else {
          switch (item.userProps?.status) {
            case 'available':
              item.userProps.status = 'unavailable'
              break
            case 'unavailable':
              item.userProps.status = undefined
              break
            case undefined:
              item.userProps.status = 'available'
              break
          }
        }
      }
      return item
    })])
  }

  useEffect(() => {
    if (userMenuState?.[0]?.items?.[0].key !== 'Availability') {
      userMenuState?.[0]?.items?.unshift(
        {
          key: 'Availability',
          isCaption: true
        },
        {
          key: 'Available',
          icon: getStatusIcon('available', 'dark'),
          onClick: () => changeUserStatus('available')
        },
        {
          key: 'Unavailable',
          icon: getStatusIcon('unavailable', 'dark'),
          onClick: () => changeUserStatus('unavailable')
        }
      )
      userMenuState && setUserMenuState([...userMenuState])
    }
  }, [])

  return (
    <RootLayout dir={rtl ? 'rtl' : undefined}>
      <MenuComponent
        {...args}
        collapsed={collapsed}
        beforeItems={beforeItems}
        favItems={favItems}
        navItems={menuNavState}
        navUserItems={userMenuState}
        pinIcon={<BookmarkOutline />}
        unpinIcon={<BookmarkSolid />}
      >
        {!args.minimizerBottom && (
          <ServicesNav>
            <Hamburger
              className="item left"
              role="button"
              name="hamburger"
              collapsed={collapsed}
              onClick={() => setCollapsed(prevSate => !prevSate)}
            />
            {getNotificationsIcon(true)}
            <Moon className="item" role="button" onClick={() => clickHandler('change theme')} />
            <Help className="item" role="button" onClick={() => clickHandler('open online help')} />
          </ServicesNav>
        )}
        {args.showLogo && <AppLogo />}
      </MenuComponent>
      <Section gap={10} align="auto" direction="vertical">
        <Notification />
        <Space gap={10} justify="space-between">
          <Button onClick={addMenuItem} disabled={isAdded}>Add new menu item</Button>
          <Button onClick={removeMenuItem} disabled={!isAdded}>Remove new menu item</Button>
        </Space>
        <Space gap={10} justify="space-between">
          <Button onClick={toggleUser}>Toggle user</Button>
          <Button onClick={() => changeUserStatus()}>
            Change user status: {userMenuState && userMenuState.find((item) => item.state === 'user')?.userProps?.status || 'unset'}
          </Button>
        </Space>
      </Section>
    </RootLayout>
  )
}
