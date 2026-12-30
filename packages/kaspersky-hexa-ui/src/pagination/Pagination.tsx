import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { Select } from '@src/select'
import { DEFAULT_TABLE_PAGE_SIZE, DEFAULT_TABLE_PAGE_SIZE_OPTIONS } from '@src/table/types'
import { Text } from '@src/typography'
import type { PaginationProps as PaginationAntdProps } from 'antd'
import PaginationAntd from 'antd/es/pagination'
import { SelectValue } from 'antd/es/select'
import cn from 'classnames'
import { TFunction } from 'i18next'
import React, { FC, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { ArrowLeft, ArrowRight } from '@kaspersky/hexa-ui-icons/16'

import styles from './Pagination.module.scss'
import { TotalSummary } from './TotalSummary'
import { PaginationProps } from './types'

const icons = {
  nextIcon: <ArrowRight />,
  prevIcon: <ArrowLeft />,
  jumpNextIcon: <>...</>,
  jumpPrevIcon: <>...</>
}

export const getPageSizeOptions = (t: TFunction<'translation', undefined>, pageSizeOptions: string[]) => pageSizeOptions.map((v) => ({
  label: `${v} / ${t('pagination.page')}`,
  value: parseInt(v)
}))

const DisabledPage = ({ pageNumber }: { pageNumber: number }) => (
  <span className={styles.pageContainer} onClick={(e) => { e.stopPropagation() }} aria-disabled={true}>
    {pageNumber}
  </span>
)

const CURSOR_PAGINATION_MIN_PAGE_COUNT = 8

export const Pagination: FC<PaginationProps> = ({
  current = 1,
  pageSize = DEFAULT_TABLE_PAGE_SIZE,
  pageSizeOptions = DEFAULT_TABLE_PAGE_SIZE_OPTIONS,
  total = 0,
  totalRoot,
  totalDisplayText,
  selected = 0,
  selectedRoot,
  showSelected = true,
  onChange,
  onShowSizeChange: customOnShowSizeChange,
  showSizeChanger = false,
  jumper = false,
  disabled = false,
  hideOnSinglePage = false,
  cursor = false,
  simple = false,
  theme,
  ...props
}: PaginationProps) => {
  const { testAttributes, ...rest } = useTestAttribute(props)
  const _totalRoot = totalRoot || total

  if (hideOnSinglePage && _totalRoot <= pageSize) {
    return null
  }

  const { t } = useTranslation()

  useEffect(() => {
    const goToInput = document.querySelector('.ant-pagination-options-quick-jumper input') as HTMLInputElement
    goToInput && goToInput.setAttribute('type', 'number')
  }, [])

  const parsedPageSizeOptions = useMemo(() => (
    getPageSizeOptions(t, pageSizeOptions)
  ), [t, pageSizeOptions])

  const itemRender: PaginationAntdProps['itemRender'] = (pageNumber, type, originalElement) => {
    const shouldEnableCursor = (
      cursor &&
      pageNumber >= CURSOR_PAGINATION_MIN_PAGE_COUNT &&
      pageNumber === Math.ceil(_totalRoot / Number(pageSize)) &&
      (pageNumber - current > 3)
    )

    return type === 'page'
      ? (shouldEnableCursor
          ? <DisabledPage pageNumber={pageNumber} />
          : <Text>{originalElement}</Text>)
      : originalElement
  }

  const onShowSizeChange = (pageSize: SelectValue) => {
    const pageSizeNum = Number(pageSize)
    const maxPage = Math.max(1, Math.ceil(_totalRoot / pageSizeNum))
    const newCurrent = current > maxPage ? maxPage : current

    onChange?.(newCurrent, pageSizeNum)

    if (customOnShowSizeChange) {
      customOnShowSizeChange(newCurrent, pageSizeNum)
    }
  }

  return (
    <div
      className={cn(getClassNameWithTheme(theme), styles.pagination)}
      aria-disabled={disabled}
      {...testAttributes}
    >
      {!simple && (
        <TotalSummary
          total={total}
          totalRoot={totalRoot}
          totalDisplayText={totalDisplayText}
          showSelected={showSelected}
          selected={selected}
          selectedRoot={selectedRoot}
          testId="total"
          klId="total"
        />
      )}
      <div className="kl6-pagination-right">
        {!(hideOnSinglePage && total <= pageSize) && (
          <PaginationAntd
            showQuickJumper={jumper}
            showSizeChanger={false}
            itemRender={itemRender}
            current={current}
            pageSize={pageSize}
            total={_totalRoot}
            showLessItems={true}
            disabled={disabled || (pageSize >= total)}
            onChange={onChange}
            locale={{ jump_to: t('pagination.goto') || 'Go to page', page: '' }}
            {...icons}
            {...rest}
          />
        )}
        {showSizeChanger && (
          <Select
            testId="select"
            value={pageSize}
            options={parsedPageSizeOptions}
            onChange={onShowSizeChange}
            disabled={disabled}
            placement="topLeft"
            virtual={false}
          />
        )}
      </div>
    </div>
  )
}
