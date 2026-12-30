import { CodeViewerColorConfig } from '@src/code-viewer/types'
import { PickerColorConfig } from '@src/datepicker/types'
import { InputColorConfig } from '@src/input/types'
import { LinkColorConfig, LinkSize, LinkSizeConfig } from '@src/link/types'
import { LoadingOverlayColorConfig } from '@src/loading-overlay/types'
import { LockGroupDesignTokens } from '@src/lock-group/types'
import { SelectColorConfig } from '@src/select/types'
import { TreeSelectColorConfig } from '@src/tree-select/types'
import { UploaderCssConfig } from '@src/upload/types'

import { effects } from '@kaspersky/hexa-ui-core/colors/js'

export type ComponentContext = {
  effects: typeof effects
}

type ComponentConfig<Colors, Sizes = undefined> = {
  colors: Colors,
  sizes?: Sizes
}

export type ComponentsConfig = {
  components: {
    codeViewer: { colors: CodeViewerColorConfig },
    input: ComponentConfig<InputColorConfig>,
    link: ComponentConfig<
      LinkColorConfig,
      Record<LinkSize | 'noSize', LinkSizeConfig>
    >,
    loadingOverlay: ComponentConfig<LoadingOverlayColorConfig>,
    lockGroup: ComponentConfig<LockGroupDesignTokens>,
    picker: ComponentConfig<PickerColorConfig>,
    select: { colors: SelectColorConfig },
    treeSelect: { colors: TreeSelectColorConfig },
    upload: ComponentConfig<UploaderCssConfig>
  }
}
