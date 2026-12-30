import { shouldForwardProp } from '@helpers/shouldForwardProp'
import { Button } from '@src/button'
import {
  Dropdown,
  DropdownItemProps,
  DropdownProps
} from '@src/dropdown'
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { ArrowDownMini, Filter, Sort2, Sort3 } from '@kaspersky/hexa-ui-icons/16'

import { TableRecord } from '../../types'
import {
  convertColumnFiltersToFilterFromColumn,
  isEnumServerMode,
  isFilterConfig,
  isFilterFromColumn,
  isSameItem
} from '../Filters/helpers'
import { DropdownColumnTitleProps, SortType } from '../SortingAndFilters'

import { useEnumColumnFilter } from './EnumColumnFilter'
import {
  FilterRow,
  getStringWithCondition,
  TABLE_HEADER_TEST_ID_PREFIX as TEST_ID_PREFIX
} from './helpers'

const StyledColumn = styled.div.withConfig<{
  isPressed?: boolean
}>({
  shouldForwardProp
})`
  color: var(--table_cell--text--enabled);
  cursor: pointer;
  max-width: 100%;
  
  &:hover {
    background: var(--table_cell_header--bg--hover);
  }
  
  &:active {
    background: var(--table_cell_header--bg--active);
  }

  ${(props) => props.isPressed && `
    background: var(--table_cell_header--bg--hover);
  `}
`

const TitleLine = styled.div`
  display: inline-grid;
  grid-template-columns: minmax(0, auto) max-content;
  align-items: center;
  gap: var(--spacing--gap_dependent);

  &&& .table-header-title .hexa-ui-ellipsis {
    display: inline-grid;
    width: auto;
  }

  .table-header-icon {
    height: 16px;
    flex: 0 0 auto;
  }
`

export const DropdownColumnTitle = function DropdownColumnTitleComponent <T extends TableRecord = TableRecord> ({
  testId,
  klId,
  columnKey,
  filterName = columnKey,
  title,
  columnId,
  columnServerField,
  isSortable,
  sortingAttributes,
  filters: availableFilters,
  showEnumFiltersInColumn,
  filterApi,
  enumFilterType,
  hasMultichoiceEnumFilter,
  onDropdownFiltersChange,
  activeSorting,
  setActiveSorting,
  closeDropdownOnSelect = true,
  showFilterIcon,
  allowMultipleFilters,
  customDropdownItems
}: DropdownColumnTitleProps<T>): React.ReactElement {
  const groupId = `column.${columnKey}`

  const { t } = useTranslation()

  const [dropdownOpened, setDropdownOpened] = useState(false)
  const [filters, setFilters] = useState(filterApi?.getRootGroupFilters()!)

  const closeDropdown = useCallback(() => setDropdownOpened(false), [])

  useEffect(() => {
    if (!filterApi) return

    const setFiltersCallback = () => setFilters(filterApi.getRootGroupFilters())

    setFiltersCallback()

    return filterApi.subscribe(setFiltersCallback)
  }, [filterApi])

  const filterItems: DropdownItemProps[] | false = useMemo(() => {
    if (availableFilters && filterApi) {
      const filterGroupItems = filterApi.getGroupItems(groupId)

      return availableFilters.map((availableFilter, index) => {
        const filterFromColumn = {
          ...convertColumnFiltersToFilterFromColumn(availableFilter, columnKey),
          isUserDefined: true
        }

        const isChecked = !!filterGroupItems
          ?.filter(filter => isSameItem(filter, filterFromColumn))
          .length

        const onClick = () => {
          if (allowMultipleFilters) {
            if (isChecked) {
              filterApi.removeFilter(filterFromColumn, groupId)
            } else {
              filterApi.addFilter(filterFromColumn, groupId)
            }
          } else {
            if (isChecked) {
              filterApi.resetFilters(groupId)
            } else {
              filterApi.setExternalFilters([filterFromColumn], groupId)
            }
          }
          const columnFiltersAfterChangge = filterApi.getGroupItems(groupId)
          columnFiltersAfterChangge && onDropdownFiltersChange?.
          (
            columnFiltersAfterChangge
              .filter(item => isFilterFromColumn(item))
              .map(item => availableFilters.find(el => el.name === item.filterName)!)
          )
        }

        const postfix = `${TEST_ID_PREFIX}-${index}-filters`
        const itemTestId = getStringWithCondition(postfix, testId)
        const itemKlId = getStringWithCondition(postfix, klId)
        const key = `${availableFilter.name}-${index}`

        const item: DropdownItemProps = {
          testId: itemTestId,
          klId: itemKlId,
          interactive: { baseStyles: true },
          selected: isChecked,
          key,
          onClick: !allowMultipleFilters ? onClick : undefined,
          children: allowMultipleFilters ? (
            <FilterRow
              isChecked={isChecked}
              onClick={onClick}
              elementBefore={availableFilter.elementBefore}
              name={availableFilter.name}
              localizationKey={availableFilter.localizationKey}
            />
          ) : availableFilter.name
        }

        return item
      })
    }

    return false
  }, [availableFilters, filters, filterApi, columnKey, allowMultipleFilters])

  const enumFilter = useEnumColumnFilter<T>({
    filterApi,
    filters,
    filterName,
    columnKey,
    enumFilterType,
    enabled: !filterItems && !!showEnumFiltersInColumn,
    hasMultichoiceEnumFilter,
    allowMultipleFilters: !!allowMultipleFilters,
    dropdownOpened,
    closeDropdown,
    testId
  })

  let sortIcon: null | React.ReactElement = null
  const filterIcon = showFilterIcon ?? (
    (filterApi?.getGroupItems(groupId).length ||
    filters?.filter(isFilterConfig).find(filter => filter.name === filterName))
      ? <Filter className="table-header-icon" testId={getStringWithCondition(`${TEST_ID_PREFIX}-${columnKey}-filtering-icon`, testId)} />
      : undefined
  )
  const dropdownArrow = (
    <ArrowDownMini className="table-header-icon" testId={getStringWithCondition(`${TEST_ID_PREFIX}-arrow-${columnKey}`, testId)} />
  )

  const sortItems: DropdownItemProps | false = useMemo(() => {
    if (isSortable || sortingAttributes) {
      const getSortingOptions = (prefix: string, field: string, attribute?: string): DropdownItemProps[] => {
        return [
          {
            key: 'asc' as SortType,
            nameLocalizationKey: 'table.columnDropdown.ascending',
            icon: <Sort3 />
          },
          {
            key: 'desc' as SortType,
            nameLocalizationKey: 'table.columnDropdown.descending',
            icon: <Sort2 />
          }
        ].map((sortType) => {
          const isSortingSelected =
            activeSorting?.field === field &&
            activeSorting?.attribute === attribute &&
            activeSorting?.direction === sortType.key

          const postfix = `${prefix}-${field}-sorting-${attribute ? `${attribute}-${sortType.key}` : sortType.key}`

          return {
            testId: getStringWithCondition(postfix, testId),
            klId: getStringWithCondition(postfix, klId),
            key: postfix,
            selected: isSortingSelected,
            onClick: () => {
              setActiveSorting({
                field,
                attribute: attribute ?? undefined,
                direction: sortType.key,
                columnId,
                columnServerField,
                isDefaultSortDisabled: activeSorting.isDefaultSortDisabled
              })
            },
            componentsBefore: [sortType.icon],
            children: t(sortType.nameLocalizationKey)
          }
        })
      }

      return {
        type: 'group',
        title: t('table.columnDropdown.sorting'),
        children: sortingAttributes
          ? sortingAttributes.map(({ label, attribute, field = columnKey }): DropdownItemProps => {
              const postfixField = `${TEST_ID_PREFIX}-${field}-sorting-${attribute}`
              const isSelected = field === activeSorting.field && attribute === activeSorting.attribute

              return {
                type: 'submenu',
                testId: getStringWithCondition(postfixField, testId),
                klId: getStringWithCondition(postfixField, klId),
                selected: isSelected,
                title: label,
                children: getSortingOptions(TEST_ID_PREFIX, field, attribute)
              }
            })
          : getSortingOptions(TEST_ID_PREFIX, columnKey)
      }
    }

    return false
  }, [t, isSortable, sortingAttributes, activeSorting, testId, klId, columnId, columnServerField, columnKey])

  if (activeSorting?.field === columnKey) {
    const testIdValue = getStringWithCondition(`${TEST_ID_PREFIX}-active-sorting-${columnKey}`, testId)

    sortIcon = activeSorting.direction === 'asc'
      ? <Sort3 testId={testIdValue} />
      : <Sort2 testId={testIdValue} />
  }

  const enumSearchItems = enumFilter.header && 'items' in enumFilter.header ? enumFilter.header.items : undefined
  const hasEnumSearchItems = !!enumSearchItems?.length
  const isServerMode = isEnumServerMode(enumFilterType?.getAvailableOptions, enumFilterType?.search)
  const hasClientSearch = !isServerMode && !!enumFilterType?.search?.enabled

  const header: DropdownProps['header'] = useMemo(() => {
    if (!hasEnumSearchItems) return

    return {
      sticky: isServerMode || hasClientSearch,
      items: [
        ...(sortItems
          ? [sortItems, { key: 'sorting-divider', type: 'divider', children: null } as DropdownItemProps]
          : []),
        { key: 'filters-title', type: 'group', title: t('table.columnDropdown.filters'), children: [] } as DropdownItemProps,
        ...(isServerMode || hasClientSearch ? enumSearchItems : [])
      ]
    }
  }, [t, hasEnumSearchItems, enumSearchItems, sortItems, isServerMode, hasClientSearch])

  const overlay: DropdownItemProps[] = useMemo(() => {
    const items: (DropdownItemProps | false)[] = []
    const hasExtraItems = !!customDropdownItems?.length
    const filters = filterItems || enumFilter.items

    if (hasEnumSearchItems) {
      if (enumFilter.items) items.push(...enumFilter.items)
    } else {
      if (sortItems) items.push(sortItems)
      if (sortItems && filterItems) {
        items.push({ key: 'sorting-divider', type: 'divider', children: null } as DropdownItemProps)
      }
      if (hasExtraItems) items.push(...customDropdownItems)
      if (hasExtraItems && filters) {
        items.push({ key: 'extra-items-divider', type: 'divider', children: null } as DropdownItemProps)
      }
      if (filters) {
        items.push({
          type: 'group',
          title: t('table.columnDropdown.filters'),
          children: filters
        } as DropdownItemProps)
      }
    }

    return items.filter((item): item is DropdownItemProps => item !== false)
  }, [t, customDropdownItems, hasEnumSearchItems, sortItems, filterItems, enumFilter.items])

  const footer: DropdownProps['footer'] = useMemo(() => {
    if (!filterApi) return

    if (!filterItems) return enumFilter.footer

    const testIdFooter = getStringWithCondition(`${TEST_ID_PREFIX}-filters-reset-button`, testId)
    const klIdFooter = getStringWithCondition(`${TEST_ID_PREFIX}-filters-reset-button`, klId)

    return {
      key: 'resetFiltersButton',
      sticky: true,
      children: (
        <Button
          size="small"
          mode="secondary"
          onClick={() => { filterApi.setExternalFilters([], groupId) }}
          testId={testIdFooter}
          klId={klIdFooter}
        >
          {t('table.columnDropdown.reset')}
        </Button>
      )
    }
  }, [t, filterItems, enumFilter.footer, testId, klId, filterApi])

  const shouldCloseOnSelect = closeDropdownOnSelect && enumFilter.closeOnSelect

  return (
    <Dropdown
      popupMaxHeight={370}
      popupMaxWidth={300}
      trigger={['click']}
      onVisibleChange={open => setDropdownOpened(open)}
      visible={dropdownOpened}
      selectedItemsKeys={[]}
      overlay={overlay}
      overlayStyle={{ minWidth: 'fit-content' }}
      header={header}
      footer={footer}
      closeOnSelect={shouldCloseOnSelect}
      testId={getStringWithCondition(`${TEST_ID_PREFIX}-${columnKey}-popup`, testId)}
      klId={getStringWithCondition(`${TEST_ID_PREFIX}-${columnKey}-popup`, klId)}
      onOverlaySelect={shouldCloseOnSelect ? closeDropdown : undefined}
    >
      <StyledColumn
        className="kl6-table-dropdown"
        isPressed={dropdownOpened}
        data-testid={getStringWithCondition(`${TEST_ID_PREFIX}-${columnKey}-title`, testId)}
      >
        <TitleLine>
          <span className="table-header-title">
            {title}
          </span>

          <span className="table-header-icon">
            {!sortIcon && !filterIcon && dropdownArrow} {sortIcon} {filterIcon}
          </span>
        </TitleLine>
      </StyledColumn>
    </Dropdown>
  )
}
