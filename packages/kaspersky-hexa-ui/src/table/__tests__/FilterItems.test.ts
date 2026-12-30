// The barrel import must stay first: a deep entry via FilterItems re-enters './Filters'
// mid-evaluation and leaves Filters undefined in tableModules (modules/index.tsx:48).
import { EnumFilter, EnumOption, FilterOperation, FilterType } from '..'
import { getEnumOptionLabel } from '../modules/ToolbarIntegration/FilterItems'

const makeEnumFilter = (value: string): EnumFilter => ({
  name: 'taskType',
  type: FilterType.Enum,
  condition: FilterOperation.eq,
  value
})

const groupedOptions: EnumOption[] = [
  {
    value: 'admin_agent',
    label: 'Network Agent',
    options: [
      { value: 'admin_agent+_=KLNAG_TASK_SHOW_MSG', label: 'Send message to user' },
      { value: 'admin_agent+_=KLNAG_TASK_FULL_SCAN', label: 'Full scan' }
    ]
  },
  { value: 'started', label: 'Started' }
]

const deeplyGroupedOptions: EnumOption[] = [
  {
    value: 'group',
    label: 'Group',
    options: [
      {
        value: 'subgroup',
        label: 'Subgroup',
        options: [
          { value: 'group+_=LEAF', label: 'Leaf option' }
        ]
      }
    ]
  }
]

describe('getEnumOptionLabel', () => {
  test('resolves labels of top-level options', () => {
    expect(getEnumOptionLabel(makeEnumFilter('started'), { taskType: groupedOptions })).toBe('Started')
  })

  test('resolves labels of options nested in groups without logging errors', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    try {
      expect(getEnumOptionLabel(makeEnumFilter('admin_agent+_=KLNAG_TASK_SHOW_MSG'), { taskType: groupedOptions }))
        .toBe('Send message to user')
      expect(errorSpy).not.toHaveBeenCalled()
    } finally {
      errorSpy.mockRestore()
    }
  })

  test('resolves labels of options nested two levels deep', () => {
    expect(getEnumOptionLabel(makeEnumFilter('group+_=LEAF'), { taskType: deeplyGroupedOptions })).toBe('Leaf option')
  })

  test('resolves the label of a group option itself', () => {
    expect(getEnumOptionLabel(makeEnumFilter('admin_agent'), { taskType: groupedOptions })).toBe('Network Agent')
  })

  test('falls back to the raw value and logs the same error as before when the option is not found', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    try {
      expect(getEnumOptionLabel(makeEnumFilter('unknown_plugin+_=UNKNOWN'), { taskType: groupedOptions }))
        .toBe('unknown_plugin+_=UNKNOWN')
      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringContaining("Can't get label for filter"),
        expect.any(TypeError)
      )
    } finally {
      errorSpy.mockRestore()
    }
  })

  test('falls back to the raw value when the filter is missing from the options map', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    try {
      const filter = { ...makeEnumFilter('started'), name: 'status' }

      expect(getEnumOptionLabel(filter, { taskType: groupedOptions })).toBe('started')
      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringContaining("Can't get label for filter"),
        expect.any(TypeError)
      )
    } finally {
      errorSpy.mockRestore()
    }
  })

  test('falls back to the raw value when the options map is empty or undefined', () => {
    expect(getEnumOptionLabel(makeEnumFilter('started'), {})).toBe('started')
    expect(getEnumOptionLabel(makeEnumFilter('started'), undefined)).toBe('started')
  })

  test('falls back to the option value when the option has no label', () => {
    expect(getEnumOptionLabel(makeEnumFilter('noLabel'), { taskType: [{ value: 'noLabel' }] })).toBe('noLabel')
  })
})
