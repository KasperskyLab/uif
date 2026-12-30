import { ColumnState } from '../../context/tableStore'
import { ITableProps } from '../../types'

import { TablePersistentStorageKeys, TablePersistentStorageProps } from './types'

type PersistentStorageActionProps<K> = {
  storageKey: string,
  featureKey: K
}

export const getPersistentStorageValue = <K extends TablePersistentStorageKeys>({
  storageKey,
  featureKey
}: PersistentStorageActionProps<K>): undefined | TablePersistentStorageProps[K] => {
  return getPersistentStorageState(storageKey)?.[featureKey]
}

export const getPersistentStorageState = (storageKey: string): TablePersistentStorageProps | undefined => {
  const stringState = localStorage.getItem(storageKey)

  if (!stringState) {
    return undefined
  }

  return JSON.parse(stringState)
}

export const clearPersistentStorage = (storageKey: string): void => {
  localStorage.removeItem(storageKey)
}

export const updatePersistentStorage = <K extends TablePersistentStorageKeys>({
  storageKey,
  featureKey,
  updatedValue
}: PersistentStorageActionProps<K> & { updatedValue: TablePersistentStorageProps[K] }): void => {
  try {
    const oldStateString = localStorage.getItem(storageKey)
    if (!oldStateString) {
      console.log(`[hexa-ui]: state with key ${storageKey} wasn't found. Creating a new one to save ${featureKey}`)
    }
    const oldState: TablePersistentStorageProps = JSON.parse(oldStateString || '{}')
    const newState: TablePersistentStorageProps = {
      ...oldState,
      [featureKey]: updatedValue
    }
    localStorage.setItem(storageKey, JSON.stringify(newState))
  } catch (error) {
    console.error(`[hexa-ui]: Error while saving ${featureKey} to localStorage.`, error)
  }
}

export const saveColumnsState = (
  columnsStateUpdates: Record<string, Partial<ColumnState>>,
  storageKey: ITableProps['storageKey']
) => {
  if (storageKey) {
    const oldColumns = getPersistentStorageValue({
      storageKey,
      featureKey: 'columns'
    }) || {}

    const newColumnsState = { ...oldColumns }

    Object.entries(columnsStateUpdates).forEach(([key, columnUpdate]) => {
      newColumnsState[key] = {
        ...newColumnsState[key],
        ...columnUpdate
      }
    })

    updatePersistentStorage({
      storageKey,
      featureKey: 'columns',
      updatedValue: newColumnsState
    })
  }
}