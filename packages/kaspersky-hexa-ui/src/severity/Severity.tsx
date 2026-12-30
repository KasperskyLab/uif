import { useTestAttribute } from '@helpers/hooks/useTestAttribute'
import React, { FC } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { Tag } from '../tag'

import { severityTextLocalization } from './localization'
import { SeverityCss } from './severityCss'
import { SeverityProps } from './types'
import { useThemedSeverity } from './useThemedSeverity'

const StyledSeverity = styled(Tag).withConfig({
  shouldForwardProp: (prop) => !['cssConfig'].includes(prop)
})`
  ${SeverityCss}
`

export const Severity: FC<SeverityProps> = (rawProps) => {
  const {
    children,
    mode,
    testAttributes,
    ...rest
  } = useTestAttribute(useThemedSeverity(rawProps))
  const { t } = useTranslation()

  return (
    <StyledSeverity {...testAttributes} {...rest}>
      {children || t(severityTextLocalization[mode])}
    </StyledSeverity>
  )
}
