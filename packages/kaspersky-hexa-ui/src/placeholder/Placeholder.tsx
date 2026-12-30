import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { Gap } from '@helpers/getGapStyle'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { Button } from '@src/button'
import { Link } from '@src/link'
import { Markdown } from '@src/markdown'
import { Space } from '@src/space'
import { Text } from '@src/typography'
import cn from 'classnames'
import React, { FC } from 'react'

import styles from './Placeholder.module.scss'
import { PlaceholderImage } from './PlaceholderImage'
import { PlaceholderProps } from './types'

export const Placeholder: FC<PlaceholderProps> = ({
  size = 'medium',
  mode = 'base',
  title,
  description,
  actionButtons,
  textAlign = 'center',
  actionLinks,
  image,
  theme,
  className,
  ...props
}: PlaceholderProps) => {
  const { testAttributes, ...rest } = useTestAttribute(props)
  const gap: Gap = size === 'small' ? 'related' : 'grouped'
  const titleGap: Gap = size === 'small' ? 'dependent' : 'related'

  return (
    <Space
      className={cn(
        getClassNameWithTheme(className, theme),
        'hexa-ui-placeholder',
        styles.placeholder,
        styles[size],
        { [styles.filled]: mode === 'filled' }
      )}
      width="100%"
      justify="center"
      align="center"
      gap={0}
      {...testAttributes}
      {...rest}
    >
      <Space gap={gap} align="center" justify="center">
        <PlaceholderImage size={size} imageVariant={image} testAttributes={testAttributes} />
        <Space gap={titleGap} direction="vertical" justify="center">
          {title && (
            <Text type={size === 'medium' ? 'H4' : 'H6'} className={styles.title}>
              {title}
            </Text>
          )}
          {typeof description === 'string' ? (
            <Markdown
              withoutTextStyle
              className={cn(styles.description, styles[textAlign])}
              value={description}
              breaks
            />
          ) : description}
        </Space>
        {(actionButtons || actionLinks) && (
          <Space gap="grouped" justify="center">
            {actionButtons && (
              <Space gap="related" width="unset">
                {Array.isArray(actionButtons)
                  ? actionButtons.map((actionButtonProps, index) => <Button key={index} mode="secondary" {...actionButtonProps} />)
                  : actionButtons}
              </Space>
            )}
            {actionLinks && actionLinks.map((actionLinkProps, index) => <Link key={index} {...actionLinkProps} />)}
          </Space>
        )}
      </Space>
    </Space>
  )
}
