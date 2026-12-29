import { iconColorTokens } from '@kaspersky/hexa-ui-core/colors/js/icon'

export const resolveColorToken = (str) => {
  const [iconColorSection, iconColorName] = str?.split('.') || []
  return iconColorTokens.includes(`${iconColorSection}.${iconColorName}`)
    ? `var(--icon--${iconColorSection}--${iconColorName})`
    : null
}
