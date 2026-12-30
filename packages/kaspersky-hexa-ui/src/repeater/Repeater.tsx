import React, { FC } from 'react'

export type IRepeaterProps = {
  component: React.ComponentType<any>,
  data: Array<any>
}

export const Repeater: FC<IRepeaterProps> = ({ component: Component, data }) => {
  if (Array.isArray(data) && typeof Component === 'function') {
    return <>{data.map((props, key) => <Component key={key} {...props} />)}</>
  }

  return null
}
