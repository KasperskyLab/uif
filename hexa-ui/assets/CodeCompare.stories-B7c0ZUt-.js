import{I as f,R as b,r as e}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as h,c as A,g as H}from"./propPresentation-ECMQlxR4.js";import{w as I}from"./withMeta-Ja_xMgSg.js";import{C as v}from"./CodeCompare-7NLlXDcp.js";import{s as R}from"./resolveDesignControls-CFhBuB_d.js";const N={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!1,storybook:!0,pixsoView:!0},j="Code compare",D="В качестве основы используется библиотека react-diff-view.",z="Code compare — компонент для визуального сравнения двух версий кода, конфигурационных файлов или данных.",B="",L="",y={dod:N,component:j,description:D,usage:z,designLink:B,pixsoView:L},U=(o,n={})=>h(R[o],n),q=["split","unified"],l=[{label:"Code 2024-06-05 16:50:54",description:"author.one",value:"base"},{label:"Changed Code 2024-06-05 16:50:54",description:"author.two",value:"changed"}],u=`import React from 'react'

export const App = () => {
  return <div>Hello</div>
}`,p=`import React from 'react'

export const App = () => {
  return <div>Hello, world</div>
}`,F={options:l,oldVersion:l[0],newVersion:l[1],oldValue:u,newValue:p,compareMode:"split",loading:!1},x={compareMode:{control:"select",description:"Начальный режим отображения diff: split — две колонки, unified — одна.",options:[...q]},loading:U("loading",{description:"Состояние загрузки области сравнения. При отсутствии текстов показывается подсказка ожидания данных."}),oldValue:{control:"text",description:"Текст левой (базовой) версии для сравнения."},newValue:{control:"text",description:"Текст правой (сравниваемой) версии."}},G=({oldValue:o,newValue:n,oldVersion:r,newVersion:d,compareMode:m,...P})=>{const[T,g]=e.useState(r),[O,C]=e.useState(d),[_,c]=e.useState(o),[k,i]=e.useState(n);e.useEffect(()=>{g(r)},[r]),e.useEffect(()=>{C(d)},[d]),e.useEffect(()=>{c(o)},[o]),e.useEffect(()=>{i(n)},[n]);const M=(s,t)=>{g(s),C(t),(s==null?void 0:s.value)==="base"&&c(u),(t==null?void 0:t.value)==="changed"&&i(p),(s==null?void 0:s.value)==="changed"&&c(p),(t==null?void 0:t.value)==="base"&&i(u)};return b.createElement(v,{...P,key:m,compareMode:m,oldVersion:T,newVersion:O,oldValue:_,newValue:k,onVersionChange:M})},E={argTypes:A(x),args:F,parameters:{badges:[f.stable,f.reviewedByDesign],docs:{page:I(y)},design:y.pixsoView}},J={title:"Hexa UI Components/CodeCompare",component:v,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["codeCompareStorySettings"],...E},a={name:"Playground",render:o=>b.createElement(G,{...o}),parameters:{controls:{include:H(x),sort:"none"}}},K=["codeCompareStorySettings","Playground"];var S,V,w;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Playground',
  render: args => <CodeComparePlayground {...args} />,
  parameters: {
    controls: {
      include: getControlsInclude(codeComparePlaygroundPresentation),
      sort: 'none'
    }
  }
}`,...(w=(V=a.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};const ee=Object.freeze(Object.defineProperty({__proto__:null,Playground:a,__namedExportsOrder:K,codeCompareStorySettings:E,default:J},Symbol.toStringTag,{value:"Module"}));export{ee as C,E as c};
