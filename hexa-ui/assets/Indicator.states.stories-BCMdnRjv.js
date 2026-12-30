import{S as c}from"./StatesMatrix-DCXeUI5V.js";import{R as s}from"./iframe-CQjx8IA3.js";import{I as n,a as m}from"./Indicator-BQtaSDhW.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";const y={title:"Screenshot Tests/Indicator",component:n,tags:["!autodocs"]},d=[{key:"default",label:"Default"},{key:"border",label:"Border",border:!0}],u=m.map(e=>({key:e,label:e,mode:e})),i=(e,l)=>s.createElement(n,{mode:l.mode,border:e.border}),r={name:"States",parameters:{controls:{include:[]},layout:"fullscreen"},render:()=>s.createElement(c,{rows:d,columns:u,renderCell:i})},w=["States"];var t,a,o;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'States',
  parameters: {
    controls: {
      include: []
    },
    layout: 'fullscreen'
  },
  render: () => <StatesMatrix rows={stateRows} columns={variantColumns} renderCell={renderStateCell} />
}`,...(o=(a=r.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{r as States,w as __namedExportsOrder,y as default};
