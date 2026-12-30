import { LocalizationProvider } from '@design-system/context'
import i18n from '@helpers/localization/i18n'
import React from 'react'

export const withI18n = (Story: any, context: any) => (
  <LocalizationProvider i18n={i18n} locale={context.globals.locale}>
    <Story />
  </LocalizationProvider>
)
