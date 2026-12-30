import type { PropPresentationMap } from '@sb/components/Documentation'

export const defaultArgs = {
  title: 'Kaspersky Next',
  notificationButtonProps: { count: 2 },
  titleLinkURL: ''
}

export const topNavigationPropPresentation: PropPresentationMap = {
  title: {
    control: 'text',
    description: 'Название продукта в верхней панели'
  },
  titleLinkURL: {
    control: 'text',
    description: 'Адрес ссылки для названия продукта'
  }
}
