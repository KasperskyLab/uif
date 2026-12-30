import { generateId } from '@helpers/generateId'
import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { FC, useCallback, useMemo } from 'react'

import styles from './SegmentedButton.module.scss'
import { SegmentedButtonItem } from './SegmentedButtonItem'
import { SegmentedButtonOptionMapped, SegmentedButtonProps } from './types'

export const SegmentedButton: FC<SegmentedButtonProps> = ({
  type = 'radio',
  theme,
  size,
  className,
  disabled,
  items,
  value,
  onChange,
  isStretch,
  style,
  ...props
}) => {
  const optionsGroupId = useMemo(() => generateId(), [])
  const { testAttributes } = useTestAttribute(props)
  const isTypeCheckbox = type === 'checkbox'
  const isTypeRadio = type === 'radio'

  const onItemClick = useCallback((handledValue: string, selectedValues: string[]) => {
    if (type === 'checkbox') {
      if (selectedValues.includes(handledValue)) {
        onChange(selectedValues.filter(value => value !== handledValue))
      } else {
        onChange([...selectedValues, handledValue])
      }
    } else if (!selectedValues.includes(handledValue)) {
      onChange([handledValue])
    }
  }, [onChange, type])

  const mappedItems: SegmentedButtonOptionMapped[] = useMemo(() => items.map(item => ({
    ...item,
    id: item.id ?? `${optionsGroupId}-${encodeURIComponent(item.value)}`,
    name: optionsGroupId
  })), [items, optionsGroupId])

  return (
    <div
      className={cn(
        getClassNameWithTheme(className, theme),
        'kl6-segmented-button',
        {
          'type-checkbox': isTypeCheckbox,
          'type-radio': isTypeRadio,
          [styles.isStretch]: isStretch
        }
      )}
      style={style}
      {...testAttributes}
    >
      {
        mappedItems.map((item: SegmentedButtonOptionMapped) => (
          <SegmentedButtonItem
            key={item.id}
            type={type}
            selectedValues={value}
            onChange={onItemClick}
            theme={theme}
            size={size}
            {...item}
            disabled={disabled || item.disabled}
          />
        ))
      }
    </div>
  )
}
