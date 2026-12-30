import { Link } from '@src/link'
import { Search } from '@src/search'
import React, { FC, KeyboardEvent, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { getStringWithCondition, TABLE_HEADER_TEST_ID_PREFIX as TEST_ID_PREFIX } from '../helpers'

import styles from './EnumColumnFilter.module.scss'
import { EnumSearchHeaderProps } from './types'

export const EnumSearchHeader: FC<EnumSearchHeaderProps> = ({
  showSearch,
  searchString,
  autoFocus,
  onSearch,
  showSelected,
  filterName,
  testId
}) => {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  const headerTestId = getStringWithCondition(`${TEST_ID_PREFIX}-${filterName}-enum`, testId)

  useEffect(() => {
    if (!autoFocus || !showSearch) return

    const timer = setTimeout(() => ref.current?.querySelector('input')?.focus(), 0)
    return () => clearTimeout(timer)
  }, [autoFocus, showSearch])

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSearch(searchString, true)
    }
  }

  const linkText = showSelected?.active
    ? t('table.columnDropdown.showAll')
    : t('table.columnDropdown.showSelected', { count: showSelected?.count ?? 0 })

  return (
    <div ref={ref} className={styles.searchBlock}>
      {showSearch && (
        <Search
          value={searchString}
          onChange={value => onSearch(value)}
          onClearClick={() => onSearch('', true)}
          onKeyDown={handleKeyDown}
          testId={`${headerTestId}-search`}
        />
      )}
      {showSelected && (
        <div className={styles.selectedRow}>
          <Link
            size="small"
            text={linkText}
            disabled={!showSelected.active && showSelected.count === 0}
            onClick={event => {
              event.preventDefault()
              showSelected.onToggle()
            }}
            testId={`${headerTestId}-show-selected`}
          />
        </div>
      )}
    </div>
  )
}
