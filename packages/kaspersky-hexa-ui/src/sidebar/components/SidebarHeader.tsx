import { TextWithTruncation } from '@helpers/components/TextWithTruncation'
import { ActionButton } from '@src/action-button'
import { SidebarProps } from '@src/sidebar'
import { H3, Text } from '@src/typography'
import cn from 'classnames'
import React from 'react'

import styles from '../Sidebar.module.scss'

export const SubHeaderWrapper: React.FC<{ children?: React.ReactNode, paddingBottom?: boolean }> = ({ paddingBottom, ...rest }) =>
  <div className={cn(styles.subHeaderWrapper, paddingBottom && styles.hasBottomPadding)} {...rest} />

export const StyledBorder = () => <div className={styles.border} />

const CloseButton: React.FC<{ onClose: ISidebarTitle['onClose'], testId?: string }> = ({
  onClose,
  testId
}) => (
  <ActionButton
    onClick={onClose}
    size="large"
    testId={testId || 'sidebar-close-icon'}
    klId={testId || 'close-icon'}
  />
)

interface ISidebarTitle {
  title?: React.ReactNode,
  subtitle?: React.ReactNode,
  prefix?: React.ReactNode,
  postfix?: React.ReactNode,
  subHeader?: React.ReactNode,
  hideBorder?: boolean,
  headerActions?: React.ReactNode,
  truncateTitle?: boolean,
  onClose: SidebarProps['onClose'],
  lineClamp?: number,
  closeTestId?: string
}

const SidebarHeader: React.FC<ISidebarTitle> = ({
  title,
  subtitle,
  postfix,
  prefix,
  headerActions,
  onClose,
  subHeader,
  hideBorder,
  truncateTitle,
  lineClamp,
  closeTestId
}) => {

  const titleContent = (
    typeof title === 'string'
      ? (
          <H3 testId="sidebar-title" klId="title" className={cn((truncateTitle || (lineClamp && lineClamp >= 1)) && 'hexa-ui-truncated-title')}>
            <TextWithTruncation text={title} truncate={truncateTitle} lineClamp={lineClamp} />
          </H3>
        )
      : (
          <div data-testid="sidebar-title" className="hexa-ui-sidebar-custom-title">
            <Text>{title}</Text>
          </div>
        )
  )

  return (
    <>
      <div className={styles.headerFirstLine}>
        <div className={(cn(styles.title, !!prefix && styles.titleWithPrefix))}>
          {!!prefix && <div className={styles.wrapper}>{prefix}</div>}
          {titleContent}
          {!!postfix && <div className={cn(styles.wrapper, 'sidebar-postfix')}>{postfix}</div>}
          {!!subtitle && (
            <div className={styles.subtitle}>
              <>
                {
                  typeof subtitle === 'string'
                    ? <Text type="BTR2" testId="sidebar-subtitle" klId="sidebar-subtitle">{subtitle}</Text>
                    : <Text>{subtitle}</Text>
                }
              </>
            </div>
          )}
        </div>
        <div className="ant-drawer-extra">
          {headerActions}
          <CloseButton onClose={onClose} testId={closeTestId} />
        </div>
      </div>
      {subHeader || (!hideBorder && <StyledBorder />)}
    </>
  )
}

export default SidebarHeader
