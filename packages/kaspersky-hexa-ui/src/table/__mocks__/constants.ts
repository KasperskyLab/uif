import { TableFilterUnitsOption } from '../../table'

export const groups = [
  'CEO',
  'Managers',
  'HR',
  'Teamleads',
  'Developers',
  'Financials',
  'Sales',
  'Unmanaged'
] as const

export const cities = [
  'Moscow',
  'Saint-Petersburg',
  'Novosibirsk',
  'Ekaterinburg',
  'Kazan',
  'Nizhniy Novgorod',
  'Krasnoyarsk',
  'Chelyabinsk',
  'Samara',
  'Ufa',
  'Rostov',
  'Omsk',
  'Krasnodar',
  'Voronezh',
  'Perm',
  'Volgograd'
] as const

export const FILE_SIZE_UNIT_FACTORS: Record<string, number> = {
  b: 1e-6,
  kb: 1e-3,
  mb: 1,
  gb: 1e3,
  tb: 1e6
}

export const SIZE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB']

export const fileSizeUnitsOptionsSelect: TableFilterUnitsOption[] = [
  { value: 'b', label: 'B' },
  { value: 'kb', label: 'KB' },
  { value: 'mb', label: 'MB' },
  { value: 'gb', label: 'GB' },
  { value: 'tb', label: 'TB' }
]

export const fileSizeUnitsOptionsSegmented: TableFilterUnitsOption[] = [
  { value: 'kb', label: 'KB' },
  { value: 'mb', label: 'MB' },
  { value: 'gb', label: 'GB' }
]
