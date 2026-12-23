import { Meta, StoryObj } from '@storybook/react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'

import { Select } from '../Select'
import { SelectProps } from '../types'

type Option = { value: string; label: string }

type MockFilterValuesResponse = {
  items: Option[]
  page: number
  count: number
}

type MockFilterParams = {
  pagination: { limit: number; page: number }
  search?: string
}

const PAGE_SIZE = 50
const FIRST_PAGE = 1
const MOCK_TOTAL = 230
const MOCK_DELAY_MS = 400

const MOCK_ALL_ITEMS: Option[] = Array.from({ length: MOCK_TOTAL }, (_, i) => ({
  value: `category_${i + 1}`,
  label: `Category ${i + 1}`
}))

const fetchMockFilterValues = (filter: MockFilterParams): Promise<MockFilterValuesResponse> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const { pagination, search } = filter
      const normalized = search?.trim().toLowerCase()
      const filtered = normalized
        ? MOCK_ALL_ITEMS.filter((item) => item.label.toLowerCase().includes(normalized))
        : MOCK_ALL_ITEMS

      const limit = pagination.limit ?? PAGE_SIZE
      const page = pagination.page ?? FIRST_PAGE
      const start = (page - 1) * limit

      resolve({
        items: filtered.slice(start, start + limit),
        page,
        count: filtered.length
      })
    }, MOCK_DELAY_MS)
  })

const useMockFilterValues = (filter: MockFilterParams) => {
  const [data, setData] = useState<MockFilterValuesResponse | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetchMockFilterValues(filter).then((response) => {
      if (!cancelled) {
        setData(response)
        setIsLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [filter])

  return { data, isLoading }
}

type ServerPaginatedSelectProps = {
  mode?: SelectProps['mode']
}

const ServerPaginatedSelect = ({ mode }: ServerPaginatedSelectProps) => {
  const [page, setPage] = useState(FIRST_PAGE)
  const [searchValue, setSearchValue] = useState<string>('')
  const [items, setItems] = useState<Option[]>([])

  const filter = useMemo<MockFilterParams>(
    () => ({
      pagination: { limit: PAGE_SIZE, page },
      search: searchValue
    }),
    [page, searchValue]
  )

  const { data, isLoading } = useMockFilterValues(filter)

  useEffect(() => {
    if (!data) {
      return
    }

    const nextItems: Option[] = data.items.map((item) => ({
      label: item.label,
      value: item.value
    }))

    setItems((prev) => (data.page === FIRST_PAGE ? nextItems : [...prev, ...nextItems]))
  }, [data])

  const hasMore = PAGE_SIZE * (data?.page ?? FIRST_PAGE) < (data?.count ?? 0)

  const handleLoadMore = useCallback(() => {
    if (hasMore) {
      setPage((prev) => prev + 1)
    }
  }, [hasMore])

  const handleSearch = useCallback((value: string) => {
    setSearchValue(value)
    setPage(FIRST_PAGE)
  }, [])

  return (
    <Select
      options={items}
      loading={isLoading}
      virtual
      hasMore={hasMore}
      onLoadMore={handleLoadMore}
      showSearch
      searchValue={searchValue}
      onSearch={handleSearch}
      mode={mode}
      autoClearSearchValue
    />
  )
}

const meta: Meta<ServerPaginatedSelectProps> = {
  title: 'Hexa UI Components/Select/Load more',
  component: ServerPaginatedSelect,
  tags: ['!autodocs']
}

export default meta

type Story = StoryObj<ServerPaginatedSelectProps>

/**
 * Баг 1: onLoadMore перестает срабатывать после второй страницы.
 * Шаги: открыть Select → прокрутить до конца (страница 2) → прокрутить до конца снова →
 * страница 3 не подгружается.
 */
export const LoadMoreStopsAfterSecondPage: Story = {
  args: {}
}

/**
 * Баг 2: при mode="tags" во время подгрузки рядом с лоадером виден текст Add: "".
 * Шаги: открыть Select → прокрутить до конца → смотреть на подгрузку страницы 2.
 */
export const TagsModeAddTextDuringLoad: Story = {
  args: { mode: 'tags' }
}

/**
 * Баг 3: лоадер при подгрузке внизу списка выровнен влево, а не по центру.
 * Шаги: открыть Select → прокрутить до конца списка → смотреть на лоадер внизу.
 */
export const LoaderAlignmentAtBottom: Story = {
  args: {}
}