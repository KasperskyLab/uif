import React from 'react'

import { Tree } from './Tree'
import { TreeListProps } from './types'

export const TreeList: React.FC<TreeListProps> = ({
  mode,
  ...props
}) => {
  switch (mode) {
    case 'readOnly':
      return <Tree selectable={false} checkable={false} disableNodeBg icon={() => null} showIcon={true} {...props} />
    case 'singleChoice':
      return <Tree selectable={false} checkable disableNodeBg multiple={false} allowUncheck={false} {...props} />
    case 'multipleChoice':
      return <Tree selectable={false} checkable disableNodeBg multiple {...props} />
    default:
      return null
  }
}

TreeList.defaultProps = {
  checkChildren: true,
  checkParents: false,
  checkStrictly: false,
  disabled: false,
  draggable: false,
  invalid: false,
  mode: 'readOnly'
}
