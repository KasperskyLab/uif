import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import i18n from '@helpers/localization/i18n'
import { Badge } from '@src/badge'
import { Indicator } from '@src/indicator'
import { Space } from '@src/space'
import { Tooltip } from '@src/tooltip'
import { Text } from '@src/typography'
import AntdTabs from 'antd/es/tabs'
import cn from 'classnames'
import React, {
  Children,
  cloneElement,
  FC,
  isValidElement,
  ReactElement,
  ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import ResizeObserver from 'resize-observer-polyfill'

import { StatusInfoOutline } from '@kaspersky/hexa-ui-icons/16'

import { TabsContext } from './context'
import { useIntersection } from './hooks/useTabsIntersection'
import styles from './Tabs.module.scss'
import { TabsDropdown } from './TabsDropdown'
import {
  ComplexTabBarExtraContent,
  GroupTabsProps,
  GroupTabsVariants,
  TabPaneHeadProps,
  TabsProps,
  TabsVariants
} from './types'
import {
  extractChildrenFromFragment,
  extractTabPanes,
  GroupTabHeader
} from './utils'

export const TABS_GAP = 4

export const TabPaneHead: FC<TabPaneHeadProps> = ({
  text,
  infoTooltip,
  disabledTooltip,
  iconBefore,
  iconAfter,
  number,
  indicator,
  indicatorMode,
  overflowCount,
  ...rest
}: TabPaneHeadProps) => {
  const { testAttributes } = useContext(TabsContext)

  const tabPaneHead = (
    <Space {...rest} className={styles.tabPaneHead} gap="dependent" wrap="nowrap">
      {iconBefore && <div className={styles.tabPaneIcon}>{iconBefore}</div>}
      <Text type="BTM3" className={styles.tabPaneText}>{text}</Text>
      {iconAfter && <div className={styles.tabPaneIcon}>{iconAfter}</div>}
      {infoTooltip && (
        <Tooltip text={infoTooltip}>
          <StatusInfoOutline
            testId={`${testAttributes?.['data-testid'] ?? 'tabs'}-tab-info-icon`}
            klId={`${testAttributes?.['kl-id'] ?? 'tabs'}-tab-info-icon`}
          />
        </Tooltip>
      )}
      {number !== undefined && (<Badge count={number} showZero mode="neutral" overflowCount={overflowCount} />)}
      {indicator && (
        <Indicator mode={indicatorMode ?? 'critical'} testId={`${testAttributes?.['data-testid'] ?? 'tabs'}-tab-indicator`} />
      )}
    </Space>
  )

  return disabledTooltip
    ? (
        <Tooltip text={disabledTooltip} defaultAlign>
          {tabPaneHead}
        </Tooltip>
      )
    : tabPaneHead
}

export const GroupTabs: FC<GroupTabsProps> & GroupTabsVariants = ({ className, ...props }) => (
  <Tabs
    {...props}
    className={cn('group-tabs', className)}
    tabPosition="left"
  />
)

GroupTabs.TabPaneHeader = GroupTabHeader

export const Tabs: FC<TabsProps> & TabsVariants = ({
  tabPosition = 'top',
  destroyInactiveTabPane = false,
  children,
  activeKey,
  defaultActiveKey,
  onChange,
  className,
  tabBarExtraContent,
  padding = false,
  noMargin = false,
  theme,
  ...rest
}: TabsProps) => {
  const { testAttributes, ...props } = useTestAttribute(rest)

  const tabsRef = useRef<HTMLDivElement>(null)
  const extraContentRef = useRef<HTMLDivElement>(null)
  const activeTab = activeKey ?? defaultActiveKey ?? (children as ReactElement[])[0]?.key ?? ''
  const [activeTabKey, setActiveTabKey] = useState(activeTab)
  const [buttonMoreSize, setButtonMoreSize] = useState(0)
  const [recalculateIntersectionCounter, setRecalculateIntersectionCounter] = useState(0)
  const [containerWidth, setContainerWidth] = useState(0)

  const existingTabs: ReactElement[] = useMemo(
    () => {
      const result: ReactElement[] = []
      const noWrapper = extractChildrenFromFragment(children)
      Children.forEach(noWrapper, (child) => {
        if (isValidElement(child)) {
          result.push(child as ReactElement)
        }
      })
      return result
    },
    [children]
  )

  let extraContentWidthWithGap = 0
  if (extraContentRef.current) {
    extraContentWidthWithGap = extraContentRef.current.clientWidth + TABS_GAP
  }

  let lastFittingItemIndex = useIntersection(tabsRef, existingTabs, buttonMoreSize, extraContentWidthWithGap, recalculateIntersectionCounter)

  if (tabsRef.current) {
    const tabs = tabsRef.current.querySelectorAll('.ant-tab > .ant-tabs-nav .ant-tabs-tab')
    const extraContentLeft = tabsRef.current.querySelector('.ant-tabs-extra-content')
    const extraContentLeftWidth = extraContentLeft ? (extraContentLeft.clientWidth + TABS_GAP) : 0
    const lastTab = tabs[tabs.length - 1]
    if (lastTab && ((lastTab as HTMLElement).offsetLeft + lastTab.clientWidth + extraContentWidthWithGap + extraContentLeftWidth < containerWidth)) {
      lastFittingItemIndex = existingTabs.length
    }
  }

  if (tabPosition === 'left') {
    lastFittingItemIndex = existingTabs.length
  }

  const shouldShowMoreButton = lastFittingItemIndex + 1 < existingTabs.length
  const isMoreButtonActive = existingTabs.findIndex(el => activeTabKey === el.key) > lastFittingItemIndex

  const dropdownItems = shouldShowMoreButton
    ? existingTabs.slice(lastFittingItemIndex + 1, existingTabs.length)
    : []

  useEffect(() => {
    setActiveTabKey(activeTab)
  }, [activeTab])

  useEffect(() => {
    setRecalculateIntersectionCounter(recalculateIntersectionCounter + 1)
  }, [existingTabs])

  const onTabChange = async (value: string) => {
    if (await onChange?.(value) === false) {
      return
    }
    setActiveTabKey(value)
  }

  const updateShowButtonWidth = () => {
    if (tabsRef.current) {
      const buttonWidth = tabsRef.current.querySelector('.kl6-tabs-more-button')?.getBoundingClientRect().width || 0
      setButtonMoreSize(buttonWidth)
    }
  }
  const handler = () => {
    setTimeout(() => {
      updateShowButtonWidth()
      if (tabsRef.current) {
        setRecalculateIntersectionCounter(recalculateIntersectionCounter + 1)
      }
    }, 0)
  }

  useLayoutEffect(updateShowButtonWidth, [])

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      if (tabsRef.current) setContainerWidth(tabsRef.current.clientWidth)
    })

    if (tabsRef.current) resizeObserver.observe(tabsRef.current)

    i18n.on('languageChanged', handler)

    return () => {
      resizeObserver.disconnect()
      i18n.off('languageChanged', handler)
    }
  }, [])

  const tabBarExtraContentLeft: ComplexTabBarExtraContent = { left: undefined }
  let tabBarExtraContentRight: ReactNode
  if (tabBarExtraContent) {
    if (typeof tabBarExtraContent === 'object') {
      if ('left' in tabBarExtraContent || 'right' in tabBarExtraContent) {
        if ('left' in tabBarExtraContent) {
          tabBarExtraContentLeft.left = tabBarExtraContent.left
        }
        if ('right' in tabBarExtraContent) {
          tabBarExtraContentRight = tabBarExtraContent.right
        }
      } else {
        tabBarExtraContentRight = tabBarExtraContent as ReactNode
      }
    } else {
      tabBarExtraContentRight = tabBarExtraContent
    }
  }

  const hiddenTabKeys = new Set(dropdownItems.map(tab => tab.key))

  const renderTabBar: NonNullable<React.ComponentProps<typeof AntdTabs>['renderTabBar']> = (barProps, DefaultTabBar) => (
    <DefaultTabBar {...barProps}>
      {(tab: ReactElement<{ className?: string }>) => {
        if (tab.key === null) {
          return <></>
        }

        return hiddenTabKeys.has(tab.key)
          ? cloneElement(tab, {
              className: cn(tab.props.className, styles.overflowed)
            })
          : tab
      }}
    </DefaultTabBar>
  )

  return (
    <TabsContext.Provider value={{ testAttributes }}>
      <div
        ref={tabsRef}
        className={cn(
          getClassNameWithTheme(className, theme),
          styles.tabsWrapper,
          {
            'with-padding': padding,
            'no-margin': noMargin,
            [styles.selectedMoreButton]: isMoreButtonActive,
            [styles.hideMoreButton]: !shouldShowMoreButton
          }
        )}
        style={{
          '--tabs-extra-content-width': `${extraContentWidthWithGap}px`
        }}
      >
        <AntdTabs
          className={styles.tabs}
          type="line"
          tabPosition={tabPosition}
          destroyInactiveTabPane={destroyInactiveTabPane}
          {...props}
          tabBarExtraContent={tabBarExtraContentLeft}
          activeKey={activeTabKey as string}
          onChange={onTabChange}
          renderTabBar={renderTabBar}
          {...testAttributes}
        >
          {extractTabPanes(existingTabs)}
        </AntdTabs>
        <div
          ref={extraContentRef}
          className="extraContent"
        >
          {tabBarExtraContentRight}
        </div>
        <TabsDropdown
          activeKey={activeTabKey}
          className={getClassNameWithTheme(theme)}
          tabs={dropdownItems}
          onChange={onTabChange}
        />
      </div>
    </TabsContext.Provider>
  )
}

Tabs.TabPane = AntdTabs.TabPane
Tabs.TabPaneHead = TabPaneHead
