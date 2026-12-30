import{S as c}from"./StatesMatrix-DCXeUI5V.js";import{R as t}from"./iframe-CQjx8IA3.js";import{A as l}from"./Alert-B3JOf3OF.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";const x={title:"Screenshot Tests/Alert",component:l,tags:["!autodocs"]},i=[{key:"default",label:"Default"},{key:"actions",label:"With actions",actions:!0},{key:"closable",label:"Closable",closable:!0},{key:"full",label:"Actions + close",actions:!0,closable:!0}],m=[{key:"info",label:"Info",mode:"info"},{key:"success",label:"Success",mode:"success"},{key:"warning",label:"Warning",mode:"warning"},{key:"error",label:"Error",mode:"error"}],d={FIRST_ACTION:{text:"Action",onClick:()=>{}},SECOND_ACTION:{text:"Action",onClick:()=>{}}},u=(o,n)=>t.createElement("div",{style:{width:320}},t.createElement(l,{mode:n.mode,closable:o.closable,actions:o.actions?d:void 0,onClose:()=>{}},"Text value")),e={name:"States",parameters:{controls:{include:[]},layout:"fullscreen"},render:()=>t.createElement(c,{labelWidth:120,rows:i,columns:m,renderCell:u})},w=["States"];var a,r,s;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'States',
  parameters: {
    controls: {
      include: []
    },
    layout: 'fullscreen'
  },
  render: () => <StatesMatrix labelWidth={120} rows={stateRows} columns={variantColumns} renderCell={renderStateCell} />
}`,...(s=(r=e.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};export{e as States,w as __namedExportsOrder,x as default};
