import { BORDER_RADIUS, SPACES } from '@design-system/theme'
import { AnchorColorConfig } from '@src/anchor-links/Anchor/types'
import { AnchorLinkColorConfig } from '@src/anchor-links/AnchorLink/types'
import { BreadcrumbsColorConfig, BreadcrumbsSize, BreadcrumbsSizeConfig } from '@src/breadcrumbs/types'
import { ChipColorConfig, ChipSize, ChipSizeConfig } from '@src/chip/types'
import { IconColorConfig } from '@src/icon/types'
import {
  InformationCardColorConfig,
  InformationCardSize,
  InformationCardSizeConfig
} from '@src/informationCard/types'
import { KeyValueCssConfig } from '@src/key-value/types'
import {
  SegmentedControlColorConfig,
  SegmentedControlSize,
  SegmentedControlSizeConfig
} from '@src/segmented-control/types'
import { SeverityColorConfig, SeverityMode } from '@src/severity/types'
import { UploadColorConfig } from '@src/upload/legacy/types'
import { WeeklyScheduleCssConfig } from '@src/weekly-schedule/types'

import { effects } from '@kaspersky/hexa-ui-core/colors/js'

import { colors } from '../theme/themes/light/colors'
import { ThemeKey } from '../types'

export type Theme = 'light' | 'dark' | 'b2c-light' | 'b2c-dark'

type ComponentConfig<Colors, Sizes = undefined> = {
  colors: Colors,
  sizes: Sizes
}

export type ThemeConfig = Readonly<{
  key: ThemeKey,
  colors: typeof colors,
  effects: typeof effects,
  shapes: {
    borderRadius: typeof BORDER_RADIUS
  },
  spaces: typeof SPACES,
  components: Readonly<{
    segmentedControl: ComponentConfig<
      SegmentedControlColorConfig,
      Record<SegmentedControlSize, SegmentedControlSizeConfig>
    >,
    breadcrumbs: ComponentConfig<
      BreadcrumbsColorConfig,
      Record<BreadcrumbsSize, BreadcrumbsSizeConfig>
    >,
    chip: ComponentConfig<
      ChipColorConfig,
      Record<ChipSize, ChipSizeConfig>
    >,
    informationCard: ComponentConfig<
      InformationCardColorConfig,
      Record<InformationCardSize, InformationCardSizeConfig>
    >,
    severity: { colors: Record<SeverityMode, SeverityColorConfig> },
    keyValue: { colors: KeyValueCssConfig },
    anchors: { colors: AnchorColorConfig & AnchorLinkColorConfig },
    icon: { colors: IconColorConfig },
    upload: { colors: UploadColorConfig },
    weeklySchedule: { colors: WeeklyScheduleCssConfig }
  }>
}>
