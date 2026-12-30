import { createContext, useContext } from 'react'

import { TableColumn, TableRecord } from '../../types'

export const VirtualColumnsContext = createContext<TableColumn<any>[] | null>(null)

export function useVirtualColumns<T extends TableRecord = TableRecord> (): TableColumn<T>[] | null {
  return useContext<TableColumn<T>[] | null>(VirtualColumnsContext)
}
