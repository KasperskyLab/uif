import { useBodyDirection } from '@helpers/bodyDirection'
import useEscapeToClose from '@helpers/hooks/useCloseOnEscape'
import { getChildTestAttr, useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { hasOpenModal } from '@helpers/openModals'
import DrawerDefault from 'antd/es/drawer'
import cn from 'classnames'
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState
} from 'react'

import SidebarHeader from './components/SidebarHeader'
import { SidebarPortal } from './components/SidebarPortal'
import { usePageScrollLock } from './components/usePageScrollLock'
import { SidebarProps } from './types'

const Drawer = DrawerDefault as unknown as React.FC<
  React.ComponentProps<typeof DrawerDefault> & { children?: React.ReactNode }
>

const sidebarWidthConfig = {
  large: 1200,
  medium: 800,
  small: 640,
  extraSmall: 480
}

export const DEFAULT_SIDEBAR_Z_INDEX = 1000

export interface SidebarHandle {
  reassignTopmostSidebar: () => void
}

let openSidebars = 0
let nextLayer = 0

export const takeSidebarLayer = (): number => {
  const layer = nextLayer

  openSidebars += 1
  nextLayer += 1

  return layer
}

export const releaseSidebarLayer = () => {
  openSidebars = Math.max(0, openSidebars - 1)
  if (!openSidebars) nextLayer = 0
}

export const getTopmostSidebarZIndex = (): number => {
  if (!openSidebars) return 0
  return DEFAULT_SIDEBAR_Z_INDEX + nextLayer
}

export const Sidebar = forwardRef<SidebarHandle, SidebarProps>(({
  title,
  className,
  size = 'medium',
  mask = true,
  visible = false,
  zIndex = DEFAULT_SIDEBAR_Z_INDEX,
  flex = false,
  onClose,
  headerActions = null,
  subtitle,
  titlePrefix,
  titlePostfix,
  children,
  subHeader,
  hideHeaderBorder,
  destroyOnClose,
  truncateTitle,
  footerLeft,
  footerRight,
  noPaddingContent,
  titleLineClamp,
  closeTestId,
  afterVisibleChange,
  getContainer,
  ...props
}, ref) => {
  const { testAttributes, ...rest } = useTestAttribute(props)

  const contentRef = React.useRef<HTMLDivElement>(null)
  const [key, setKey] = useState(Math.random())
  const [open, setOpen] = useState(false)
  const [layer, setLayer] = useState(0)
  const [everVisible, setEverVisible] = useState(visible)

  useEffect(() => {
    if (!visible) return

    setLayer(takeSidebarLayer())
    return releaseSidebarLayer
  }, [visible])

  // A sidebar without a mask does not cover the page, so it has no claim on its scroll.
  usePageScrollLock(visible && !!mask)

  const { isRtl } = useBodyDirection()

  const isTopmost = React.useCallback(() => {
    const wrapper = contentRef.current?.closest('.ant-drawer')?.parentElement
    return !!wrapper && wrapper.classList.contains('antd-sidebar-wrapper_last')
  }, [])

  const reassignTopmostSidebar = React.useCallback(
    () => {
      if (!visible) return

      const openDrawers = Array.from(document.querySelectorAll('.antd-sidebar-wrapper .ant-drawer-open'))
      if (openDrawers.length <= 1) return

      document
        .querySelectorAll('.antd-sidebar-wrapper_last')
        .forEach((el) => el.classList.remove('antd-sidebar-wrapper_last'))

      // предпоследний сайдбар (который станет последним после закрытия текущего)
      // получает класс _last для правильного отображения подложки
      const previousDrawer = openDrawers[openDrawers.length - 2]
      previousDrawer?.parentElement?.classList.add('antd-sidebar-wrapper_last')
    },
    [visible]
  )

  useImperativeHandle(ref, () => ({ reassignTopmostSidebar }))

  const handleClose = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement | HTMLButtonElement>) => {
      if (e.type === 'keydown' && hasOpenModal()) return

      reassignTopmostSidebar()
      onClose?.(e)
    },
    [reassignTopmostSidebar, onClose]
  )

  useEscapeToClose({
    visible,
    onClose: handleClose,
    isTopmost
  })

  useEffect(() => {
    if (visible) {
      document
        .querySelectorAll('.antd-sidebar-wrapper_last')
        .forEach((drawer) => {
          drawer.classList.remove('antd-sidebar-wrapper_last')
        })

      if (!contentRef.current) return
      const wrapper = contentRef.current?.closest('.ant-drawer')
        ?.parentNode as HTMLDivElement
      wrapper.classList.add('antd-sidebar-wrapper_last')
    }
  }, [visible])

  const handleVisibleChange = React.useCallback(
    (visible: boolean) => {
      const wrapper = contentRef.current?.closest('.ant-drawer')
        ?.parentNode as HTMLDivElement
      if (visible) {
        wrapper.classList.add('antd-sidebar-wrapper')
      }

      setOpen(visible)
    },
    []
  )

  useEffect(() => {
    if (destroyOnClose && !visible && !open) {
      setKey(Math.random())
    }
  }, [destroyOnClose, open, visible])

  const sidebarWidth = flex ? 'calc(100% - 40px)' : sidebarWidthConfig[size]

  // rc-drawer mounts lazily only while it owns the portal: rc-util's PortalWrapper
  // renders nothing until the first open. Our default body portal and an explicit
  // getContainer={false} take rc-drawer's inline branch instead — and that one mounts
  // unconditionally, so every sidebar on the page would build its content without ever
  // being opened. Holding the subtree back until the first open keeps the behaviour antd had.
  if (visible && !everVisible) setEverVisible(true)
  if (!everVisible) return null

  const SidebarContainer = getContainer === false ? React.Fragment : SidebarPortal

  return (
    <SidebarContainer>
      <Drawer
        className={cn(className, 'hexa-ui-sidebar', { 'no-padding': noPaddingContent })}
        key={key}
        maskStyle={{
          backgroundColor: 'var(--overlay--bg)',
          animation: 'none',
          transition: 'none'
        }}
        drawerStyle={{ backgroundColor: 'var(--bg--neutral--level_0)' }}
        afterVisibleChange={(visible) => {
          handleVisibleChange(visible)
          afterVisibleChange?.(visible)
        }}
        destroyOnClose={destroyOnClose}
        title={(
          <SidebarHeader
            title={title}
            subtitle={subtitle}
            prefix={titlePrefix}
            postfix={titlePostfix}
            headerActions={headerActions}
            onClose={handleClose}
            subHeader={subHeader}
            hideBorder={hideHeaderBorder}
            truncateTitle={truncateTitle}
            lineClamp={titleLineClamp}
            closeTestId={closeTestId}
          />
        )}
        closeIcon={null}
        width={sidebarWidth}
        onClose={handleClose}
        closable={false}
        keyboard={true}
        mask={mask}
        maskClosable={true}
        placement={isRtl ? 'left' : 'right'}
        visible={visible}
        zIndex={visible ? zIndex + layer : zIndex}
        push={false}
        footer={
          (footerLeft || footerRight)
            ? (
                <div>
                  {footerLeft && (
                    <div className="antd-sidebar-footer-left">
                      {footerLeft}
                    </div>
                  )}
                  {footerRight && (
                    <div className="antd-sidebar-footer-right">
                      {footerRight}
                    </div>
                  )}
                </div>
              )
            : undefined
        }
        {...testAttributes}
        {...rest}
        getContainer={getContainer ?? false}
      >
        <div className="antd-sidebar-content" ref={contentRef} {...getChildTestAttr('sidebar-content', testAttributes)}>
          {children}
        </div>
      </Drawer>
    </SidebarContainer>
  )
})

Sidebar.displayName = 'Sidebar'
