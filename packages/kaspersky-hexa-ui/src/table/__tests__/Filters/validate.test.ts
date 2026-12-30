import { isEmptyValue, validate } from '../../modules/Filters/helpers'
import { FilterOperation, FilterType, TextFilter } from '../../modules/Filters/types'

describe('sidebar filter validation', () => {
  const textFilter = (value: string): TextFilter & { id: string } => ({
    id: 'text',
    name: 'name',
    type: FilterType.Text,
    condition: FilterOperation.eq,
    value
  })

  it.each(['', ' ', '   ', '\t\n', '\u00a0'])('rejects blank text %j', value => {
    expect(validate([textFilter(value)])).toEqual([
      { id: 'text', validationMessage: 'table.columnsSettings.filtering.validation.emptyValue' }
    ])
  })

  it('rejects blank text in nested groups', () => {
    expect(validate([{ id: 'outer', items: [{ id: 'inner', items: [textFilter(' ')] }] }]))
      .toEqual([{ id: 'text', validationMessage: 'table.columnsSettings.filtering.validation.emptyValue' }])
  })

  it.each(['Vulnerability scanning', ' name ', '0'])('preserves valid text %j', value => {
    const filter = textFilter(value)
    expect(validate([filter])).toEqual([])
    expect(filter.value).toBe(value)
  })

  it.each([FilterOperation.empty, FilterOperation.nempty] as const)('allows %s without text', condition => {
    expect(validate([{ ...textFilter(' '), condition }])).toEqual([])
  })

  it('preserves zero and false', () => {
    expect(validate([
      {
        id: 'number',
        name: 'count',
        type: FilterType.Number,
        condition: FilterOperation.eq,
        value: 0
      },
      {
        id: 'boolean',
        name: 'enabled',
        type: FilterType.Boolean,
        condition: FilterOperation.eq,
        value: false
      }
    ])).toEqual([])
  })

  it('does not change the meaning of an empty cell', () => {
    expect(isEmptyValue(' ')).toBe(false)
  })
})
