import{I as i,R as o}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as g,b as h,g as b}from"./propPresentation-ECMQlxR4.js";import{w as f}from"./withMeta-Ja_xMgSg.js";import{o as y}from"./Placeholder-DQjZSD9i.js";import{o as S}from"./Plus-DC8O8B5N.js";import{o as P}from"./Settings-C7TujFHv.js";import{C as r}from"./Chip-DcG0tbBg.js";import{s as C}from"./resolveDesignControls-CFhBuB_d.js";const I={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!1,storybook:!0,pixsoView:!0},k="Chip",x="В качестве основы используется AntdTag из библиотеки Antd.",T="",z="",w="",a={dod:I,component:k,description:x,usage:T,designLink:z,pixsoView:w},_=["medium","large"],A=["none","placeholder","plus","settings"],c=(n,s={})=>g(C[n],s),t={size:"medium",disabled:!1,label:"Label",icon:"none"},m={size:c("size",{options:[..._]}),disabled:c("disabled"),label:{control:"text",description:"Текстовая метка chip"},icon:{control:"select",description:"Иконка перед лейблом. Если не передана, иконка отображаться не будет.",options:[...A]},counter:{control:"number",description:"Числовой счётчик справа от лейбла. Отображается через Badge."},truncationWidth:{control:"number",description:"Максимальная ширина лейбла в пикселях. При превышении текст обрезается с многоточием."}},E={none:void 0,placeholder:o.createElement(y,{klId:"chip-icon"}),plus:o.createElement(S,{klId:"chip-icon"}),settings:o.createElement(P,{klId:"chip-icon"})},u={argTypes:h(r,m),args:{size:t.size,disabled:t.disabled,label:t.label,testId:"chip-test-id",klId:"chip-kl-id"},parameters:{badges:[i.stable,i.reviewedByDesign],docs:{page:f(a)},design:a.pixsoView}},V={title:"Hexa UI Components/Chip",component:r,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["chipStorySettings"],...u},e={name:"Playground",args:t,render:({icon:n="none",...s})=>o.createElement(r,{...s,icon:E[n]}),parameters:{controls:{include:b(m),sort:"none"}}},O=["chipStorySettings","Playground"];var d,l,p;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Playground',
  args: defaultArgs,
  render: ({
    icon = 'none',
    ...rest
  }) => <ChipComponent {...rest} icon={iconVariants[icon]} />,
  parameters: {
    controls: {
      include: getControlsInclude(chipPropPresentation),
      sort: 'none'
    }
  }
}`,...(p=(l=e.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};const F=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:O,chipStorySettings:u,default:V},Symbol.toStringTag,{value:"Module"}));export{F as C,u as c};
