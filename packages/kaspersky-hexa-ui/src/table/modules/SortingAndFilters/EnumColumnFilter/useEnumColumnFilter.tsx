import { DropdownItemProps, DropdownProps } from '@src/dropdown'
import { Loader } from '@src/loader'
import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import { useTranslation } from 'react-i18next'

import { TableRecord } from '../../../types'
import { EnumOption } from '../../Filters'
import { ENUM_OPTIONS_FIRST_PAGE } from '../../Filters/constants'
import {
  isEnumServerMode,
  resolveEnumOptions,
  resolveInitialEnumOptions,
  resolveServerEnumOptions
} from '../../Filters/helpers'
import { useEnumOptionsSearch } from '../../Filters/useEnumOptionsSearch'
import {
  createEnumFilter,
  FilterRow,
  getEnumFilter,
  getStringWithCondition,
  TABLE_HEADER_TEST_ID_PREFIX as TEST_ID_PREFIX
} from '../helpers'

import styles from './EnumColumnFilter.module.scss'
import { EnumFilterFooter } from './EnumSearchFooter'
import { EnumSearchHeader } from './EnumSearchHeader'
import {
  applyEnumValues,
  filterEnumOptions,
  getAppliedEnumValues,
  withoutColumnEnumFilters
} from './helpers'
import {
  CachedOption,
  EnumValue,
  UseEnumColumnFilterParams,
  UseEnumColumnFilterResult
} from './types'

type States = {
  loading?: boolean,
  error?: boolean,
  empty?: boolean
}

const isSameEnumValue = (a: EnumValue[], b: EnumValue[]): boolean => {
  if (a.length !== b.length) return false

  const values = new Set(b)
  return a.every(value => values.has(value))
}

export const useEnumColumnFilter = <T extends TableRecord = TableRecord> ({
  filterApi,
  filters,
  filterName,
  columnKey,
  enumFilterType,
  enabled,
  hasMultichoiceEnumFilter,
  allowMultipleFilters,
  dropdownOpened,
  closeDropdown,
  testId
}: UseEnumColumnFilterParams<T>): UseEnumColumnFilterResult => {
  const { t } = useTranslation()

  const hasStaticGetter = !!(enumFilterType?.getAvailableOptions || enumFilterType?.getAvailableValues)
  const isServerMode = isEnumServerMode(enumFilterType?.getAvailableOptions, enumFilterType?.search)
  const hasClientSearch = !isServerMode && !!enumFilterType?.search?.enabled
  const isCustomSearch = hasClientSearch && !!enumFilterType?.search?.customSearch
  const isAsyncSearch = isServerMode || isCustomSearch
  const isActive = enabled && !!filterApi && (hasStaticGetter || isServerMode)
  const isDraftMode = isActive && hasMultichoiceEnumFilter

  const [staticOptions, setStaticOptions] = useState<EnumOption[]>([])
  const [clientSearchString, setClientSearchString] = useState('')

  const asyncResolver = useMemo(() => {
    if (isServerMode && enumFilterType?.getAvailableOptions) {
      const getter = enumFilterType.getAvailableOptions
      return (value: string) => resolveServerEnumOptions(getter, value, ENUM_OPTIONS_FIRST_PAGE, columnKey)
    }

    if (isCustomSearch && enumFilterType) {
      const { getAvailableOptions, getAvailableValues } = enumFilterType
      return (value: string) => resolveEnumOptions(getAvailableOptions, getAvailableValues, columnKey, value)
    }
  }, [isServerMode, isCustomSearch, enumFilterType, columnKey])

  const {
    options: asyncOptions,
    loading: asyncLoading,
    error: asyncError,
    searchString: asyncSearchString,
    search: asyncSearch,
    reset: asyncReset
  } = useEnumOptionsSearch({
    resolver: asyncResolver,
    enabled: isActive && dropdownOpened
  })

  useEffect(() => {
    if (!isActive || isServerMode || isCustomSearch || !dropdownOpened || !enumFilterType) return

    resolveInitialEnumOptions(enumFilterType, columnKey)
      .then(res => res && setStaticOptions(res))
  }, [isActive, isServerMode, isCustomSearch, dropdownOpened, enumFilterType, columnKey])

  const options = isAsyncSearch ? asyncOptions : filterEnumOptions(staticOptions, clientSearchString)
  const searchString = isAsyncSearch ? asyncSearchString : clientSearchString
  const appliedValues = useMemo(() => getAppliedEnumValues(filters, filterName), [filters, filterName])

  const [draft, setDraft] = useState<EnumValue[]>([])
  const [showSelectedOnly, setShowSelectedOnly] = useState(false)
  const cacheRef = useRef(new Map<EnumValue, CachedOption>())

  useEffect(() => {
    if (!dropdownOpened) return

    setDraft(appliedValues)
    setShowSelectedOnly(false)
    setClientSearchString('')
  }, [dropdownOpened])

  const selectedValues = isDraftMode ? draft : appliedValues

  // Remember labels and groups of the selected values that are present in the loaded options
  useEffect(() => {
    const selected = new Set(selectedValues)

    const visit = (items: EnumOption[], group?: EnumOption) => items.forEach(option => {
      if (option.options?.length) {
        visit(option.options, option)
      } else if (selected.has(option.value)) {
        cacheRef.current.set(option.value, { option, group })
      }
    })

    visit(options)
  }, [options, selectedValues])

  const toggleDraft = useCallback((option: EnumOption, group?: EnumOption) => {
    cacheRef.current.set(option.value, { option, group })
    setDraft(prev => (
      prev.includes(option.value)
        ? prev.filter(value => value !== option.value)
        : [...prev, option.value]
    ))
  }, [])

  const selectSingle = useCallback((option: EnumOption) => {
    if (!filterApi) return

    const existing = getEnumFilter(filterName, option.value, filters)

    if (existing) {
      filterApi.removeFilter(existing)
      return
    }

    const newFilter = createEnumFilter(filterName, option.value)

    if (allowMultipleFilters) {
      filterApi.addFilter(newFilter)
    } else {
      filterApi.setExternalSidebarFilters([...withoutColumnEnumFilters(filters, filterName), newFilter])
    }
  }, [filterApi, filterName, filters, allowMultipleFilters])

  const onApply = useCallback(() => {
    if (!filterApi) return

    if (!isSameEnumValue(draft, appliedValues)) {
      applyEnumValues(filterApi, filters, filterName, draft)
    }

    closeDropdown()
  }, [filterApi, filters, filterName, draft, appliedValues, closeDropdown])

  const onReset = useCallback(() => {
    if (!filterApi) return

    cacheRef.current.clear()
    setDraft([])
    setShowSelectedOnly(false)
    setClientSearchString('')
    applyEnumValues(filterApi, filters, filterName, [])
    closeDropdown()
  }, [filterApi, filters, filterName, closeDropdown])

  const toggleShowSelected = useCallback(() => {
    if (showSelectedOnly) {
      setShowSelectedOnly(false)
      if (isAsyncSearch) {
        asyncReset()
      } else {
        setClientSearchString('')
      }
    } else {
      setShowSelectedOnly(true)
    }
  }, [showSelectedOnly, isAsyncSearch, asyncReset])

  const handleSearch = useCallback((value: string, immediate?: boolean) => {
    setShowSelectedOnly(false)

    if (isAsyncSearch) {
      asyncSearch(value, { immediate })
    } else {
      setClientSearchString(value)
    }
  }, [isAsyncSearch, asyncSearch])

  const items = useMemo((): DropdownItemProps[] | false => {
    if (!isActive) return false

    const shouldRenderCheckbox = isDraftMode || allowMultipleFilters

    const buildItem = (option: EnumOption, group?: EnumOption): DropdownItemProps => {
      const isChecked = selectedValues.includes(option.value)
      const onClick = isDraftMode ? () => toggleDraft(option, group) : () => selectSingle(option)
      const itemTestId = getStringWithCondition(`${TEST_ID_PREFIX}-${filterName}-enum-filter-${option.value}`, testId)

      return {
        testId: itemTestId,
        key: itemTestId,
        selected: !shouldRenderCheckbox && isChecked,
        interactive: { baseStyles: true },
        onClick: !shouldRenderCheckbox ? onClick : undefined,
        children: shouldRenderCheckbox
          ? <FilterRow isChecked={isChecked} onClick={onClick} name={option.label} />
          : option.label
      }
    }

    const buildGroup = (group: EnumOption, children: EnumOption[]): DropdownItemProps => ({
      title: group.label,
      type: 'group',
      key: `${group.label ?? 'group'}:${group.value}`,
      children: children.map(option => buildItem(option, group))
    })

    const message = (key: string, children: ReactNode): DropdownItemProps => ({
      key,
      type: 'innerActions',
      testId: getStringWithCondition(`${TEST_ID_PREFIX}-${filterName}-enum-${key}`, testId),
      children
    })

    if (showSelectedOnly) {
      const groups = new Map<EnumValue | undefined, { group?: EnumOption, options: EnumOption[] }>()

      selectedValues.forEach(value => {
        const cached = cacheRef.current.get(value) ?? { option: { value, label: String(value) } }
        const key = cached.group?.value

        if (!groups.has(key)) groups.set(key, { group: cached.group, options: [] })
        groups.get(key)!.options.push(cached.option)
      })

      const selectedItems = Array.from(groups.values()).flatMap(({ group, options }) => (
        group ? [buildGroup(group, options)] : options.map(option => buildItem(option))
      ))

      return selectedItems.length
        ? selectedItems
        : [message('empty', <div className={styles.messageRow}>{t('table.columnDropdown.nothingFound')}</div>)]
    }

    if (isAsyncSearch) {
      if (asyncLoading) return [message('loader', <div className={styles.loaderWrapper}><Loader centered size="small" /></div>)]
      if (asyncError) return [message('error', <div className={styles.messageRow}>{t('table.columnDropdown.loadingError')}</div>)]
      if (!options.length) return [message('empty', <div className={styles.messageRow}>{t('table.columnDropdown.nothingFound')}</div>)]
    }

    if (hasClientSearch && !!searchString.trim() && !options.length) {
      return [message('empty', <div className={styles.messageRow}>{t('table.columnDropdown.nothingFound')}</div>)]
    }

    return options.map(option => (
      option.options?.length ? buildGroup(option, option.options) : buildItem(option)
    ))
  }, [
    isActive,
    isDraftMode,
    allowMultipleFilters,
    selectedValues,
    toggleDraft,
    selectSingle,
    filterName,
    testId,
    showSelectedOnly,
    isAsyncSearch,
    hasClientSearch,
    searchString,
    asyncLoading,
    asyncError,
    options,
    t
  ])

  const header = useMemo((): DropdownProps['header'] => {
    if (!isActive || (!isServerMode && !isDraftMode && !hasClientSearch)) return

    const showSelected = isDraftMode
      ? { count: draft.length, active: showSelectedOnly, onToggle: toggleShowSelected }
      : undefined

    return {
      key: 'enum-header',
      sticky: true,
      items: [{
        key: 'enum-search',
        type: 'innerActions',
        children: (
          <EnumSearchHeader
            key="enum-search-header"
            showSearch={isServerMode || hasClientSearch}
            searchString={searchString}
            autoFocus={dropdownOpened}
            onSearch={handleSearch}
            showSelected={showSelected}
            filterName={filterName}
            testId={testId}
          />
        )
      }]
    }
  }, [
    isActive,
    isServerMode,
    isDraftMode,
    hasClientSearch,
    filterName,
    testId,
    searchString,
    dropdownOpened,
    handleSearch,
    draft.length,
    showSelectedOnly,
    toggleShowSelected
  ])

  const footer = useMemo((): DropdownProps['footer'] => {
    if (!isActive) return

    return {
      key: 'enum-footer',
      type: 'innerActions',
      sticky: true,
      children: <EnumFilterFooter onReset={onReset} onApply={isDraftMode ? onApply : undefined} testId={testId} />
    }
  }, [isActive, onReset, onApply, isDraftMode, testId])

  return {
    items,
    header,
    footer,
    closeOnSelect: !isDraftMode
  }
}
