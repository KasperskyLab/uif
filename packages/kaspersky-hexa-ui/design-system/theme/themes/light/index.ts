import { effects } from '@kaspersky/hexa-ui-core/colors/js'

import { ThemeConfig, ThemeKey } from '../../../types'
import { COMMON_THEME } from '../common-theme'

import { anchor } from './anchor'
import { breadcrumbs, breadcrumbsSize } from './breadcrumbs'
import { chip, chipSize } from './chip'
import { colors } from './colors'
import { icon } from './icon'
import { informationCard, informationCardSize } from './informationCard'
import { keyValue } from './keyValue'
import { segmentedControl, segmentedControlSize } from './segmentedControl'
import { severity } from './severity'
import { upload } from './upload'
import { weeklySchedule } from './weeklySchedule'

export const LIGHT_THEME: ThemeConfig = {
  ...COMMON_THEME,
  key: ThemeKey.Light,
  colors,
  effects,
  components: {
    breadcrumbs: {
      colors: breadcrumbs({ colors, effects }),
      sizes: breadcrumbsSize
    },
    segmentedControl: {
      colors: segmentedControl({ colors, effects }),
      sizes: segmentedControlSize
    },
    chip: {
      colors: chip({ colors, effects }),
      sizes: chipSize
    },
    informationCard: {
      colors: informationCard({ colors, effects }),
      sizes: informationCardSize
    },
    severity: {
      colors: severity({ colors, effects })
    },
    keyValue: { colors: keyValue({ colors, effects }) },
    anchors: { colors: anchor({ colors, effects }) },
    icon: icon({ colors, effects }),
    upload: { colors: upload({ colors, effects }) },
    weeklySchedule: {
      colors: weeklySchedule({ colors, effects })
    }
  }
}
