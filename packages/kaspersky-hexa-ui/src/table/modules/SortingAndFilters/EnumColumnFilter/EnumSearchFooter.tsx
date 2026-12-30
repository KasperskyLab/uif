import { Button } from '@src/button'
import { Space } from '@src/space'
import React, { FC } from 'react'
import { useTranslation } from 'react-i18next'

import { getStringWithCondition, TABLE_HEADER_TEST_ID_PREFIX as TEST_ID_PREFIX } from '../helpers'

import styles from './EnumColumnFilter.module.scss'
import { EnumFilterFooterProps } from './types'

export const EnumFilterFooter: FC<EnumFilterFooterProps> = ({ onReset, onApply, testId }) => {
  const { t } = useTranslation()

  return (
    <Space gap="dependent" width="100%" className={styles.enumFilterFooter}>
      {onApply && (
        <Button
          size="small"
          onClick={onApply}
          testId={getStringWithCondition(`${TEST_ID_PREFIX}-filters-apply-button`, testId)}
        >
          {t('table.columnDropdown.apply')}
        </Button>
      )}
      <Button
        size="small"
        mode="secondary"
        onClick={onReset}
        testId={getStringWithCondition(`${TEST_ID_PREFIX}-filters-reset-button`, testId)}
      >
        {t('table.columnDropdown.reset')}
      </Button>
    </Space>
  )
}
