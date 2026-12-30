import { getChildTestProps, useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { TestingAttributes } from '@helpers/typesHelpers'
import cn from 'classnames'
import React from 'react'

import { imageVariantConfig } from './imageVariants'
import styles from './Placeholder.module.scss'
import { PlaceholderImageVariant, PlaceholderSize } from './types'

type PlaceholderImageProps = {
  size: PlaceholderSize,
  imageVariant?: PlaceholderImageVariant,
  testAttributes?: TestingAttributes
}

export const PlaceholderImage: React.FC<PlaceholderImageProps> = ({ imageVariant, size, testAttributes, ...rest }) => {
  const testingProps = getChildTestProps(`placeholder-image-${imageVariant}`, testAttributes, false, true)
  const Image = imageVariantConfig[size][imageVariant || 'noData']
  const { testAttributes: imageTestAttributes } = useTestAttribute({ rest, ...testingProps })
  return (
    imageVariant
      ? (
          <span className={cn(styles.image, styles[size])} {...imageTestAttributes} {...rest}>
            <Image />
          </span>
        )
      : <></>
  )
}
