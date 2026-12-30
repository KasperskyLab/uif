import { Textbox } from '@src/input'
import React from 'react'

import { FilterOperation } from '../../Filters/types'

import { StringItemProps } from './types'

export const StringItem: React.FC<StringItemProps> = ({ filter, onChange, index, validationStatus }) => {
  const handleChange = (value: string) => {
    onChange({ ...filter, value: filter.condition === FilterOperation.regexp ? value : value.trim() })
  }
  const testId = `filter-item-value-${index}`

  return (
    <Textbox
      klId={testId}
      testId={testId}
      value={filter.value ?? ''}
      onChange={handleChange}
      validationStatus={validationStatus}
    />
  )
}
