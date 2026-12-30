import { ThemeKey } from '@design-system/types'
import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import cn from 'classnames'
import React, { HTMLAttributes } from 'react'

import styles from './common.module.scss'

export const content = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam nisi justo, interdum ut cursus ac,
imperdiet non enim. Ut ultrices quis purus in accumsan. Duis nec velit eu odio scelerisque gravida nec in velit.
Etiam id cursus mi, sed porttitor felis. Proin cursus lacus erat, vel congue arcu viverra ut.
Phasellus ornare nisl sodales dui pretium, et sagittis ex feugiat.
Vivamus sollicitudin molestie tortor ac pretium.
Suspendisse lectus purus, tincidunt congue purus nec, bibendum efficitur odio.
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam nisi justo, interdum ut cursus ac,
imperdiet non enim. Ut ultrices quis purus in accumsan. Duis nec velit eu odio scelerisque gravida nec in velit.
Etiam id cursus mi, sed porttitor felis. Proin cursus lacus erat, vel congue arcu viverra ut.
Phasellus ornare nisl sodales dui pretium, et sagittis ex feugiat.
Vivamus sollicitudin molestie tortor ac pretium.
Suspendisse lectus purus, tincidunt congue purus nec, bibendum efficitur odio.
`

type StoryWrapperProps = HTMLAttributes<HTMLDivElement> & {
  theme: ThemeKey
}

export const StoryWrapper = ({ theme, className, ...props }: StoryWrapperProps) => (
  <div {...props} className={getClassNameWithTheme(cn(styles.wrapper, className), theme)} />
)
