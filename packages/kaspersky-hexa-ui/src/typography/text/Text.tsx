import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { forwardRef } from 'react'

import { textLevels, typography } from '@kaspersky/hexa-ui-core/typography/js'

import styles from './Text.module.scss'
import { TextProps } from './types'

export const Text = forwardRef<HTMLElement, TextProps>(({
  type = 'BTR3',
  themedColor,
  color,
  htmlTag,
  className,
  theme,
  ...props
}: TextProps, ref): JSX.Element => {
  const { testAttributes, ...rest } = useTestAttribute<TextProps>(props)

  return React.createElement(
    htmlTag || typography[textLevels[type]].htmlTag,
    {
      ref,
      className: cn(
        getClassNameWithTheme(className, theme),
        styles[type.toLowerCase()],
        {
          [styles[color ?? '']]: color,
          [styles[`themed-${themedColor ?? ''}`]]: !color && themedColor
        },
        'kl6-text'
      ),
      ...testAttributes,
      ...rest
    }
  )
})

Text.displayName = 'Text'
