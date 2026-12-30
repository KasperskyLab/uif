### Enum-фильтр колонки: поиск опций

Для колонок с enum-фильтром есть три режима поиска: клиентский, клиентский кастомный и серверный.

#### Клиентский поиск: базовый

> **Пример в Storybook:** [Client Multiple Search Grouped](./?path=/story/hexa-ui-components-table-filters-enum--client-multiple-search-grouped)

Если `search.customSearch` не задан, а `search.enabled = true`, опции enum-фильтра в дропдауне колонки
загружаются целиком при открытии, а поле поиска фильтрует их на клиенте по `dataLabel` (или `label`).


```ts
filterType: {
  type: FilterType.Enum,
  getAvailableOptions: () => Promise.resolve([...]),
  search: {
    enabled: true
  }
}
```

#### Клиентский поиск: кастомный

> **Пример в Storybook:** [Client Multiple Search Custom](./?path=/story/hexa-ui-components-table-filters-enum--client-multiple-search-custom)

Если `search.enabled = true` и `search.customSearch = true`, строка поиска передается в `getAvailableOptions`, а результат показывается как есть - без фильтрации на стороне компонента.

```ts
filterType: {
  type: FilterType.Enum,
  getAvailableOptions: (searchString?: string) => {
    const query = searchString?.toLowerCase() || ''
    return options.filter(option => String(option.label ?? '').toLowerCase().startsWith(query))
  },
  search: {
    enabled: true,
    customSearch: true
  }
}
```

#### Серверный поиск

> **Пример в Storybook одиночного выбора:** [Server Single Search](./?path=/story/hexa-ui-components-table-filters-enum--server-single-search)

> **Пример в Storybook множественного выбора:** [Server Multiple Search](./?path=/story/hexa-ui-components-table-filters-enum--server-multiple-search)

> **Пример в Storybook множественного выбора с группировкой:** [Server Multiple Search Grouped](./?path=/story/hexa-ui-components-table-filters-enum--server-multiple-search-grouped)

Для колонок, у которых список значений не ограничен, опции enum-фильтра можно запрашивать у бэкенда по строке поиска вместо загрузки всего списка.

```ts
filterType: {
  type: FilterType.Enum,
  /**
   * Вызывается с пустым searchString при открытии dropdown и с введенным текстом при каждом изменении
   *
   * page зарезервирован под пагинацию и всегда равен 1
   */
  getAvailableOptions: (searchString?: string, page?: number) => Promise.resolve([...]),
  search: {
    isServer: true
  }
}
```

Особенности работы:
1. При открытии дропдауна запрашивается первая страница. Ответ обрезается до `MAX_ENUM_OPTIONS` (64) без уведомления пользователя.
2. Поиск выполняет бэкенд, группы опций приходят с бэкенда, и по названиям групп компонент не ищет.
3. Есть защита от гонок: применяется только ответ последнего запроса.
4. Показываются следующие состояния: лоадер на время запроса, "Ничего не найдено" для пустого ответа, сообщение об ошибке, если есть.

Сайдбарный enum-фильтр ведет себя так же: при появлении фильтра запрашивается первая страница через
`getAvailableOptions('', 1)` (обрезается до `MAX_ENUM_OPTIONS` = 64), а при вводе текста запрос уходит на сервер.

> **NB!** при использовании кастомных фильтров filters в колонке серверный поиск опций enum-фильтра не доступен в дропдауне

#### Одиночный и множественный выбор

Режим определяется следующим образом: множественный выбор включается `filterVersion: 2` или операцией `FilterOperation.cont_or`
в `filterType.operations`. Проп `allowMultipleFilters` режим выбора не меняет.

| Элемент dropdown | Одиночный выбор | Множественный выбор |
| --- | --- | --- |
| Сортировка в sticky-хедере | да, если есть | да, если есть |
| Поле поиска в sticky-хедере | да | да |
| Ссылка "Show selected (N)" | нет | да |
| Клик по значению | применяет фильтр и закрывает dropdown | меняет draft, dropdown остается открытым |
| Apply в sticky-футере | нет | применяет draft и закрывает dropdown |
| Reset в sticky-футере | снимает фильтр колонки и закрывает dropdown | очищает draft, снимает фильтр и закрывает dropdown |

>  *draft - выбранные, но не примененные опции в дропдауне

Закрытие dropdown без Apply сбрасывает draft к примененному фильтру. Ссылка "Show selected (N)" неактивна, пока ничего не выбрано;
по клику список фильтруется на клиенте до выбранных значений с заголовками их групп, текст меняется на "Show all".
"Show all" возвращает полный список и сбрасывает строку поиска. Ввод в поле поиска тоже выключает режим «только выбранные».

#### Пример

```tsx
const columns = [{
  key: 'fullname',
  dataIndex: 'fullname',
  title: 'Full name',
  showEnumFiltersInColumn: true,
  filterType: {
    type: FilterType.Enum,
    getAvailableOptions: (searchString, page) => api.searchEmployees({ searchString, page, limit: 64 }),
    search: { isServer: true }
  }
}]

<Table columns={columns} filterVersion={2} onFiltersChange={filters => reload(filters)} />
```

После Apply (или клика в одиночном режиме) таблица вызывает `onFiltersChange`, продукт запрашивает отфильтрованные данные
и обновляет `dataSource`.
