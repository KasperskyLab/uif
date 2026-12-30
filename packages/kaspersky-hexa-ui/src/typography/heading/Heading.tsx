import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { FC } from 'react'

import { textLevels, typography } from '@kaspersky/hexa-ui-core/typography/js'

import styles from './Heading.module.scss'
import { HeadingProps } from './types'

export const Heading: FC<HeadingProps> = ({
  type = 'H1',
  themedColor,
  color,
  className,
  as,
  ...props
}) => {
  const { testAttributes, ...rest } = useTestAttribute(props)

  return React.createElement(
    as || typography[textLevels[type || 'H1']].htmlTag,
    {
      className: cn(
        className,
        styles[type.toLowerCase()],
        {
          [styles[color ?? '']]: color,
          [styles[`themed-${themedColor ?? ''}`]]: !color && themedColor
        }
      ),
      ...testAttributes,
      ...rest
    }
  )
}
