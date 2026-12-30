import { getDisplayName, useGlobalComponentStyles } from '@helpers/useGlobalComponentStyles'
import React from 'react'

export function WithGlobalComponentStyles<T extends React.ComponentType<any>> (
  Component: T,
  getComponentStyles: (cssConfig: any, rootHashClass: string) => string
): T {
  const WithStyles = React.forwardRef<any, any>((props, ref) => {
    const rootHashClass = useGlobalComponentStyles(
      props.cssConfig,
      getComponentStyles,
      WithStyles
    )

    const ComponentWithRef = Component as React.ComponentType<any>

    return <ComponentWithRef ref={ref} rootHashClass={rootHashClass} {...props} />
  })

  WithStyles.displayName = `WithGlobalComponentStyles(${getDisplayName(Component)})`

  return Object.assign(WithStyles, Component)
}
