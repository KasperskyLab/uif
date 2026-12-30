import { css } from 'styled-components'

/**
 * @deprecated Use the `@mixin browser-scrollbar` instead.
 */
export const scrollbarCss = css`
  ::-webkit-scrollbar {
    height: 8px;
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background-color: transparent;
    border-radius: var(--radius--s);
  }

  ::-webkit-scrollbar-thumb {
    background-color: var(--bg--neutral--level_4);
    border-radius: var(--radius--s);
  }

  ::-webkit-scrollbar-track:hover {
    background-color: var(--bg--neutral--level_2_hover);
  }

  ::-webkit-scrollbar-thumb:hover {
    background-color: var(--bg--neutral--level_4_active);
  }

  ::-webkit-scrollbar-track:active {
    background-color: var(--bg--neutral--level_3_hover);
  }

  ::-webkit-scrollbar-thumb:active {
    background-color: var(--bg--neutral--level_5_hover);
  }

  ::-webkit-scrollbar-corner {
    background-color: transparent;
  }

  scrollbar-color: var(--bg--neutral--level_4) transparent;
`
