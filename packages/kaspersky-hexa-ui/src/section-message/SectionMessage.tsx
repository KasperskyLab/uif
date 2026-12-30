import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { showDeprecationWarn } from '@helpers/showDeprecationWarn'
import { ActionButton } from '@src/action-button'
import { Link } from '@src/link'
import { Space } from '@src/space'
import { Text } from '@src/typography'
import cn from 'classnames'
import React, { FC, useState } from 'react'

import { ArrowDown1 } from '@kaspersky/hexa-ui-icons/16'

import styles from './SectionMessage.module.scss'
import { sectionMessageModes, SectionMessageProps } from './types'

export const SectionMessage: FC<SectionMessageProps> = ({
  mode: rawMode = 'info',
  closable = true,
  defaultExpanded = true,
  className,
  theme,
  title,
  children,
  actions,
  expandable,
  width,
  style,
  klId,
  testId,
  ...props
}) => {
  const { testAttributes } = useTestAttribute({ ...props, testId, klId })
  const mode = React.useMemo(() => {
    if (!sectionMessageModes.includes(rawMode)) {
      showDeprecationWarn('mode', rawMode)
      return 'info'
    }

    return rawMode
  }, [rawMode])

  const [visibility, setVisibility] = useState(true)
  const [visibilityContent, setVisibilityContent] = useState(defaultExpanded)

  const collapsed = !visibilityContent
  const hasContent = Boolean(children || actions)
  const showContent = hasContent && (!collapsed || !title)
  const fadedContent = collapsed && !title

  const closeNotification = () => {
    if (props.onClose) props.onClose()
    setVisibility(false)
  }

  return (
    <>
      {visibility && (
        <div
          {...testAttributes}
          {...props}
          className={cn(
            getClassNameWithTheme(className, theme),
            styles.sectionMessage,
            styles[mode],
            collapsed && styles.collapsed
          )}
          style={width ? { ...style, '--section_message--width': `${width}px` } : style}
        >
          <Space
            gap="dependent"
            direction="vertical"
            align="flex-start"
            width="100%"
            className={styles.spaceBox}
          >
            {title && (
              <Text testId="alert-title" klId="alert-title" type="H6" className={styles.title}>
                {title}
              </Text>
            )}
            {showContent && (
              <Space
                gap="related"
                direction="vertical"
                align="flex-start"
                testId="alert-content"
                width="100%"
                className={cn(styles.spaceBox, fadedContent && styles.fadedContent)}
              >
                {children}
                {actions && (
                  <Space direction="horizontal" className={styles.actions}>
                    {actions.FIRST_ACTION && (
                      <Link
                        {...actions.FIRST_ACTION}
                      >
                        {actions.FIRST_ACTION.text}
                      </Link>
                    )}
                    {actions.SECOND_ACTION && (
                      <Link
                        {...actions.SECOND_ACTION}
                      >
                        {actions.SECOND_ACTION.text}
                      </Link>
                    )}
                  </Space>
                )}
              </Space>
            )
            }
          </Space>
          {expandable && (
            <ActionButton
              className={cn(title && styles.shouldTranslateIcon)}
              icon={<ArrowDown1 className={cn(collapsed && styles.expandIconRotated)} />}
              onClick={() => setVisibilityContent(collapsed)}
              klId={`${klId}-section-message-expansion-icon`}
              testId={`${testId}-section-message-expansion-icon`}
            />
          )}
          {closable && (
            <div
              className={cn(
                'hexa-ui-section-message-close-container',
                styles.closeIconWraper,
                title && styles.shouldTranslateIcon
              )}
            >
              <ActionButton
                onClick={() => closeNotification()}
                klId={`${klId}-section-message-close-icon`}
                testId={`${testId}-section-message-close-icon`}
                size="large"
              />
            </div>
          )}
        </div>
      )
      }
    </>
  )
}

SectionMessage.displayName = 'SectionMessage'
