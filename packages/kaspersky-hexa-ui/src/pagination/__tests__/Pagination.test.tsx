import { ConfigProvider } from '@design-system/context'
import { ThemeKey } from '@design-system/types'
import { localization } from '@helpers/localization'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { TFunction } from 'i18next'
import React from 'react'

import { getPageSizeOptions, Pagination } from '../Pagination'
import { PaginationProps } from '../types'

const defaultProps = {
  klId: 'test-pagination',
  defaultCurrent: 1,
  onChange: () => undefined,
  testId: 'test-pagination',
  total: 500
}

const getByComponentId = (container: HTMLElement, testId = defaultProps.testId) => container.querySelector(
  `[data-testid="${testId}"]`
)

const DefaultPagination = (props: PaginationProps) => (
  <ConfigProvider theme={ThemeKey.Light} locale="en-us">
    <Pagination {...defaultProps} {...props} />
  </ConfigProvider>
)

const getSummary = (container: HTMLElement) => container.querySelector('[data-testid="total"]')

describe('Pagination', () => {
  const locale = localization['en-us'].translation.pagination

  test('should render', () => {
    const { container } = render(<DefaultPagination />)

    expect(getByComponentId(container)).toBeInTheDocument()
    expect(container.querySelector(`[data-testid="${defaultProps.testId}"]`)).toBeInTheDocument()
  })

  test('should correctly set current value', () => {
    const current = 2
    const { container } = render(<DefaultPagination current={current} />)

    const activeItem = getByComponentId(container)
      ?.querySelectorAll('.ant-pagination-item')
      ?.[current - 1]

    expect(activeItem).toHaveClass('ant-pagination-item-active')
  })

  test('should correctly set pageSize', () => {
    const total = 40
    const pageSize = 20
    const numberOfPages = Math.ceil(total / pageSize)

    const { container } = render(<DefaultPagination total={total} pageSize={pageSize} />)

    const pages = getByComponentId(container)
      ?.querySelectorAll('.ant-pagination-item')

    expect(pages?.length).toBe(numberOfPages)
  })

  test('should be disabled with disabled true', () => {
    const { container } = render(<DefaultPagination disabled />)
    expect(getByComponentId(container)).toHaveAttribute('aria-disabled', 'true')
  })

  test('should hide paged with hideOnSinglePage true', () => {
    const total = 10
    const pageSize = 100
    const { container } = render(<DefaultPagination total={total} pageSize={pageSize} hideOnSinglePage />)

    expect(container.querySelector('.ant-pagination')).not.toBeInTheDocument()
  })

  test('should correctly set pageSizeOptions', async () => {
    const pageSizeOptions = ['20', '50']
    const { container } = render(<DefaultPagination pageSizeOptions={pageSizeOptions} showSizeChanger />)

    act(() => {
      const select = container.querySelector('[data-testid="select"]')?.firstElementChild
      if (select) {
        fireEvent.mouseDown(select)
      }
    })
    const options = container.querySelectorAll('.ant-select-item') || []
    const optionsContent = Array.from(options).map(({ textContent }) => textContent)

    const t = () => 'page'

    expect(optionsContent)
      .toStrictEqual(
        getPageSizeOptions(t as unknown as TFunction<'translation', undefined>, pageSizeOptions).map(({ label }) => label)
      )
  })

  test('should show select with showSizeChanger true', () => {
    const { container } = render(<DefaultPagination showSizeChanger />)

    expect(container.querySelector('[data-testid="select"]')).toBeInTheDocument()
  })

  test('should correctly show total number of elements', () => {
    const total = 1000
    const { container } = render(<DefaultPagination total={total} />)

    const totalContainer = container.querySelector('[data-testid="total"]')
    expect(totalContainer?.textContent?.includes(total.toString())).toBeTruthy()
  })

  test('should call onChange when the page number is changed', () => {
    const onChange = jest.fn()
    const { container } = render(<DefaultPagination onChange={onChange} />)

    const secondPage = getByComponentId(container)
      ?.querySelectorAll('.ant-pagination-item')?.[1] as HTMLDivElement

    secondPage.click()

    expect(onChange).toHaveBeenCalledTimes(1)
  })

  test('should call onShowSizeChange when the page', () => {
    const onShowSizeChange = jest.fn()
    const { container } = render(<DefaultPagination showSizeChanger onShowSizeChange={onShowSizeChange} />)

    act(() => {
      const select = container.querySelector('[data-testid="select"]')?.firstElementChild
      if (select) {
        fireEvent.mouseDown(select)
      }
    })
    const secondOption = container.querySelectorAll('.ant-select-item')?.[0] as HTMLDivElement
    secondOption.click()

    expect(onShowSizeChange).toHaveBeenCalledTimes(1)
  })

  test('should render summary by default', () => {
    const total = 10
    const { container } = render(<DefaultPagination total={total} />)
    expect(getSummary(container)).toHaveTextContent(`Total: ${total}`)
  })

  test('should not render summary if it is in simple mode', () => {
    const total = 10
    const { container } = render(<DefaultPagination total={10} simple={true} />)
    expect(getSummary(container)).not.toBeInTheDocument()
  })

  describe('when rendered summary', () => {
    const total = 100

    test('should show selected value by default', () => {
      const { container } = render(<DefaultPagination total={total} />)
      expect(getSummary(container)).toHaveTextContent(`Total: ${total}`)
      expect(getSummary(container)).toHaveTextContent('Selected: 0')
    })

    test('should not show selected value if selection is not possible', () => {
      const { container } = render(<DefaultPagination total={total} showSelected={false} />)
      expect(getSummary(container)).toHaveTextContent(`Total: ${total}`)
      expect(getSummary(container)).not.toHaveTextContent('Selected:')
    })
  })

  describe('when rendered summary with tree props', () => {
    const total = 100
    const totalRoot = 20

    test('should show total with root value when totalRoot passed', () => {
      const { container } = render(<DefaultPagination total={total} totalRoot={totalRoot} />)

      const summary = getSummary(container)

      expect(summary).toHaveTextContent(`Total: ${totalRoot} / ${total}`)
    })

    test('should show selected with roots value when selectedRoot passed', () => {
      const selected = 25
      const selectedRoot = 3
      const { container } = render(
        <DefaultPagination total={total} selected={selected} selectedRoot={selectedRoot} />
      )

      const summary = getSummary(container)

      expect(summary).toHaveTextContent(`Selected: ${selectedRoot} / ${selected}`)
    })

    test('should show total and selected with roots values when tree props passed', () => {
      const selected = 25
      const selectedRoot = 3
      const { container } = render(
        <DefaultPagination
          total={total}
          totalRoot={totalRoot}
          selected={selected}
          selectedRoot={selectedRoot}
        />
      )

      const summary = getSummary(container)

      expect(summary).toHaveTextContent(`Total: ${totalRoot} / ${total}`)
      expect(summary).toHaveTextContent(`Selected: ${selectedRoot} / ${selected}`)
    })

    test('should not show selected with roots value if selection is not possible', () => {
      const { container } = render(
        <DefaultPagination total={total} totalRoot={totalRoot} showSelected={false} />
      )

      const summary = getSummary(container)

      expect(summary).toHaveTextContent(`Total: ${totalRoot} / ${total}`)
      expect(summary).not.toHaveTextContent('Selected:')
    })
  })

  describe('when rendered tooltip for tree summary', () => {
    test('should show total and selected details in tooltip', async () => {
      const total = 100
      const totalRoot = 20
      const selected = 25
      const selectedRoot = 3
      const { container } = render(
        <DefaultPagination
          total={total}
          totalRoot={totalRoot}
          selected={selected}
          selectedRoot={selectedRoot}
        />
      )

      fireEvent.mouseOver(getSummary(container) as Element)

      expect(await screen.findByText(locale.selectedTooltipRootsTotal.replace('{{roots}}', totalRoot), undefined)).toBeInTheDocument()
      expect(screen.getByText(locale.selectedTooltipTotal.replace('{{total}}', total))).toBeInTheDocument()
      expect(screen.getByText(locale.selectedTooltipRoots.replace('{{roots}}', selectedRoot))).toBeInTheDocument()
      expect(screen.getByText(locale.selectedTooltipRows.replace('{{rows}}', selected))).toBeInTheDocument()
    })
  })

  // Codium AI
  it('should handle case when total is 0', () => {
    const total = 0
    const { container } = render(<DefaultPagination total={total} />)
    const totalContainer = getSummary(container)

    expect(totalContainer?.textContent).toContain(`Total: ${total}`)
    expect(totalContainer?.textContent).toContain(`Selected: ${total}`)
  })

  it('should handle case when pageSizeOptions is an empty array', () => {
    const pageSizeOptions: any[] = []
    const { container } = render(<DefaultPagination pageSizeOptions={pageSizeOptions} showSizeChanger />)
    act(() => {
      const select = container.querySelector('[data-testid="select"]')?.firstElementChild
      if (select) {
        fireEvent.mouseDown(select)
      }
    })
    const options = container.querySelectorAll('.ant-select-item')
    expect(options.length).toBe(0)
  })
})
