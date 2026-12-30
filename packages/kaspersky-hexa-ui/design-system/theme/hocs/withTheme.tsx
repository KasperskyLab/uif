import React from 'react'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'

import { ThemeKey } from '../../types'
import { applyThemeToDocument } from '../applyThemeToDocument'
import { getBaseThemeKey } from '../getBaseThemeKey'
import { THEME_CONFIG } from '../themes/config'

export type PropsWithTheme<P extends Record<string, unknown>> = P & { readonly theme?: ThemeKey }

export function withTheme<P extends Record<string, unknown>> (
  Component: React.FC<P>
): React.FC<PropsWithTheme<P>> {
  return ((props: PropsWithTheme<P>) => {
    let { theme = ThemeKey.Light } = props

    // @ts-expect-error TODO: remove when updating storybook to version >=10.2, see - https://github.com/storybookjs/storybook/pull/33276
    if (theme === '_reset') { theme = ThemeKey.Light }

    applyThemeToDocument(theme)

    return (
      <StyledThemeProvider theme={THEME_CONFIG[getBaseThemeKey(theme)]}>
        <Component {...props} />
      </StyledThemeProvider>
    )
  }) as React.FC<P>
}
