import { AdditionalContent } from '@helpers/components/AdditionalContent'
import { usePopupConfig } from '@helpers/components/PopupConfigProvider'
import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useId } from '@helpers/hooks/useId'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { FormLabel } from '@src/form-label'
import AntdCheckbox from 'antd/es/checkbox'
import cn from 'classnames'
import React, { FC } from 'react'

import styles from './Checkbox.module.scss'
import {
  CheckboxGroupProps,
  CheckboxOption,
  CheckboxProps
} from './types'

export const Checkbox = ({
  className,
  invalid,
  children,
  disabled,
  readonly,
  required,
  theme,
  tooltip,
  mode = 'primary',
  description,
  dependentElement,
  id,
  ...rawProps
}: CheckboxProps): JSX.Element => {
  const { testAttributes, ...rest } = useTestAttribute(rawProps)
  const uid = id || useId()

  const config = usePopupConfig()

  return (
    <div {...testAttributes} className="kl6-checkbox-wrapper">
      <AntdCheckbox
        id={uid}
        disabled={disabled || readonly}
        className={cn(getClassNameWithTheme(className, theme), styles.checkbox, {
          'kl6-checkbox-invalid': invalid,
          'kl6-checkbox-readonly': readonly
        })}
        role="checkbox"
        {...rest}
      >
        {typeof children === 'string'
          ? (
              <FormLabel
                disabled={disabled}
                readOnly={readonly}
                required={required}
                tooltip={tooltip}
                mode={mode}
                htmlFor={uid}
                getPopupContainer={
                  config.getPopupContainer ??
                  (triggerNode => config.usePortal ? document.body : triggerNode.parentElement!)
                }
              >
                {children}
              </FormLabel>
            )
          : children
        }
      </AntdCheckbox>
      <AdditionalContent description={description} dependentElement={dependentElement} />
    </div>
  )
}

export const CheckboxGroup: FC<CheckboxGroupProps> = ({
  direction = 'vertical',
  options,
  className,
  role = 'checkbox-group',
  onChange,
  theme,
  ...rawProps
}: CheckboxGroupProps) => {
  const { testAttributes, ...rest } = useTestAttribute(rawProps)
  const groupProps = { ...rest, role }

  return (
    <AntdCheckbox.Group
      {...testAttributes}
      {...groupProps}
      onChange={onChange}
      className={cn(getClassNameWithTheme(className, theme), styles.checkboxGroup, styles[direction], {
        'kl6-checkbox-group-vertical': direction === 'vertical',
        'kl6-checkbox-group-horizontal': direction === 'horizontal'
      })}
    >
      {options?.map((option: CheckboxOption) => {
        return (
          <Checkbox
            {...rest}
            key={option.value}
            value={option.value}
            disabled={(option.disabled && !rest.readonly) || rest.disabled}
            readonly={(option.readonly && !rest.disabled) || rest.readonly}
            mode={option.mode || rest.mode}
            description={option.description}
            invalid={option.invalid || rest.invalid}
            klId={`${rawProps.klId}-${option.value}`}
            testId={`${rawProps.testId}-${option.value}`}
          >
            {option.label}
          </Checkbox>
        )
      })}
    </AntdCheckbox.Group>
  )
}

Checkbox.Group = CheckboxGroup
