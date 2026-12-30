import { ThemeKey } from '@design-system/types'

const configs: Record<ThemeKey, {
  classListAdd: string[],
  classListRemove: string[]
}> = {
  [ThemeKey.Light]: {
    classListAdd: [],
    classListRemove: ['theme-dark', 'theme-b2c-light', 'theme-b2c-dark']
  },
  [ThemeKey.Dark]: {
    classListAdd: ['theme-dark'],
    classListRemove: ['theme-b2c-light', 'theme-b2c-dark']
  },
  [ThemeKey.B2CLight]: {
    classListAdd: ['theme-b2c-light'],
    classListRemove: ['theme-dark', 'theme-b2c-dark']
  },
  [ThemeKey.B2CDark]: {
    classListAdd: ['theme-dark', 'theme-b2c-dark'],
    classListRemove: ['theme-b2c-light']
  }
}

export function applyThemeToDocument (theme: ThemeKey) {
  const config = configs[theme]
  document.body.classList.add(...config.classListAdd)
  document.body.classList.remove(...config.classListRemove)
}