import { ConfigProvider } from '@design-system/context'
import { ServicesNav } from '@src/menu'
import { AppLogo } from '@src/menu/stories/AppLogo'
import { navUserItems } from '@src/menu/stories/menu-items'
import { getNotificationsIcon } from '@src/menu/stories/Notifications'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'

import { Help, UserGroup } from '@kaspersky/hexa-ui-icons/16'

import { Menu } from '../Menu'
import { MenuProps } from '../types'

const menuItemClickHandler = jest.fn()

const navItems = [
  {
    state: 'users-and-roles',
    weight: 400,
    key: 'Users & roles',
    iconClass: 'usersRoles',
    icon: UserGroup,
    itemClass: 'js-tutorial-welcome-step-13-selector',
    klId: 'navigation.main.usersAndRoles',
    isRoot: true,
    isNew: true,
    items: [{
      state: 'users',
      weight: 100,
      key: 'Users & groups',
      itemClass: null,
      klId: 'navigation.users-and-roles.users',
      onClick: menuItemClickHandler
    }, {
      state: 'roles',
      weight: 200,
      key: 'Roles',
      itemClass: null,
      klId: 'navigation.users-and-roles.roles',
      onClick: menuItemClickHandler
    }]
  }
]

const defaultProps = {
  'kl-id': 'menu-test-id',
  collapsed: false,
  navItems,
  navUserItems
}

const getMenu = () => screen.getByTestId('menu-test-id')
const getItem = (klId: string) => screen.getByTestId(klId)

const MenuComponent = (props: MenuProps) => (
  <ConfigProvider>
    <Menu {...defaultProps} {...props} >
      <ServicesNav>
        {getNotificationsIcon(true)}
        <Help className="item" role="button" onClick={() => alert('open online help')} />
      </ServicesNav>
      <AppLogo />
    </Menu>
  </ConfigProvider>
)

describe('Menu', () => {
  test('should render', () => {
    render(<MenuComponent />)
    expect(getMenu()).toBeInTheDocument()
  })

  test('should receive qa props', () => {
    const { container } = render(<MenuComponent kl-id="kl-id" data-testid="test-id" />)

    expect(container.querySelector('[kl-id="kl-id"]')).toBeInTheDocument()
    expect(container.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  it('should render menu item', () => {
    render(<MenuComponent />)
    expect(getItem('navigation.main.usersAndRoles')).toBeInTheDocument()
  })

  it('should show user status tooltip', async () => {
    const baseDom = render(<MenuComponent collapsed={true} />)

    expect(
      baseDom.queryByText('Unavailable')
    ).toBeNull()

    fireEvent.mouseOver(baseDom.getByTestId('userIconStatus'))

    expect(
      await baseDom.findByText('Unavailable')
    ).toBeInTheDocument()
  })

  test('should call onClick when clicked menu item', async () => {
    render(<MenuComponent />)
    expect(getItem('navigation.users-and-roles.users')).toBeInTheDocument()

    await act(async () => { await userEvent.click(getItem('navigation.users-and-roles.users')) })
    expect(menuItemClickHandler).toHaveBeenCalledTimes(1)
  })

  describe('popup in minimized menu', () => {
    const isPopupExpanded = (klId: string) => {
      return getItem(klId).closest('.uif-nav-item')!.classList.contains('popup-expanded')
    }

    test('should close popup on outside click so it can be reopened', async () => {
      render(<MenuComponent collapsed />)
      const item = getItem('navigation.main.usersAndRoles')

      await act(async () => { await userEvent.click(item) })
      fireEvent.click(document.body)
      expect(isPopupExpanded('navigation.main.usersAndRoles')).toBe(false)

      await act(async () => { await userEvent.click(item) })
      expect(isPopupExpanded('navigation.main.usersAndRoles')).toBe(true)
    })
  })
})
