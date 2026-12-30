import{I as d,R as e,S as v}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{g as h,b as C}from"./propPresentation-ECMQlxR4.js";import{w as O}from"./withMeta-Ja_xMgSg.js";import{I as w}from"./Indicator-BQtaSDhW.js";import{T as V}from"./Tag-DYsScH5h.js";import{A as i,a as f,t as _}from"./AccordionPanel-BwZbLFw0.js";import{o as A}from"./StatusOkSolid-DJzDR_X2.js";import{o as D}from"./UserAccount-BEEqG-I6.js";import{b as y,d as I}from"./Accordion.controls-CZZ-RA0S.js";const M={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0,pixsoView:!0},z="Accordion",j=`Компонент аккордеона. В качестве основы используется Collapse из библиотеки rc-collapse.

В заголовке аккордеона можно включать дополнительные элементы: tagBefore, indicator, tagAfter, additionalText. Каждый из них включается независимо, можно включить один или сразу несколько.`,L="Компонент Accordion используется для группировки связанного контента, который можно разворачивать и сворачивать. В тело аккордеона можно помещать любой контент (текст / форму и т. д.).",N="",R="",m={dod:M,component:z,description:j,usage:L,designLink:N,pixsoView:R},H={none:void 0,statusOkSolid:e.createElement(A,null),star:e.createElement(_,null),indicator:e.createElement(w,null)},K={none:void 0,statusOkSolid:e.createElement(A,null),userAccount:e.createElement(v,{gap:4},e.createElement(D,null),"10/10")},F={none:void 0,default:[{value:"Action 1",onClick:t=>t.domEvent.stopPropagation()},{value:"Action 2",onClick:t=>t.domEvent.stopPropagation()}]},U=(t,r)=>{const s=Object.keys(r).filter(o=>!t.includes(o)),a={};for(const o of[...t,...s])a[o]=r[o];return a},b=h(y),S={args:U(b,I),argTypes:C([i,f],y),parameters:{actions:{argTypesRegex:"^on.*"},badges:[d.stable,d.reviewedByDesign],docs:{page:O(m)},design:m.pixsoView}},$={component:i,title:"Hexa UI Components/Accordion",tags:["!autodocs"],includeStories:["Playground"],excludeStories:["accordionStorySettings"],...S},n={name:"Playground",parameters:{controls:{include:b,sort:"none"}},render:({actions:t,additionalText:r,className:s,disabled:a,elementAfter:o,elementBefore:T,shouldDisableActions:P,title:k,titleSize:x,tagAfterLabel:c,tagAfterMode:B,withBorder:l,...E})=>e.createElement(i,{...E,withBorder:l},e.createElement(f,{key:1,actions:F[t],additionalText:r,className:s,disabled:a,elementBefore:H[T],elementAfter:l?K[o]:void 0,shouldDisableActions:P,tagAfter:c?e.createElement(V,{label:c,mode:B}):void 0,title:k,titleSize:x},"Accordion content"))},q=["accordionStorySettings","Playground"];var u,p,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: accordionControlsOrder,
      sort: 'none'
    }
  },
  render: ({
    actions,
    additionalText,
    className,
    disabled,
    elementAfter,
    elementBefore,
    shouldDisableActions,
    title,
    titleSize,
    tagAfterLabel,
    tagAfterMode,
    withBorder,
    ...rest
  }: StoryAccordionProps) => <AccordionComponent {...rest} withBorder={withBorder}>
      <AccordionPanel key={1} actions={actionsVariants[actions]} additionalText={additionalText} className={className} disabled={disabled} elementBefore={elementBeforeVariants[elementBefore]} elementAfter={withBorder ? elementAfterVariants[elementAfter] : undefined} shouldDisableActions={shouldDisableActions} tagAfter={tagAfterLabel ? <Tag label={tagAfterLabel} mode={tagAfterMode} /> : undefined} title={title} titleSize={titleSize}>
        Accordion content
      </AccordionPanel>
    </AccordionComponent>
}`,...(g=(p=n.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};const ne=Object.freeze(Object.defineProperty({__proto__:null,Playground:n,__namedExportsOrder:q,accordionStorySettings:S,default:$},Symbol.toStringTag,{value:"Module"}));export{ne as A};
