import{S as c}from"./StatesMatrix-DCXeUI5V.js";import{Y as s,R as n}from"./iframe-CQjx8IA3.js";import{c as m}from"./common-CBzt8PEQ.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";const S={title:"Screenshot Tests/Typography/Text",component:s,tags:["!autodocs"]},p=["H1","H2","H3","H4","H5","H6","BTR2","BTR3","BTR4","BTR5","BTS4","BTM2","BTM3","BTM4","BTM5","MTR3","MTR4"].map(e=>({key:e.toLowerCase(),label:e,type:e})),T=(e,l)=>n.createElement(s,{type:e.type,color:l.color},e.type),r={name:"States",parameters:{controls:{include:[]},layout:"fullscreen"},render:()=>n.createElement(c,{rows:p,columns:m,renderCell:T})},B=["States"];var t,o,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'States',
  parameters: {
    controls: {
      include: []
    },
    layout: 'fullscreen'
  },
  render: () => <StatesMatrix rows={typeRows} columns={colorVariantColumns} renderCell={renderTypeCell} />
}`,...(a=(o=r.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};export{r as States,B as __namedExportsOrder,S as default};
