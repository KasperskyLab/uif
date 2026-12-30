import{I as x,R as o,r as d,S as I,a as v,E as D}from"./iframe-CQjx8IA3.js";import{w as F}from"./withMeta-Ja_xMgSg.js";import{B}from"./Button-5gj0zGCY.js";import{N}from"./Notification-sdkZ3t18.js";import{o as e}from"./NotificationService-3r0zuu8w.js";import{T as A}from"./Toggle-Eb-x8KJq.js";import{a as u,F as c,t as C}from"./index-CN7Kufvi.js";import{M as P}from"./meta-BaVU7Tcs.js";import{m as W}from"./table-mock-data-xqQIdBtx.js";import{m as L,h as M,B as G,W as O}from"./_commonConstants-CcEYtSNc.js";import{g as R,t as _}from"./filtersMockData-Gs0Sg6mn.js";const $={title:"Hexa UI Components/Table/Toolbar",component:C,args:{columns:_,dataSource:R,useFiltersSidebar:!0,rowSelection:{builtInRowSelection:!0},toolbar:{showFilterSidebar:!0}},parameters:{badges:[x.stable],docs:{page:F(P)},controls:{exclude:/(columns|dataSource|pagination|useFiltersSidebar)/}},decorators:[(t,n)=>o.createElement(O,null,o.createElement(t,{...n}))],tags:["!autodocs"]},q=W.map((t,n)=>({...t,date:new Date(+`${n}0000000000`).toDateString()})),p={dropdown:!0,onExport:()=>e({mode:"success",description:"Items exported"}),onImport:()=>e({mode:"success",description:"Items imported"}),buttonExportText:"Export items"},i={render:t=>{const[n,l]=d.useState(p),E=d.useCallback(()=>{l(r=>({...r,loading:!0,tooltip:"Export in progress..."})),setTimeout(()=>{l(r=>({...r,loading:!1,tooltip:void 0})),e({mode:"success",description:"Items exported"})},2e3)},[]),k=()=>{l(r=>r.dropdown?{dropdown:!1,onClick:E}:p)};return o.createElement(o.Fragment,null,o.createElement(N,null),o.createElement(I,{gap:"grouped"},o.createElement(v,{mode:"info"},"Набор кнопок в правой части тулбара зафиксирован на стороне дизайна, prop 'right' - deprecated"),o.createElement(B,{onClick:k,mode:"primary"},"Set importExportButton prop to ",n!=null&&n.dropdown?'"button" mode with loading and tooltip':'"dropdown" mode'),o.createElement(D,{usePortal:!0},o.createElement(C,{...t,toolbar:{...t.toolbar,importExportButton:n}}))))},args:{useFiltersSidebar:!0,toolbar:{showSearch:!0,collapsibleSearch:!0,showColumns:!0,showGrouping:!0,showFilterSidebar:!0,onRefresh:()=>e({mode:"success",description:"Table refreshed"}),importExportButton:p,left:[{type:"children",key:"toggle-with-tooltip",children:o.createElement(A,{tooltip:"Toggle tooltip"},"Toggle")},{type:"button",key:"1",label:"Tool 1",disabled:!0,onClick:()=>e({mode:"success",description:"Tool 1"}),testId:"item-1"},{type:"divider",key:"divider"},{type:"button",key:"2",label:"Tool 2",onClick:()=>e({mode:"success",description:"Tool 2"}),testId:"item-2"},{type:"divider",key:"divider"},{type:"button",key:"3",label:"Tool 3",onClick:()=>e({mode:"success",description:"Tool 3"}),testId:"item-3"},{type:"button",key:"4",label:"Some action 1",onClick:()=>e({mode:"success",description:"Tool 4"}),testId:"item-4"},{type:"dropdown",key:"5",label:"Dropdown items 1",testId:"item-5",overlay:[{children:"Action 7",onClick:()=>e({mode:"success",description:"Action 7"})},{children:"Action 8",onClick:()=>e({mode:"success",description:"Action 8"})}]},{type:"button",key:"6",label:"Some action 2",onClick:()=>e({mode:"success",description:"Tool 6"}),testId:"item-6"},{type:"dropdown",key:"7",label:"Dropdown items 2",testId:"item-7",overlay:Array.from({length:20},(t,n)=>({children:`Dropdown action ${n+1}`,onClick:()=>e({mode:"success",description:`Dropdown action ${n+1}`})}))}],autoDropdown:!0}}},a={args:{toolbar:{showFilterSidebar:!0,getLeftItems:L}}},s={render:t=>o.createElement(G,{...t}),args:{pagination:{restoreCurrentWhenDataChange:!0,showSizeChanger:!0},columns:M,dataSource:q,useFiltersSidebar:!0,toolbar:{showColumns:{hideTabHeader:!0},showFilterSidebar:!0},defaultSidebarFilters:[{name:"name",condition:c.ncont,type:u.Text,value:"a"},{name:"age",condition:c.neq,type:u.Number,value:7}],onFilterChange:t=>console.log(t,"onFilterChange"),borderedStyle:!1}},z=["WithToolbar","GetLeftItems","ToolbarTabsConfig"];var m,b,g;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => {
    const [importExportButton, setImportExportButton] = useState<Required<TableToolbarProps>['importExportButton']>(dropdownImportExport);
    const onExportButton = useCallback(() => {
      setImportExportButton(prev => ({
        ...prev,
        loading: true,
        tooltip: 'Export in progress...'
      }));
      setTimeout(() => {
        setImportExportButton(prev => ({
          ...prev,
          loading: false,
          tooltip: undefined
        }));
        openNotification({
          mode: 'success',
          description: 'Items exported'
        });
      }, 2000);
    }, []);
    const onClickChangeImportExportProp = () => {
      setImportExportButton(prev => {
        const newDropdownState = !prev.dropdown;
        if (newDropdownState) {
          return dropdownImportExport;
        }
        return {
          dropdown: false,
          onClick: onExportButton
        };
      });
    };
    return <>
        <Notification />
        <Space gap="grouped">
          <SectionMessage mode="info">
            Набор кнопок в правой части тулбара зафиксирован на стороне дизайна, prop &apos;right&apos; - deprecated
          </SectionMessage>
          <Button onClick={onClickChangeImportExportProp} mode="primary">
            Set importExportButton prop to {importExportButton?.dropdown ? '"button" mode with loading and tooltip' : '"dropdown" mode'}
          </Button>
          <PopupConfigProvider usePortal>
            <Table {...args} toolbar={{
            ...args.toolbar,
            importExportButton
          }} />
          </PopupConfigProvider>
        </Space>
      </>;
  },
  args: {
    useFiltersSidebar: true,
    toolbar: {
      showSearch: true,
      collapsibleSearch: true,
      showColumns: true,
      showGrouping: true,
      showFilterSidebar: true,
      onRefresh: () => openNotification({
        mode: 'success',
        description: 'Table refreshed'
      }),
      importExportButton: dropdownImportExport,
      left: [{
        type: 'children',
        key: 'toggle-with-tooltip',
        children: <Toggle tooltip="Toggle tooltip">
              Toggle
            </Toggle>
      }, {
        type: 'button',
        key: '1',
        label: 'Tool 1',
        disabled: true,
        onClick: () => openNotification({
          mode: 'success',
          description: 'Tool 1'
        }),
        testId: 'item-1'
      }, {
        type: 'divider',
        key: 'divider'
      }, {
        type: 'button',
        key: '2',
        label: 'Tool 2',
        onClick: () => openNotification({
          mode: 'success',
          description: 'Tool 2'
        }),
        testId: 'item-2'
      }, {
        type: 'divider',
        key: 'divider'
      }, {
        type: 'button',
        key: '3',
        label: 'Tool 3',
        onClick: () => openNotification({
          mode: 'success',
          description: 'Tool 3'
        }),
        testId: 'item-3'
      }, {
        type: 'button',
        key: '4',
        label: 'Some action 1',
        onClick: () => openNotification({
          mode: 'success',
          description: 'Tool 4'
        }),
        testId: 'item-4'
      }, {
        type: 'dropdown',
        key: '5',
        label: 'Dropdown items 1',
        testId: 'item-5',
        overlay: [{
          children: 'Action 7',
          onClick: () => openNotification({
            mode: 'success',
            description: 'Action 7'
          })
        }, {
          children: 'Action 8',
          onClick: () => openNotification({
            mode: 'success',
            description: 'Action 8'
          })
        }]
      }, {
        type: 'button',
        key: '6',
        label: 'Some action 2',
        onClick: () => openNotification({
          mode: 'success',
          description: 'Tool 6'
        }),
        testId: 'item-6'
      }, {
        type: 'dropdown',
        key: '7',
        label: 'Dropdown items 2',
        testId: 'item-7',
        overlay: Array.from({
          length: 20
        }, (value, index) => ({
          children: \`Dropdown action \${index + 1}\`,
          onClick: () => openNotification({
            mode: 'success',
            description: \`Dropdown action \${index + 1}\`
          })
        }))
      }],
      autoDropdown: true
    }
  }
}`,...(g=(b=i.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var h,y,w;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    toolbar: {
      showFilterSidebar: true,
      getLeftItems: mockGetLeftItems
    }
  }
}`,...(w=(y=a.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var f,S,T;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <BasicTableStory {...args} />,
  args: {
    pagination: {
      restoreCurrentWhenDataChange: true,
      showSizeChanger: true
    },
    columns: columnsWithLegacyEnumCountries as TableColumn[],
    dataSource: toolbarTabsDataSource,
    useFiltersSidebar: true,
    toolbar: {
      showColumns: {
        hideTabHeader: true
      },
      showFilterSidebar: true
    },
    defaultSidebarFilters: [{
      name: 'name',
      condition: FilterOperation.ncont,
      type: FilterType.Text,
      value: 'a'
    }, {
      name: 'age',
      condition: FilterOperation.neq,
      type: FilterType.Number,
      value: 7
    }],
    onFilterChange: val => console.log(val, 'onFilterChange'),
    borderedStyle: false
  }
}`,...(T=(S=s.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};const te=Object.freeze(Object.defineProperty({__proto__:null,GetLeftItems:a,ToolbarTabsConfig:s,WithToolbar:i,__namedExportsOrder:z,default:$},Symbol.toStringTag,{value:"Module"}));export{te as T};
