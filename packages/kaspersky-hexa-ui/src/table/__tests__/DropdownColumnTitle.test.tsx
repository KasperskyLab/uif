import { screen, configure } from '@testing-library/react'

import { DropdownItemProps } from '@src/dropdown'
import { TableColumn } from '..'
import { TableTestingClass } from '../test-utils/TableTestingClass'

configure({ testIdAttribute: 'data-testid' })

const TEST_ID = 'test-table'

interface Row {
  key: string,
  fullname: string
}

const data: Row[] = [
  { key: '1', fullname: 'Иван Иванов' },
  { key: '2', fullname: 'Петр Петров' }
]

describe('DropdownColumnTitle', () => {
  it('показывает пункты сортировки asc/desc, если колонка isSortable', async () => {
    const columns: TableColumn<Row>[] = [
      { key: 'fullname', dataIndex: 'fullname', title: 'Fullname', isSortable: true }
    ]

    const table = await TableTestingClass.render<Row>({ dataSource: data, columns, testId: TEST_ID })

    await table.header.openColumnDropdown('fullname')

    expect(await screen.findByTestId(`${TEST_ID}-table-header-dropdown-fullname-sorting-asc`)).toBeInTheDocument()
    expect(screen.getByTestId(`${TEST_ID}-table-header-dropdown-fullname-sorting-desc`)).toBeInTheDocument()
  })

  it('показывает customDropdownItems в дропдауне колонки без фильтров и сортировки', async () => {
    const customDropdownItems: DropdownItemProps[] = [
      { key: 'export', testId: 'custom-export-item', children: 'Export' },
      { key: 'import', testId: 'custom-import-item', children: 'Import' }
    ]

    const columns: TableColumn<Row>[] = [
      { key: 'fullname', dataIndex: 'fullname', title: 'Fullname', isSortable: true },
      { key: 'actions', title: 'Actions', customDropdownItems }
    ]

    const table = await TableTestingClass.render<Row>({ dataSource: data, columns, testId: TEST_ID })

    expect(table.header.getDropdownArrow('actions')).toBeInTheDocument()

    await table.header.openColumnDropdown('actions')

    expect(await screen.findByTestId('custom-export-item')).toBeInTheDocument()
    expect(screen.getByTestId('custom-import-item')).toBeInTheDocument()
    expect(screen.queryByTestId(`${TEST_ID}-table-header-dropdown-actions-sorting-asc`)).not.toBeInTheDocument()
  })
})
