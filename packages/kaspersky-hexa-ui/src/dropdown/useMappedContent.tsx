import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { Loader } from '@src/loader'
import cn from 'classnames'
import React, { ReactNode, useMemo } from 'react'
import { v4 as uuid } from 'uuid'

import { DropdownItem } from './DropdownItem'
import { DropdownItemInner } from './DropdownItemInner'
import styles from './styles/Dropdown.module.scss'
import {
  DropdownItemProps,
  DropdownItemToggleProps,
  DropdownProps,
  DropdownStickyProp
} from './types'
import {
  DropdownDivider,
  DropdownGroup,
  DropdownInnerActions,
  DropdownMenu,
  DropdownStickyGroup,
  DropdownSubmenu,
  DropdownToggle
} from './wrappers'

const mapOverlay = (items: DropdownItemProps[], overlayClassName?: string, nested = false) => {
  return (
    items.map(({
      key = uuid(),
      type,
      disabled,
      title,
      description,
      tooltip,
      icon,
      componentsAfter,
      componentsBefore,
      selected,
      interactive,
      children,
      ...props
    }: DropdownItemProps): ReactNode | ReactNode[] => {
      const { testAttributes, ...rest } = useTestAttribute(props)
      const nestedProps = nested ? { eventKey: String(key) } : {}
      switch (type) {
        case 'submenu':
          return (
            <DropdownSubmenu
              key={key}
              {...nestedProps}
              title={(
                <DropdownItemInner
                  description={description}
                  tooltip={tooltip}
                  componentsBefore={componentsBefore}
                  componentsAfter={componentsAfter}
                  icon={icon}
                >
                  {title}
                </DropdownItemInner>
              )}
              popupOffset={[4, -4]}
              popupClassName={overlayClassName}
              disabled={disabled}
              className={rest.className}
              {...testAttributes}
            >
              {mapOverlay(children as DropdownItemProps[], overlayClassName, nested)}
            </DropdownSubmenu>
          )
        case 'group':
          return (
            <React.Fragment key={key}>
              <DropdownGroup data-dropdown-item-group>{title}</DropdownGroup>
              {mapOverlay(children as DropdownItemProps[], overlayClassName, nested)}
            </React.Fragment>
          )
        case 'divider':
          return <DropdownDivider key={key} />
        case 'innerActions':
          return (
            <DropdownInnerActions key={key} className={rest.className} {...testAttributes}>
              {children as ReactNode}
            </DropdownInnerActions>
          )
        case 'toggle':
          return (
            <DropdownToggle
              {...props as DropdownItemToggleProps}
              disabled={disabled}
              tooltip={tooltip}
            >
              {children}
            </DropdownToggle>
          )
        default:
          return (
            <DropdownItem
              key={key}
              {...nestedProps}
              disabled={disabled}
              componentsBefore={componentsBefore}
              componentsAfter={componentsAfter}
              description={description}
              tooltip={tooltip}
              icon={icon}
              {...rest}
              {...testAttributes}
              className={cn(rest.className, {
                [styles.dropdownItemAction]: type === 'action',
                [styles.dropdownItemCustom]: typeof children !== 'string' && !interactive?.baseStyles,
                'ant-dropdown-menu-item-selected': selected
              })}
            >
              {children}
            </DropdownItem>
          )
      }
    })
  )
}

const getStickyItem = (item: DropdownStickyProp | undefined, className: string, key: string) => {
  if (!item) return {}

  if ('items' in item) {
    if (!item.items.length) return {}

    const { sticky, items } = item

    const node = (
      <DropdownStickyGroup key={key} className={cn(styles.dropdownStickyGroup, { [className]: sticky })}>
        {mapOverlay(items, undefined, true)}
      </DropdownStickyGroup>
    )

    return sticky
      ? { fixed: node }
      : { scroll: node }
  }

  const { sticky, ...itemWithoutSticky } = item

  const node = mapOverlay([{ ...itemWithoutSticky, className: cn(item.className, { [className]: sticky }) }])

  return sticky
    ? { fixed: node }
    : { scroll: node }
}

export const useMappedContent = ({
  overlay,
  loading,
  testId,
  klId,
  overlayClassName,
  onOverlaySelect,
  selectedItemsKeys,
  defaultOpenKeys,
  header,
  footer,
  ...rest
}: DropdownProps) => {
  const content = useMemo(() => {
    if (Array.isArray(overlay)) {
      const headerItem = getStickyItem(header, styles.dropdownItemStickyHeader, 'dropdown-header')
      const footerItem = getStickyItem(footer, styles.dropdownItemStickyFooter, 'dropdown-footer')

      const menuProps = {
        triggerSubMenuAction: 'click' as const,
        onSelect: onOverlaySelect,
        selectedKeys: selectedItemsKeys,
        defaultOpenKeys
      }

      return (
        <div className={styles.dropdownContent}>
          {!loading && headerItem.fixed && (
            <DropdownMenu {...menuProps}>
              {headerItem.fixed}
            </DropdownMenu>
          )}
          <DropdownMenu
            data-testid={testId}
            kl-id={klId}
            className={cn(
              styles.dropdownScrollableArea,
              {
                [styles.dropdownLoading]: loading,
                [styles.hasFixedHeader]: !!headerItem.fixed,
                [styles.hasFixedFooter]: !!footerItem.fixed
              }
            )}
            {...menuProps}
          >
            {
              loading
                ? <Loader size="medium" />
                : [headerItem.scroll, mapOverlay(overlay, overlayClassName), footerItem.scroll]
            }
          </DropdownMenu>
          {!loading && footerItem.fixed && (
            <DropdownMenu {...menuProps}>
              {footerItem.fixed}
            </DropdownMenu>
          )}
        </div>
      )
    } else if (typeof overlay === 'function') {
      return React.cloneElement(overlay(), { onSelect: onOverlaySelect })
    } else {
      return React.cloneElement(overlay, { onSelect: onOverlaySelect })
    }
  }, [overlay, loading, klId, testId, overlayClassName, onOverlaySelect, selectedItemsKeys, defaultOpenKeys, footer, header])

  return { overlay: content, overlayClassName, ...rest }
}
