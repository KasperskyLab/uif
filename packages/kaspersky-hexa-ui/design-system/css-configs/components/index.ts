import { ComponentsConfig } from '@design-system/css-configs/types'

import { effects } from '@kaspersky/hexa-ui-core/colors/js'

import { codeViewer } from './codeViewer'
import { input } from './input'
import { link, linkSize } from './link'
import { loadingOverlay } from './loadingOverlay'
import { lockGroup } from './lockGroup'
import { picker } from './picker'
import { select } from './select'
import { treeSelect } from './treeSelect'
import { upload } from './upload'

/* eslint sort-keys: "error" */
export const COMPONENTS_CONFIG: ComponentsConfig = {
  components: {
    codeViewer: {
      colors: codeViewer({ effects })
    },
    input: {
      colors: input({ effects })
    },
    link: {
      colors: link({ effects }),
      sizes: linkSize
    },
    loadingOverlay: {
      colors: loadingOverlay()
    },
    lockGroup: {
      colors: lockGroup()
    },
    picker: {
      colors: picker({ effects })
    },
    select: {
      colors: select({ effects })
    },
    treeSelect: {
      colors: treeSelect({ effects })
    },
    upload: {
      colors: upload()
    }
  }
}
