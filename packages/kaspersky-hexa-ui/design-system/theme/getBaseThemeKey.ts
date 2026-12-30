import { ThemeKey } from '@design-system/types'

export function getBaseThemeKey (theme: any): ThemeKey.Light | ThemeKey.Dark {
  if (theme === ThemeKey.B2CLight) {
    return ThemeKey.Light
  }

  if (theme === ThemeKey.B2CDark) {
    return ThemeKey.Dark
  }

  return theme
}
