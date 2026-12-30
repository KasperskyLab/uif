import{u as l,j as e}from"./index-D1jF_161.js";import{L as s}from"./iframe-CQjx8IA3.js";import"./preload-helper-Dp1pzeXC.js";function r(t){const n={code:"code",h3:"h3",h4:"h4",p:"p",pre:"pre",...l(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.h3,{id:"виртуализация",children:"Виртуализация"}),`
`,e.jsx(n.p,{children:"Обеспечивает плавную работу с таблицей на большом объеме данных."}),`
`,e.jsx(s,{href:"./?path=/story/hexa-ui-components-table-dev-virtualization--virtualization",target:"_blank",children:"Story"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Table virtualization  />
<Table virtualization={{ columns: true, rows: true }}  />
`})}),`
`,e.jsx(n.h3,{id:"выбор-строк-на-большом-объеме-данных",children:"Выбор строк на большом объеме данных"}),`
`,e.jsxs(n.p,{children:["Таблица способна сама запоминать выбранные пользователем строчки. Выбор сохраняется, если строчки выгружаются со страницы, допустим, если пользователь переходит на другую страницу или применяет фильтрацию. Эти данные будут переданы в onClick хендлеры кнопок тулбара и в хендлер вызова контекстного меню. Так же изменение можно слушать через ",e.jsx(n.code,{children:"processSelection"})," колбэк."]}),`
`,e.jsx(s,{href:"./?path=/docs/hexa-ui-components-table-row-selection--docs",target:"_blank",children:"Story"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Table
  rowSelection={{
    builtInRowSelection: true,
    processSelection: ({ deselectedRowKeys, selectedRowKeys, isSelectedAll }) => {
      if (isSelectedAll) {
        console.log('all rows are selected except', deselectedRowKeys)
      } else {
        console.log('selected rows', selectedRowKeys)
      }
    }
  }
/>
`})}),`
`,e.jsx(n.h3,{id:"controlled-настройки",children:"Controlled настройки"}),`
`,e.jsx(n.p,{children:"Таблица способна сама управлять своими подкомпонентами, правильно реагируя на клики пользователя. Но если нужен точный контроль, то и он есть."}),`
`,e.jsx(n.h4,{id:"пагинация",children:"Пагинация"}),`
`,e.jsxs(n.p,{children:["Нужно задать параметры ",e.jsx(n.code,{children:"current"}),", ",e.jsx(n.code,{children:"pageSize"}),", слушать изменение можно через колбэк ",e.jsx(n.code,{children:"onChange"})]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const [page, setPage] = useState(1)
const [pageSize, setPageSize] = useState(20)

<Table
  dataSourceFunction={fetchPage}
  pagination={{
    current: page,
    pageSize,
    total,
    onChange: (nextPage, nextSize) => {
      setPage(nextPage)
      setPageSize(nextSize)
    }
  }}
/>
`})}),`
`,e.jsx(n.h4,{id:"сортировка",children:"Сортировка"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Table
  externalSorting={sorting}
  setExternalSorting={setSorting}
  onSortChange={(sorting) => fetch(sorting)}
/>
`})}),`
`,e.jsx(n.h4,{id:"фильтры",children:"Фильтры"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Table
  isServerFiltering
  externalFilters={filters}
  onFiltersChange={(filters) => fetch(filters)}
/>
`})}),`
`,e.jsx(n.h4,{id:"выбор-строк",children:"Выбор строк"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const [selectedRowKeys, setSelectedKeys] = useState([])

<Table
  rowSelection={{
    builtInRowSelection: false,
    selectedRowKeys,
    onChange: (keys) => setSelectedKeys(keys)
  }}
/>
`})}),`
`,e.jsxs(n.p,{children:["Не рекомендуется так делать. Рекомендуется все же опираться на ",e.jsx(n.code,{children:"builtInRowSelection: true"})," и логику выбора строк ",e.jsx(s,{href:"./?path=/docs/hexa-ui-components-table-row-selection--docs",target:"_blank",children:"встроенную в таблицу"}),"."]}),`
`,e.jsx(n.h3,{id:"управление-через-ref",children:"Управление через ref"}),`
`,e.jsx(n.p,{children:"Позволяет изменить внутреннее состояние таблицы без изменения пропов. На данный момент доступны методы, позволяющие повторно запросить данные, сбросить фильтры или выбор строк."}),`
`,e.jsx(s,{href:"./?path=/story/hexa-ui-components-table-dev-refhandlers--ref-handlers",target:"_blank",children:"Story"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const ref = useRef<TableRef>(null)

<Table ref={ref} dataSourceFunction={fetchPage} />
<Button 
  onClick={() => {
    ref.current.reinitFilterApi()
    ref.current.resetSelection()  
    ref.current.setPreselectedRows()
    ref.current.triggerDataSourceFunction()
  }}
>
  Обновить
</Button>
`})}),`
`,e.jsx(n.h3,{id:"колонки",children:"Колонки"}),`
`,e.jsx(n.h4,{id:"фильтрация-по-скрытой-колонке",children:"Фильтрация по скрытой колонке"}),`
`,e.jsx(n.p,{children:"Позволяет скрыть колонку от пользователя, но оставить возможность ее выбора при добавлении фильтра."}),`
`,e.jsx(s,{href:"./?path=/story/hexa-ui-components-table-dev--only-for-filtering",target:"_blank",children:"Story"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const columns: TableColumn[] = [
  { key: 'id', dataIndex: 'id', onlyForFiltering: true }
]
`})})]})}function a(t={}){const{wrapper:n}={...l(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{a as default};
