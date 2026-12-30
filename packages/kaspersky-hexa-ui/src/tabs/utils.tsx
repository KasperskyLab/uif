import { generateId } from '@helpers/generateId'
import { Divider } from '@src/divider'
import { Text } from '@src/typography'
import AntdTabs from 'antd/es/tabs'
import cn from 'classnames'
import React, {
  Children,
  FC,
  isValidElement,
  ReactElement,
  ReactNode
} from 'react'

import styles from './Tabs.module.scss'
import { TabPaneHeaderProps } from './types'

const createGroupTabPane = (props: TabPaneHeaderProps): JSX.Element => {
  const { divider, dividerClassName, title, children, ...restProps } = props
  const tabKey = props.tabKey || generateId()

  return (
    <AntdTabs.TabPane
      key={tabKey}
      {...restProps}
      tab={(
        <>
          {divider ? <Divider className={cn(dividerClassName, styles.divider)} /> : null}
          {children || (title && (
            <Text
              type="BTR4"
              color="secondary"
            >
              {title}
            </Text>
          )
          )}
        </>
      )}
      disabled
    />
  )
}

export const GroupTabHeader: FC<TabPaneHeaderProps> = (props: TabPaneHeaderProps) => createGroupTabPane(props)

export const extractTabPanes = (children: ReactNode): ReactElement[] => {
  const result: ReactElement[] = []
  Children.forEach(children, (child) => {
    if (isValidElement(child)) {
      if (child.type === GroupTabHeader) {
        result.push(createGroupTabPane(child.props))
      } else {
        result.push(child as ReactElement)
      }
    }
  })
  return result
}

export function extractChildrenFromFragment (variableToInspect: any): ReactElement[] {
  if (variableToInspect?.type && variableToInspect.type === React.Fragment) {
    return extractChildrenFromFragment(variableToInspect.props.children)
  }
  return variableToInspect
}
