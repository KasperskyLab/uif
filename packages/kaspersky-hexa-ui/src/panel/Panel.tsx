import { getChildTestAttr, useTestAttribute } from '@helpers/hooks/useTestAttribute'
import { ActionButton } from '@src/action-button'
import cn from 'classnames'
import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import {
  HidePanelLeft,
  ShowPanelLeft
} from '@kaspersky/hexa-ui-icons/16'

import PanelCSS from './PanelCSS'
import { PanelTitle } from './PanelTitle'
import { HandlePanelResizeArgs, PanelProps } from './types'

const StyledPanel = styled.div`
  ${PanelCSS}
`

const DIRECTIONS = {
  HORIZONTAL: 'horizontal',
  VERTICAL: 'vertical'
} as const

const MINIMIZED_SIZE = 64
const DEFAULT_V_SIZE = 280
const DEFAULT_H_SIZE = 180
const THRESHOLD_V = 200
const THRESHOLD_H = 150

export const Panel = ({
  children,
  className,
  testId,
  klId,
  componentType,
  resizeHandle = 'left',
  resizable = false,
  closable = true,
  minimizable = false,
  minimized: minimizedFromProp,
  onMinimize,
  onClose,
  open = true,
  title,
  titleSize = 'large',
  sectionBottom,
  elementAfter,
  initialSize,
  padding = 'large',
  parentLayout,
  onResize
}: PanelProps): JSX.Element => {
  const [hidden, setHidden] = useState(!open)
  const [minimized, setMinimized] = useState(!!minimizedFromProp)
  const { testAttributes } = useTestAttribute({ testId, klId, componentType })
  const panelRef = useRef<HTMLDivElement | null>(null)

  const setPanelProperty = (property: string, value: string) => {
    panelRef.current?.style.setProperty(property, value)
  }

  const getPanelProperty = (property: string): string => {
    return panelRef.current?.style.getPropertyValue(property).trim() as string
  }

  const direction = ['left', 'right'].includes(resizeHandle) ? DIRECTIONS.VERTICAL : DIRECTIONS.HORIZONTAL

  const setInitialSize = () => {
    const resolvedDefaultSize = direction === DIRECTIONS.HORIZONTAL ? DEFAULT_H_SIZE : DEFAULT_V_SIZE
    const memorizedSize = getPanelProperty('--panel-size-memo')
    setPanelProperty('--panel-size', memorizedSize || `${initialSize || resolvedDefaultSize}px`)
    panelRef.current?.style.removeProperty('--panel-size-memo')
  }

  const setMinimizedSize = () => {
    setPanelProperty('--panel-size-memo', getPanelProperty('--panel-size'))
    setPanelProperty('--panel-size', `${MINIMIZED_SIZE}px`)
  }

  useEffect(() => { setHidden(!open) }, [open])

  useEffect(() => {
    initialSize && setInitialSize()
  }, [initialSize])

  const closePanel = () => {
    setHidden(true)
    onClose?.()
  }

  const setMinimizedPanel = (value: boolean) => {
    onMinimize?.(value)
    setMinimized(value)
  }

  const toggleMinimizedPanel = () => {
    setMinimized(prev => {
      onMinimize?.(!prev)
      prev
        ? setInitialSize()
        : setMinimizedSize()
      return !prev
    })
  }

  const handleMouseDown: React.MouseEventHandler<HTMLElement> = (event) => {
    if (!panelRef.current) return

    const startPos = {
      x: event.clientX,
      y: event.clientY
    }

    const styles = window.getComputedStyle(panelRef.current)
    const panelWidth = parseInt(styles.width, 10)
    const panelHeight = parseInt(styles.height, 10)
    const mouseMoveDirection = ['right', 'bottom'].includes(resizeHandle) ? 1 : -1

    let onMouseMoveMinimizeState = minimized

    const handlePanelResize = ({ event, orientation = DIRECTIONS.VERTICAL }: HandlePanelResizeArgs) => {

      const resizeData = orientation === DIRECTIONS.VERTICAL
        ? {
            track: event.clientX - startPos.x,
            threshold: THRESHOLD_V,
            size: panelWidth
          }
        : {
            track: event.clientY - startPos.y,
            threshold: THRESHOLD_H,
            size: panelHeight
          }

      const panelSize = resizeData.size + resizeData.track * mouseMoveDirection
      onResize?.(panelSize)
      if (panelSize >= resizeData.threshold) {
        onMouseMoveMinimizeState && setMinimizedPanel(false)
        onMouseMoveMinimizeState = false
        setPanelProperty('--panel-size', `${panelSize}px`)
      }
      if (minimizable && panelSize < resizeData.threshold) {
        !onMouseMoveMinimizeState && setMinimizedPanel(true)
        onMouseMoveMinimizeState = true
        setPanelProperty('--panel-size', `${MINIMIZED_SIZE}px`)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (direction === DIRECTIONS.VERTICAL) handlePanelResize({ event, orientation: DIRECTIONS.VERTICAL })
      if (direction === DIRECTIONS.HORIZONTAL) handlePanelResize({ event, orientation: DIRECTIONS.HORIZONTAL })
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    if (resizable) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }
  }

  const resolveMinimizerIcon = () => (
    <ActionButton
      className={cn(
        'hexa-ui-panel-minimize',
        { 'minimize-right': resizeHandle === 'left' },
        { 'minimize-left': resizeHandle === 'right' },
        { 'minimize-bottom': resizeHandle === 'top' },
        { 'minimize-top': resizeHandle === 'bottom' }
      )}
      icon={minimized ? <ShowPanelLeft /> : <HidePanelLeft />}
      onClick={toggleMinimizedPanel}
    />
  )

  return (
    <StyledPanel
      className={cn(
        'hexa-ui-panel',
        className,
        { 'panel-horizontal': direction === DIRECTIONS.HORIZONTAL },
        { 'panel-resizable': resizable },
        { 'panel-not-resizable': !resizable },
        { 'panel-minimizable': minimizable },
        { 'panel-minimized': minimized },
        { 'panel-hidden': hidden },
        { 'panel-medium': padding === 'medium' },
        { 'panel-parent': parentLayout }
      )}
      ref={panelRef}
      {...testAttributes}
    >
      <div
        className={cn(
          'hexa-ui-panel-handle',
          { 'handle-left': resizeHandle === 'left' },
          { 'handle-right': resizeHandle === 'right' },
          { 'handle-top': resizeHandle === 'top' },
          { 'handle-bottom': resizeHandle === 'bottom' }
        )}
        onMouseDown={handleMouseDown}
      />
      {!parentLayout && (
        <div className="hexa-ui-panel-header">
          {title && <div className="hexa-ui-panel-header-title"><PanelTitle text={title} size={titleSize} /></div>}
          {elementAfter && <div className="hexa-ui-panel-header-after">{elementAfter}</div>}
          {minimizable && resolveMinimizerIcon()}
          {closable && !minimized && !parentLayout && <ActionButton className="hexa-ui-panel-close" size="large" onClick={closePanel} />}
        </div>
      )}
      {parentLayout && (
        <div className="hexa-ui-panel-parent-header">
          {minimizable && resolveMinimizerIcon()}
        </div>
      )}
      <div
        className={cn('hexa-ui-panel-container')}
        {...getChildTestAttr('body', testAttributes)}
      >
        {children}
      </div>
      {sectionBottom && !parentLayout && <div className="hexa-ui-panel-bottom">{sectionBottom}</div>}
    </StyledPanel>
  )
}
