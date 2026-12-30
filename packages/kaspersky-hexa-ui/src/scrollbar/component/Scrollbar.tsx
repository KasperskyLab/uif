import { getClassNameWithTheme } from '@helpers/getClassNameWithTheme'
import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import cn from 'classnames'
import React, { forwardRef, useCallback, useState } from 'react'
import { Scrollbars } from 'react-custom-scrollbars-2'

import styles from './Scrollbar.module.scss'
import { ScrollbarProps } from './types'
import { useIsThumbIncreased } from './useIsThumbIncreased'

export const Scrollbar = forwardRef<Scrollbars, ScrollbarProps>((rawProps, ref) => {
  const { theme, className, ...props } = rawProps
  const { testAttributes, ...rest } = useTestAttribute(props)
  const [, setIsVerticalThumbIncreased] = useIsThumbIncreased()
  const [, setIsHorizontalThumbIncreased] = useIsThumbIncreased()

  const [isVerticalScrollable, setIsVerticalScrollable] = useState(false)
  const [isHorizontalScrollable, setIsHorizontalScrollable] = useState(false)

  const renderTrackVertical = useCallback(
    (trackProps) => (
      <div
        {...trackProps}
        className={cn(styles.trackVertical, { [styles.hidden]: !isVerticalScrollable })}
      />
    ),
    [isVerticalScrollable]
  )

  const renderTrackHorizontal = useCallback(
    (trackProps) => (
      <div
        {...trackProps}
        className={cn(styles.trackHorizontal, { [styles.hidden]: !isHorizontalScrollable })}
      />
    ),
    [isHorizontalScrollable]
  )

  const renderThumbVertical = useCallback(
    (thumbProps) => (
      <div
        {...thumbProps}
        className={styles.thumbVertical}
        onMouseDownCapture={() => setIsVerticalThumbIncreased(true)}
      />
    ),
    [setIsVerticalThumbIncreased]
  )

  const renderThumbHorizontal = useCallback(
    (thumbProps) => (
      <div
        {...thumbProps}
        className={styles.thumbHorizontal}
        onMouseDownCapture={() => setIsHorizontalThumbIncreased(true)}
      />
    ),
    [setIsHorizontalThumbIncreased]
  )

  const { onUpdate } = props
  const handleUpdate = useCallback((values) => {
    setIsVerticalScrollable(values.scrollHeight > values.clientHeight)
    setIsHorizontalScrollable(values.scrollWidth > values.clientWidth)

    onUpdate?.(values)
  }, [onUpdate])

  const renderView = useCallback(
    (viewProps) => <div {...viewProps} className={styles.view} />,
    []
  )

  return (
    <Scrollbars
      renderTrackVertical={renderTrackVertical}
      renderTrackHorizontal={renderTrackHorizontal}
      renderThumbVertical={renderThumbVertical}
      renderThumbHorizontal={renderThumbHorizontal}
      renderView={renderView}
      onUpdate={handleUpdate}
      className={getClassNameWithTheme(className, theme)}
      ref={ref}
      {...testAttributes}
      {...rest}
    />
  )
})

Scrollbar.displayName = 'Scrollbar'
