import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { TestingProps } from '@helpers/typesHelpers'
import { Tooltip } from '@src/tooltip'
import React, { FC, HTMLAttributes } from 'react'
import { useTranslation } from 'react-i18next'

import { Text } from '../typography'

import styles from './Pagination.module.scss'
import { PaginationProps } from './types'

type TotalSummaryProps = Pick<
  PaginationProps,
  'total' | 'totalRoot' | 'totalDisplayText' | 'selected' | 'selectedRoot' | 'showSelected'
> & TestingProps

function isDefined<T> (value: T | undefined): value is T {
  return value !== undefined
}

function TooltipText (props: HTMLAttributes<HTMLSpanElement>): JSX.Element {
  return <span className={styles.tooltipLine} {...props} />
}

export const TotalSummary: FC<TotalSummaryProps> = (props) => {
  const { total, totalRoot, selected, showSelected, selectedRoot, totalDisplayText, testAttributes } = useTestAttribute(props)
  const { t } = useTranslation()

  const isTree = isDefined(totalRoot) || isDefined(selectedRoot)

  const totalValue = isTree && isDefined(totalRoot) && isDefined(total)
    ? `${totalRoot} / ${total}`
    : (totalRoot ?? total)
  const selectedValue = isDefined(selectedRoot)
    ? `${selectedRoot} / ${selected}`
    : selected

  const content = (
    <Text className={styles.total} {...testAttributes}>
      <Text color="secondary" className={styles.totalLabel}>
        {t('pagination.totalLabel')}
      </Text>
      {totalDisplayText ?? totalValue}
      {showSelected && isDefined(selected) && (
        <>
          <Text color="secondary" className={styles.totalLabel}>
            {t('pagination.selectedLabel')}
          </Text>
          {selectedValue}
        </>
      )}
    </Text>
  )

  if (!isTree) {
    return content
  }

  const tooltipText = (
    <>
      {isDefined(totalRoot) && (
        <TooltipText>{t('pagination.selectedTooltipRootsTotal', { roots: totalRoot })}</TooltipText>
      )}
      {isDefined(total) && (
        <TooltipText>{t('pagination.selectedTooltipTotal', { total })}</TooltipText>
      )}
      {isDefined(selectedRoot) && showSelected && (
        <TooltipText>{t('pagination.selectedTooltipRoots', { roots: selectedRoot })}</TooltipText>
      )}
      {isDefined(selected) && showSelected && (
        <TooltipText>{t('pagination.selectedTooltipRows', { rows: selected })}</TooltipText>
      )}
    </>
  )

  return (
    <Tooltip text={tooltipText} placement="topRight">
      {content}
    </Tooltip>
  )
}
