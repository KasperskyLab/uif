import{I as t,R as o,H as p}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as u,g as m,c as g}from"./propPresentation-ECMQlxR4.js";import{w as y}from"./withMeta-Ja_xMgSg.js";import{o as v}from"./Placeholder-DQjZSD9i.js";import{H as b}from"./HorizontalNav-Byo4iAQi.js";const f={designTokens:!0,useThemedHook:!1,unitTests:!1,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0,pixsoView:!0},S="HorizontalNav",h="Отображает панель с элементами навигации и управления в некоторых продуктах.",k="HorizontalNav — это интерактивный компонент...",x="",z="",r={dod:f,component:S,description:h,usage:k,designLink:x,pixsoView:z},P={borderless:!1},l={activeKey:{control:"text",description:"Ключ активного пункта навигации в контролируемом режиме"},borderless:u({control:{type:"boolean"}})},H=p.div`
  flex: 1;
  nav {
    width: 100%;
  }
`,N=[{label:"One",key:"one",componentsAfter:[o.createElement(v,{key:"placeholder-icon"}),o.createElement("span",{key:"badge",style:{fontSize:12,color:"var(--hexa-ui-color-control-neutral-default)"}},"9")]},{label:"Two",key:"two"},{label:"Three",key:"three",selected:!0},{label:"Four",key:"four"},{label:"Five",key:"five"},{label:"Six",key:"six",disabled:!0},{label:"Seven Eleven",key:"sevenEleven"}],i={argTypes:g(l),args:{...P,items:N},parameters:{badges:[t.stable,t.reviewedByDesign],docs:{page:y(r)},design:r.pixsoView},decorators:[(c,d)=>o.createElement(H,null,o.createElement(c,{...d}))]},T={title:"Other/HorizontalNav",component:b,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["horizontalNavStorySettings"],...i},e={name:"Playground",parameters:{controls:{include:m(l),sort:"none"}}},w=["horizontalNavStorySettings","Playground"];var a,n,s;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(horizontalNavPropPresentation),
      sort: 'none'
    }
  }
}`,...(s=(n=e.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};const V=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:w,default:T,horizontalNavStorySettings:i},Symbol.toStringTag,{value:"Module"}));export{V as H};
