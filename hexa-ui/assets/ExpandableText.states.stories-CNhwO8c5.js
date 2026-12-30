import{S as x}from"./StatesMatrix-DCXeUI5V.js";import{R as r,r as d}from"./iframe-CQjx8IA3.js";import{E as f}from"./ExpandableText-9HNyEQ-8.js";import"./ConfigProvider-_Nj9Gd7f.js";import"./preload-helper-Dp1pzeXC.js";import"./useOverflowToggle-rQCt6Onq.js";import"./overflowWatcher-C4RSwsGu.js";const g={title:"Screenshot Tests/ExpandableText",component:f,tags:["!autodocs"]},b=[{key:"default",label:"Collapsed"},{key:"expanded",label:"Expanded",expanded:!0},{key:"focus-visible",label:"Focus visible"}],E=[{key:"text",label:"Text"},{key:"gradient",label:"Gradient",useGradient:!0}],S="Text value that does not fit the first line and stays clipped",y=({expanded:e=!1,useGradient:a=!1})=>{const n=d.useRef(null);return d.useLayoutEffect(()=>{if(!e)return;let s=!1,l=0;const o=()=>{var c;if(s)return;const i=(c=n.current)==null?void 0:c.querySelector(".hexa-ui-expander");if(!i){l=requestAnimationFrame(o);return}s=!0,i.click()};return o(),()=>cancelAnimationFrame(l)},[e]),r.createElement("div",{ref:n,style:{width:180}},r.createElement(f,{useGradient:a},S))},h=(e,a)=>r.createElement(y,{expanded:e.expanded,useGradient:a.useGradient}),t={name:"States",parameters:{controls:{include:[]},layout:"fullscreen"},render:()=>r.createElement(x,{labelWidth:120,rows:b,columns:E,renderCell:h})},F=["States"];var u,m,p;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'States',
  parameters: {
    controls: {
      include: []
    },
    layout: 'fullscreen'
  },
  render: () => <StatesMatrix labelWidth={120} rows={stateRows} columns={variantColumns} renderCell={renderStateCell} />
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as States,F as __namedExportsOrder,g as default};
