import { TestingAttributes } from '@helpers/typesHelpers'
import { createContext } from 'react'

export type ITabsContext = {
  testAttributes?: TestingAttributes
}

export const TabsContext = createContext<ITabsContext>(
  {} as ITabsContext
)