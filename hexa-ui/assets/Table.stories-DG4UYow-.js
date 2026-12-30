import{T as z}from"./Palette-CRYV-Xaz.js";import{r as d,R as a,c,I as H}from"./iframe-CQjx8IA3.js";import{w as M}from"./withMeta-Ja_xMgSg.js";import{M as B}from"./meta-BaVU7Tcs.js";import{j as O,B as I,a as W,c as j,b as A,W as F}from"./_commonConstants-CcEYtSNc.js";import{H as P}from"./HorizontalScroll-CJPZZri9.js";import{B as R}from"./Button-5gj0zGCY.js";import{S as $}from"./Sidebar-DdPzy85h.js";import{t as i}from"./index-CN7Kufvi.js";import{t as G,g as N}from"./filtersMockData-Gs0Sg6mn.js";import{m as U}from"./table-mock-data-xqQIdBtx.js";const q={render:e=>{const[l,m]=d.useState(!1),[x,v]=d.useState(N.slice(0,20));return a.createElement(a.Fragment,null,a.createElement(R,{onClick:()=>m(!0),text:"Open sidebar"}),a.createElement($,{visible:l,onClose:()=>m(!1),title:"Sidebar with Table",flex:!0},a.createElement(i,{...e,onDragEnd:v,dataSource:x})))},args:{columns:G.map(e=>({...e,hideColumnAvailable:!0})),rowSelection:{builtInRowSelection:!0},useDragDrop:!0,toolbar:{showColumns:!0}}},J=U.map((e,l)=>({...e,age:Math.ceil(Math.random()*100),date:l===2?new Date().toDateString():new Date(+(l.toString()+"0000000000")).toDateString()})),K={render:e=>a.createElement(I,{...e}),args:{pagination:{restoreCurrentWhenDataChange:!0,showSizeChanger:!0},columns:O,dataSource:J,toolbar:{showColumns:!0,showGrouping:!0,showSettingsSearch:!0}},parameters:{controls:{exclude:["pagination","columns","dataSource","useFiltersSidebar","onFilterChange"]}},tags:["skip-visual"]},L={render:I.bind({}),args:{disabled:!0,toolbar:{left:[{type:"button",key:"1",label:"Tool 1",disabled:!0,onClick:()=>console.log("Tool 1"),testId:"item-1"},{type:"divider",key:"divider"},{type:"button",key:"2",label:"Tool 2",disabled:!0,onClick:()=>console.log("Tool 2"),testId:"item-2"}]}}},Q={title:"Hexa UI Components/Table",component:i,tags:["!autodocs"],args:{columns:A,dataSource:j,testId:"test-123"},parameters:{badges:[H.stable],docs:{page:M(B)},controls:{exclude:["dataSource","columns"]}}},r={render:e=>a.createElement(F,null,a.createElement(i,{...e})),argTypes:{...W},parameters:{controls:{exclude:[]}}},t={args:{source:{table_row:c.table_row,table_cell:c.table_cell,table_cell_header:c.table_cell_header}},render:e=>a.createElement(z,{...e})},o={...P,name:"Horizontal scroll"},s={...q,name:"Table in sidebar"},n={...K,name:"Table Settings",tags:["skip-visual"]},V=["Basic","ColorTokens","Disabled","HorizontalScroll","InSidebar","TableSettings"];var u,p,b;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <Wrapper>
      <Table {...args} />
    </Wrapper>,
  argTypes: {
    ...basicArgTypes
  },
  parameters: {
    controls: {
      exclude: []
    }
  }
}`,...(b=(p=r.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var g,S,T;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    source: {
      table_row: componentColors.table_row,
      table_cell: componentColors.table_cell,
      table_cell_header: componentColors.table_cell_header
    }
  },
  render: args => <ThemedPalette {...args} />
}`,...(T=(S=t.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var h,_,C;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  ...HorizontalScrollStory,
  name: 'Horizontal scroll'
}`,...(C=(_=o.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var f,w,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  ...InSidebarStory,
  name: 'Table in sidebar'
}`,...(y=(w=s.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var D,k,E;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  ...TableSettingsStory,
  name: 'Table Settings',
  tags: ['skip-visual']
}`,...(E=(k=n.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};const ce=Object.freeze(Object.defineProperty({__proto__:null,Basic:r,ColorTokens:t,Disabled:L,HorizontalScroll:o,InSidebar:s,TableSettings:n,__namedExportsOrder:V,default:Q},Symbol.toStringTag,{value:"Module"}));export{ce as T};
