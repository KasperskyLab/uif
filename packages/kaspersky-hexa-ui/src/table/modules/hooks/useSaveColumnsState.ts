import { useEffect } from 'react'

import { ITableProps } from '../..'
import { ColumnsStateMap, ColumnState, useTableContext, useTableUpdate } from '../../context/tableStore'
import { saveColumnsState } from '../../helpers/persistentStorage'
import { isColumnsStateEqual } from '../Presets/helpers'

type UseSaveColumnsStateProps = {
  columnsStateUpdates: Record<string, Partial<ColumnState>>,
  storageKey: ITableProps['storageKey']
}

export const useSaveColumnsState = ({
  columnsStateUpdates,
  storageKey
}: UseSaveColumnsStateProps) => {
  const updateContext = useTableUpdate()
  const prevColumnsState = useTableContext(state => state.columnsState)

  useEffect(() => {
    const nextColumnsState: ColumnsStateMap = { ...prevColumnsState }

    /**
      * TODO: prevColumnsState may contain columns that are not in sortedColumns. nextColumnsState will contain dead weight column states.
      * Replace this method with updateTableState when it is merged with column widths.
      */
    Object.entries(columnsStateUpdates).forEach(([key, columnState]) => {
      nextColumnsState[key] = {
        ...nextColumnsState[key],
        ...columnState
      }
    })

    if (!isColumnsStateEqual(prevColumnsState, nextColumnsState)) {
      updateContext({ columnsState: nextColumnsState })
    }

    if (storageKey) {
      saveColumnsState(nextColumnsState, storageKey)
    }
  }, [prevColumnsState, columnsStateUpdates, updateContext, storageKey])
}
