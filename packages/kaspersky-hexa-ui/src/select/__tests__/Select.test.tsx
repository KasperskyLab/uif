import { ConfigProvider } from '@design-system/context'
import { Button } from '@src/button'
import { Tag } from '@src/tag'
import { Text } from '@src/typography'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { useState } from 'react'

import { Select } from '../Select'
import { SelectProps } from '../types'

const defaultProps = {
  options: [
    { label: 'first option', value: '1', 'kl-value': '1', 'kl-id': '1' },
    { label: 'second option', value: '2' },
    { label: 'third option', value: '3' }
  ],
  defaultValue: ['1'],
  klId: 'test-select',
  mode: 'multiple' as SelectProps['mode'],
  open: true,
  testId: 'test-id'
}

const getFirstOption = (container: HTMLElement) => container.querySelector('.ant-select-item') as HTMLDivElement

const waitForDropdown = async (klId = defaultProps.klId) => {
  const dropdownKlId = `${klId}-select-dropdown`
  await waitFor(() => screen.getByTestId(dropdownKlId))
  return screen.getByTestId(dropdownKlId)
}

function getSelectedLabel (container: HTMLElement) {
  return container.querySelector('.ant-select-selection-item')?.innerHTML
}

const getSelect = async (klId = defaultProps.klId) => {
  await waitForDropdown(klId)
  return screen.getByTestId(klId)
}

const DefaultSelect = (props: SelectProps) => (
  <ConfigProvider>
    <Select {...defaultProps} {...props} />
  </ConfigProvider>
)

describe('Select', () => {
  beforeAll(() => {
    window.ResizeObserver =
      window.ResizeObserver ||
      jest.fn().mockImplementation(() => ({
        disconnect: jest.fn(),
        observe: jest.fn(),
        unobserve: jest.fn()
      }))
  })

  test('should render', async () => {
    const { baseElement } = render(<DefaultSelect />)

    expect(await getSelect()).toBeInTheDocument()
    expect(baseElement.querySelector('[data-testid="test-id"]')).toBeInTheDocument()
  })

  test('should render footer with renderFooter prop', async () => {
    const klId = 'test-footer'
    const renderFooter = () => <><Button klId={klId} /></>
    render(<DefaultSelect renderFooter={renderFooter} />)

    await waitForDropdown()

    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should show clear button with multiselect or tags mode', () => {
    const klId = 'clear-icon'
    render(<DefaultSelect mode="tags" />)
    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should not auto clear search value with autoClearSearchValue false', async () => {
    const inputValue = defaultProps.options[0].label.substring(0, 4)
    const { container } = render(<DefaultSelect defaultValue={undefined} autoClearSearchValue={false} showSearch />)

    await waitForDropdown()

    await userEvent.type(screen.getByRole('combobox'), inputValue)
    await act(async () => { await userEvent.click(getFirstOption(container)) })

    expect((await getSelect()).querySelector('input')).toHaveValue(inputValue)
  })

  test('should be focused with autoFocus prop', async () => {
    render(<DefaultSelect autoFocus />)
    expect((await getSelect()).querySelector('input')).toHaveFocus()
  })

  test('should select defaultValue', () => {
    const defaultValue = defaultProps.options[1]
    render(<DefaultSelect open={false} defaultValue={[defaultValue.value]} />)
    expect(screen.getByText(defaultValue.label)).toBeInTheDocument()
  })

  test('should use filterOption function on searching', async () => {
    const filterOption = () => false
    const { container } = render(<DefaultSelect searchValue="test" filterOption={filterOption} />)

    await waitForDropdown()

    const selectItem = getFirstOption(container)

    expect(selectItem).not.toBeInTheDocument()
  })

  test('should sort options with filterSort function', async () => {
    const filterSort: SelectProps['filterSort'] = (optionA: unknown, optionB: unknown) => {
      const { label: a } = optionA as { label: string }
      const { label: b } = optionB as { label: string }

      if (!a || !b) {
        return 0
      }

      return a < b ? 1 : a > b ? -1 : 0
    }

    const { container } = render(<DefaultSelect filterSort={filterSort} />)

    await waitForDropdown()

    const filteredOptions = [...defaultProps.options].sort(filterSort)
    const selectItem = getFirstOption(container)
    expect(selectItem).toHaveTextContent(filteredOptions[0].label)
  })

  test('should have loader when in loading state', async () => {
    render(<DefaultSelect loading />)

    await waitForDropdown()

    expect(screen.getByTestId('loader')).toBeInTheDocument()
  })

  test('should render notFoundContent', async () => {
    const klId = 'test-not-found'
    const notFoundContent = <><Text klId={klId}>test</Text></>
    render(<DefaultSelect defaultValue={undefined} options={[]} notFoundContent={notFoundContent} />)

    await waitForDropdown()

    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should not render dropdown with open false', async () => {
    render(<DefaultSelect open={false} />)
    expect(screen.queryByTestId(`${defaultProps.klId}-select-dropdown`)).not.toBeInTheDocument()
  })

  test('should change prop value of option to show as content of select with optionLabelProp', async () => {
    const { container } = render(<DefaultSelect optionLabelProp="value" />)

    await waitFor(() => container.querySelector('.kl-components-tag-text'))

    expect(container.querySelector('.kl-components-tag-text')).toHaveTextContent(defaultProps.options[0].value.toString())
  })

  test('should have placeholder with placeholder prop', async () => {
    const placeholder = 'test-placeholder'
    const { container } = render(<DefaultSelect defaultValue={undefined} placeholder={placeholder} />)

    await waitFor(() => container.querySelector('.ant-select-selection-placeholder'))

    expect(container.querySelector('.ant-select-selection-placeholder')).toHaveTextContent(placeholder)
  })

  test('should pass searchValue as value in search input', async () => {
    const searchValue = 'test-search-value'
    const { container } = render(<DefaultSelect searchValue={searchValue} showSearch />)

    await waitFor(() => container.querySelector('.ant-select-selection-search-mirror'))

    expect(container.querySelector('.ant-select-selection-search-mirror')).toHaveTextContent(searchValue)
  })

  test('should show arrow icon with showArrow prop', async () => {
    render(<DefaultSelect showArrow />)

    await waitForDropdown()

    expect(screen.getByTestId('down-icon')).toBeInTheDocument()
  })

  test('should have current selected option as value prop', () => {
    const value = defaultProps.options[2]
    render(<DefaultSelect open={false} value={[value.value]} />)
    expect(screen.getByText(value.label)).toBeInTheDocument()
  })

  test('should have defined number of tags if maxTagCount is provided', () => {
    const value = defaultProps.options.map(({ value }) => value)
    const maxTagCount = 1
    const { container } = render(
      <DefaultSelect
        open={false}
        value={value}
        maxTagCount={maxTagCount}
        tagRender={props => <Tag {...props} className="my-custom-tag" />}
      />
    )

    expect(container.querySelectorAll('.my-custom-tag')).toHaveLength(maxTagCount)
  })

  test('should have correct placeholder with maxTagPlaceholder prop', () => {
    const value = defaultProps.options.map(({ value }) => value)
    const maxTagCount = 1
    const klId = 'test-placeholder'
    const maxTagPlaceholder = <><Text klId={klId}>test placeholder</Text></>
    render(
      <DefaultSelect
        open={false}
        value={value}
        maxTagCount={maxTagCount}
        maxTagPlaceholder={maxTagPlaceholder}
      />
    )

    expect(screen.getByTestId(klId)).toBeInTheDocument()
  })

  test('should correctly ellipse tag text with maxTagTextLength prop', async () => {
    const maxTagTextLength = 1
    const value = defaultProps.options[0]
    const { container } = render(
      <DefaultSelect
        value={[value.value]}
        maxTagTextLength={maxTagTextLength}
      />
    )

    await waitForDropdown()

    const trimmedLabel = value.label.substring(0, maxTagTextLength) + '...'
    expect(container.querySelector('.kl-components-tag-text')).toHaveTextContent(trimmedLabel)
  })

  test('should use correct prop value of option for filter if optionFilterProp is set', async () => {
    const optionFilterProp = 'value'
    const option = defaultProps.options[1]
    const { container } = render(
      <DefaultSelect
        showSearch
        searchValue={option.value.toString()}
        optionFilterProp={optionFilterProp}
      />
    )

    await waitForDropdown()

    const selectItem = getFirstOption(container)
    expect(selectItem).toHaveTextContent(option.label)
  })

  test('should call onBlur', async () => {
    const onBlur = jest.fn()
    render(<>
      <DefaultSelect autoFocus onBlur={onBlur} />
      <Button klId="test-button" />
    </>)
    await act(async () => {
      await userEvent.click(screen.getByTestId('test-button'))
    })
    expect(onBlur).toHaveBeenCalledTimes(1)
  })

  test('should call onSearch when search input value changed', async () => {
    const onSearch = jest.fn()
    render(<DefaultSelect showSearch onSearch={onSearch} />)

    await act(async () => {
      await userEvent.type(screen.getByRole('combobox'), 'f')
    })

    expect(onSearch).toHaveBeenCalledTimes(1)
  })

  it('should change value if Select is used as uncontrolled component', async () => {
    const onChange = jest.fn()
    const { container } = render(<DefaultSelect defaultValue={2} mode={undefined} onChange={onChange} />)

    await waitForDropdown()
    await act(async () => { await userEvent.click(getFirstOption(container)) })

    expect(getSelectedLabel(container)).toBe(defaultProps.options[0].label)
  })

  test('should call onChange when select value changed', async () => {
    const onChange = jest.fn()
    const { container } = render(<DefaultSelect defaultValue={2} mode={undefined} onChange={onChange} />)

    await waitForDropdown()
    await act(async () => { await userEvent.click(getFirstOption(container)) })

    expect(onChange).toHaveBeenCalledTimes(1)
  })

  test('should call onSelect when select some value', async () => {
    const onSelect = jest.fn()
    const { container } = render(<DefaultSelect defaultValue={undefined} mode={undefined} onSelect={onSelect} />)

    await waitForDropdown()
    await act(async () => { await userEvent.click(getFirstOption(container)) })

    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  test('should call onDeselect when deselect some value', async () => {
    const onDeselect = jest.fn()
    const { container } = render(<DefaultSelect onDeselect={onDeselect} />)

    await waitForDropdown()
    await act(async () => { await userEvent.click(getFirstOption(container)) })

    expect(onDeselect).toHaveBeenCalledTimes(1)
  })

  test('should call onDropdownVisibleChange when dropdown opened', async () => {
    const onDropdownVisibleChange = jest.fn()
    render(<DefaultSelect open={false} onDropdownVisibleChange={onDropdownVisibleChange} />)

    await act(async () => {
      await userEvent.click(screen.getByRole('combobox'))
    })

    expect(onDropdownVisibleChange).toHaveBeenCalledTimes(1)
  })

  test('should call onFocus when select focused', async () => {
    const onFocus = jest.fn()
    render(<DefaultSelect autoFocus onFocus={onFocus} />)

    await waitForDropdown()

    expect(onFocus).toHaveBeenCalledTimes(1)
  })

  test('should call onMouseEnter when mouse enters select', () => {
    const onMouseEnter = jest.fn()
    render(<DefaultSelect onMouseEnter={onMouseEnter} />)

    act(() => {
      fireEvent.mouseEnter(screen.getByRole('combobox'))
    })

    expect(onMouseEnter).toHaveBeenCalledTimes(1)
  })

  test('should call onMouseLeave when mouse leaves select', () => {
    const onMouseLeave = jest.fn()
    render(<DefaultSelect onMouseLeave={onMouseLeave} />)

    act(() => {
      fireEvent.mouseLeave(screen.getByRole('combobox'))
    })

    expect(onMouseLeave).toHaveBeenCalledTimes(1)
  })

  test('should call onClear when close button was clicked', async () => {
    const onClear = jest.fn()
    render(<DefaultSelect allowClear onClear={onClear} />)

    await act(async () => {
      await userEvent.click(screen.getByTestId('clear-icon'))
    })

    expect(onClear).toHaveBeenCalledTimes(1)
  })

  test('dropdown should be rendered in the select ancestor', async () => {
    render(<DefaultSelect open />)
    const dropdown = await waitForDropdown()
    const select = await getSelect()

    expect(dropdown).toBeInTheDocument()
    expect(select.parentNode).toContainElement(dropdown)
  })

  test('usePortal should render dropdown in document.body', async () => {
    render(<DefaultSelect open usePortal />)
    const dropdown = await waitForDropdown()
    const select = await getSelect()

    expect(dropdown).toBeInTheDocument()
    expect(select.parentNode).not.toContainElement(dropdown)
  })

  test('should receive test attributes', async () => {
    const testId = 'test-select'

    const { container } = render(<DefaultSelect open klId={testId} testId={testId} />)
    const dropdown = await waitForDropdown(testId)
    const select = await getSelect(testId)
    const firstItem = container.querySelector('[data-value="1"]')
    const backwardCompatibility = container.querySelector('[kl-value="1"]')
    const backwardCompatibility2 = container.querySelector('[kl-id="1"]')

    expect(select).toBeInTheDocument()
    expect(dropdown).toBeInTheDocument()
    expect(firstItem).toBeInTheDocument()
    expect(backwardCompatibility).toBeInTheDocument()
    expect(backwardCompatibility2).toBeInTheDocument()
  })

  test('should receive test attributes if options are rendered as children', async () => {
    const testId = 'test-select'

    const { container } = render(
      <ConfigProvider>
        <Select {...defaultProps} open options={undefined} testId={testId}>
          {defaultProps.options.map(option => (
            <Select.Option key={option.value} {...option} data-value={option.value}>
              {option.label}
            </Select.Option>
          ))}
        </Select>
      </ConfigProvider>
    )
    const dropdown = await waitForDropdown(testId)
    const select = await getSelect(testId)
    const firstItem = container.querySelector('[data-value="1"]')
    const backwardCompatibility = container.querySelector('[kl-value="1"]')
    const backwardCompatibility2 = container.querySelector('[kl-id="1"]')

    expect(select).toBeInTheDocument()
    expect(dropdown).toBeInTheDocument()
    expect(firstItem).toBeInTheDocument()
    expect(backwardCompatibility).toBeInTheDocument()
    expect(backwardCompatibility2).toBeInTheDocument()
  })

  // Codium AI
  it('should handle selection of multiple options', async () => {
    const onChange = jest.fn()
    const { container } = render(<DefaultSelect onChange={onChange} />)
    await waitForDropdown()

    const selectItems = container.querySelectorAll('.ant-select-item')
    expect(selectItems.length).toBeGreaterThan(1)

    for (const item of Array.from(selectItems)) {
      await act(async () => { await userEvent.click(item as HTMLDivElement) })
    }

    expect(onChange).toHaveBeenCalledTimes(selectItems.length)
  })

  it('should handle empty options array gracefully', async () => {
    const { container } = render(<DefaultSelect options={[]} />)
    const dropdown = await waitForDropdown()

    expect(dropdown).toBeInTheDocument()
    expect(container.querySelector('[data-testid="select-no-data"]')).toBeInTheDocument()
  })

  it('should handle non-unique values when allowNonUniqueValues is true', async () => {
    const onChange = jest.fn()
    const { container } = render(<DefaultSelect mode="tags" allowNonUniqueValues onChange={onChange} />)
    await waitForDropdown()

    const selectItem = getFirstOption(container)
    expect(selectItem).toBeDefined()

    if (selectItem) {
      await act(async () => { await userEvent.click(selectItem) })
      await act(async () => { await userEvent.click(selectItem) })
    }

    expect(onChange).toHaveBeenCalledTimes(2)
  })

  describe('combobox mode', () => {
    const comboboxProps: SelectProps = {
      options: [
        { label: 'apple option', value: 'apple' },
        { label: 'banana option', value: 'banana' }
      ],
      klId: 'combobox-select',
      mode: 'combobox',
      open: true,
      testId: 'combobox-test-id'
    }

    const ComboboxSelect = (props: SelectProps) => {
      const [value, setValue] = useState()
      return (
        <ConfigProvider>
          <Select {...comboboxProps} value={value} onChange={(val) => setValue(val)} {...props} />
        </ConfigProvider>
      )
    }

    test('should render search input and allow selecting an option', async () => {
      const onChange = jest.fn()
      const { container } = render(<ComboboxSelect onChange={onChange} />)

      await waitForDropdown(comboboxProps.klId)
      expect(container.querySelector('.ant-select-selector input')).toBeInTheDocument()

      await act(async () => { await userEvent.click(getFirstOption(container)) })

      expect(onChange).toHaveBeenCalledTimes(1)
    })

    test('should show custom value option and handle its selection', async () => {
      const { container } = render(<ComboboxSelect />)
      const customValue = 'pineapple'
      const selectorInput = container.querySelector('.ant-select-selection-search-input')!
      await userEvent.click(selectorInput)
      await userEvent.type(screen.getByRole('combobox'), customValue)
      await screen.findByText(customValue)

      await act(async () => { await userEvent.click(getFirstOption(container)) })

      await waitFor(() => expect(container.querySelector('.ant-select-selector input')).toHaveValue(customValue))
    })

    test('should show controlled value as input value', async () => {
      const { container } = render(<ComboboxSelect open={false} value="banana" />)

      await waitFor(() => expect(container.querySelector('.ant-select-selector input')).toHaveValue('banana'))
    })

    test('should not render multiselect checkbox', async () => {
      const { container } = render(<ComboboxSelect />)

      await waitForDropdown(comboboxProps.klId)

      expect(container.querySelector('.dropdown-v6-multi-checkbox')).not.toBeInTheDocument()
      expect(container.querySelector('.ant-select-selection-overflow')).not.toBeInTheDocument()
    })
  })
})
