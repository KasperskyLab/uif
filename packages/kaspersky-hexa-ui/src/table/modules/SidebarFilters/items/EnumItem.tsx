import { Textbox } from '@src/input'
import { Select } from '@src/select'
import { BaseOptionType as RcBaseOptionType, DefaultOptionType as RcDefaultOptionType } from 'rc-select/es/Select'
import React, {
  FC,
  useCallback,
  useEffect,
  useState
} from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { useLatestRequest } from '../../../helpers/useLatestRequest'
import { EnumOption, FilterOperation } from '../../Filters'
import { ENUM_OPTIONS_FIRST_PAGE } from '../../Filters/constants'
import {
  isEnumServerMode,
  isMultipleOp,
  resolveEnumOptions,
  resolveServerEnumOptions
} from '../../Filters/helpers'
import { useEnumOptionsSearch } from '../../Filters/useEnumOptionsSearch'

import { EnumItemProps } from './types'

const SelectStyled = styled(Select)`
  .ant-select-dropdown .ant-select-item-group.ant-select-item-group {
    background: transparent;
  }
`

const mapOptions = (items: EnumOption[], indexProp?: number): EnumOption[] => (
  items.map((option, index) => (
    option.options?.length
      ? {
          ...option,
          key: `${option.label ?? 'group'}:${index}`,
          options: mapOptions(option.options)
        }
      : {
          ...option,
          testId: `filter-item-value-select-option-${indexProp}-${index}`,
          key: `${option.value}:${index}`
        }
  ))
)

export const EnumItem: FC<EnumItemProps> = ({
  filter,
  onChange,
  validationStatus,
  getAvailableOptions,
  getAvailableValues,
  search,
  ...props
}) => {
  const [options, setOptions] = useState<EnumOption[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const { run: runLoadOptions, invalidate } = useLatestRequest({
    getter: (searchString?: string) => resolveEnumOptions(getAvailableOptions, getAvailableValues, filter.name, searchString),
    onSuccess: (result) => {
      setOptions(result ?? [])
      setIsLoading(false)
    }
  })
  const testId = `filter-item-value-select-${props.index}`

  const { t } = useTranslation()
  const isServerMode = isEnumServerMode(getAvailableOptions, search)
  const hasClientSearch = !isServerMode && search?.enabled
  const isCustomSearch = hasClientSearch && !!search?.customSearch

  const loadOptions = useCallback((searchString?: string) => {
    setIsLoading(true)
    runLoadOptions(searchString)
  }, [runLoadOptions])

  useEffect(() => {
    if (isServerMode) return

    if (!getAvailableOptions && !getAvailableValues) {
      console.warn(
        'getAvailableOptions or getAvailableValues is required for EnumItem'
      )
      return
    }

    loadOptions()

    return invalidate
  }, [isServerMode, loadOptions, invalidate, getAvailableOptions, getAvailableValues])

  const server = useEnumOptionsSearch({
    resolver: isServerMode && getAvailableOptions
      ? (value: string) => resolveServerEnumOptions(getAvailableOptions, value, ENUM_OPTIONS_FIRST_PAGE, filter.name)
      : undefined,
    enabled: isServerMode
  })

  const handleSearch = (value: string) => {
    if (isServerMode) {
      server.search(value)
      return
    }

    if (!isCustomSearch || !getAvailableOptions) return

    loadOptions(value)
  }

  const handleValueChange = (value: EnumOption['value'] | EnumOption['value'][]) => {
    onChange({
      ...filter,
      value: value
    })
  }

  const clientFilterOption = (value: string, option: RcBaseOptionType | RcDefaultOptionType) =>
    option.label.toUpperCase().includes(value.trim().toUpperCase())

  if (filter.condition === FilterOperation.regexp) {
    return (
      <Textbox
        value={filter.value ?? ''}
        onChange={handleValueChange}
      />
    )
  }

  const isMultiple = isMultipleOp(filter.condition)

  return (
    <SelectStyled
      testId={testId}
      klId={testId}
      mode={isMultiple ? 'multiple' : undefined}
      onChange={handleValueChange}
      value={filter.value ?? undefined}
      showSearch={isServerMode || hasClientSearch}
      searchValue={isServerMode ? server.searchString : undefined}
      filterOption={isServerMode || isCustomSearch ? false : clientFilterOption}
      optionFilterProp="data-label"
      onSearch={handleSearch}
      onDropdownVisibleChange={isServerMode ? open => { if (open) server.reset() } : undefined}
      options={mapOptions(isServerMode ? server.options : options, props.index)}
      validationStatus={validationStatus}
      loading={isServerMode ? server.loading : isLoading}
      loadingError={isServerMode && server.error ? String(t('table.columnDropdown.loadingError')) : undefined}
    />
  )
}
