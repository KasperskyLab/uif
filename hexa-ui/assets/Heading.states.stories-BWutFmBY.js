import{S as c}from"./StatesMatrix-DCXeUI5V.js";import{X as s,R as n}from"./iframe-CQjx8IA3.js";import{c as m}from"./common-CBzt8PEQ.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";const C={title:"Screenshot Tests/Typography/Heading",component:s,tags:["!autodocs"]},p=["H1","H2","H3","H4","H5","H6"].map(e=>({key:e.toLowerCase(),label:e,type:e})),d=(e,l)=>n.createElement(s,{type:e.type,color:l.color},e.type),r={name:"States",parameters:{controls:{include:[]},layout:"fullscreen"},render:()=>n.createElement(c,{rows:p,columns:m,renderCell:d})},f=["States"];var t,o,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: 'States',
  parameters: {
    controls: {
      include: []
    },
    layout: 'fullscreen'
  },
  render: () => <StatesMatrix rows={typeRows} columns={colorVariantColumns} renderCell={renderTypeCell} />
}`,...(a=(o=r.parameters)==null?void 0:o.docs)==null?void 0:a.source}}};export{r as States,f as __namedExportsOrder,C as default};
