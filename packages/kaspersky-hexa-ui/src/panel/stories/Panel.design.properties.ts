import type { PropPresentationMap } from '@sb/components/Documentation'

export const panelDesignPropPresentation: PropPresentationMap = {
  padding: {
    description:
      'Выбор внутренних отступов панели: medium — 16 px, large — 24 px.',
    type: "'medium (16)' | 'large (24)'",
    defaultValue: 'large (24)'
  },
  position: {
    description:
      'Выбор расположения панели относительно рабочей области: слева, снизу или справа.',
    type: "'left' | 'bottom' | 'right'",
    defaultValue: 'left'
  },
  state: {
    description:
      'Выбор состояния панели: обычное или при наведении.',
    type: "'enabled' | 'hover'",
    defaultValue: 'enabled'
  },
  minimized: {
    description:
      'Отображение панели в свернутом состоянии.',
    type: 'Boolean',
    defaultValue: 'false'
  },
  header: {
    description:
      'Отображение заголовочной области панели. При поддержке сворачивания наличие Header обязательно.',
    type: 'Boolean',
    defaultValue: 'true'
  },
  resizable: {
    description:
      'Включение изменения размера панели.',
    type: 'Boolean',
    defaultValue: 'false'
  },
  sectionBottom: {
    description:
      'Отображение дополнительной нижней области панели.',
    type: 'Boolean',
    defaultValue: 'false'
  }
}

export const panelHeaderDesignPropPresentation: PropPresentationMap = {
  size: {
    description:
      'Выбор размера Header.',
    type: "'small' | 'medium' | 'large'",
    defaultValue: 'large'
  },
  minimized: {
    description:
      'Отображение Header в свернутом состоянии панели.',
    type: 'Boolean',
    defaultValue: 'false'
  },
  title: {
    description:
      'Отображение текста заголовка.',
    type: 'Boolean',
    defaultValue: 'true'
  },
  '✏️ title': {
    description:
      'Текст заголовка панели.',
    type: 'Text',
    defaultValue: 'Title'
  },
  hidePanel: {
    description:
      'Отображение кнопки сворачивания и разворачивания. При поддержке minimized кнопка обязательна и доступна в обоих состояниях.',
    type: 'Boolean',
    defaultValue: 'true'
  },
  elementAfter: {
    description:
      'Отображение дополнительного элемента после заголовка.',
    type: 'Boolean',
    defaultValue: 'true'
  },
  closable: {
    description:
      'Отображение кнопки закрытия панели.',
    type: 'Boolean',
    defaultValue: 'true'
  }
}