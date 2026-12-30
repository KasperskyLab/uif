import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { FC } from 'react'

import { Tooltip } from '../tooltip'

import styles from './SegmentedButton.module.scss'
import { SegmentedButtonItemProps } from './types'

export const SegmentedButtonItem: FC<SegmentedButtonItemProps> = ({
  className,
  id,
  text,
  selectedValues,
  onChange,
  value,
  componentsBefore,
  componentsAfter,
  disabled,
  testId,
  tooltip,
  klId,
  theme,
  type,
  size = 'medium',
  ...props
}) => {
  const { testAttributes } = useTestAttribute({ ...props, testId, klId })
  const isChecked = selectedValues.includes(value)

  const button = (
    <div
      className={cn(
        getClassNameWithTheme(className, theme),
        'SegmentedButtonItem',
        styles[size],
        {
          'kl6-segmentedButton-item-disabled': disabled,
          'kl6-segmentedButton-item-checked': isChecked,
          [styles.typeRadio]: type === 'radio'
        }
      )}
      data-checked={isChecked}
      data-value={value}
      {...testAttributes}
    >
      <label
        htmlFor={id}
        data-testid={`${testId}-label`}
      >
        <input
          {...props}
          type={type}
          id={id}
          onChange={
            !disabled
              ? e => onChange(e.target.value, selectedValues)
              : undefined
          }
          data-testid={testId + '-input'}
          data-checked={isChecked}
          checked={isChecked}
          value={value}
          disabled={disabled}
          className="kl6-segmentedButton-item-input"
        />
        {
          componentsBefore && (
            <div className="kl6-segmentedButton-item-additional">
              {componentsBefore}
            </div>
          )
        }
        <div className="kl6-segmentedButton-item-text" data-testid={testId + '-label-value'} >{text}</div>
        {
          componentsAfter && (
            <div className="kl6-segmentedButton-item-additional">
              {componentsAfter}
            </div>
          )
        }
      </label>
    </div>
  )

  if (tooltip) {
    return (
      <Tooltip text={tooltip}>
        {button}
      </Tooltip>
    )
  }

  return button
}
