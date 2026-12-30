import{I as s,R as p}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{e as l,c as b,g}from"./propPresentation-ECMQlxR4.js";import{w as y}from"./withMeta-Ja_xMgSg.js";import{B as d}from"./Breadcrumbs-Be6Em1ZG.js";import{g as f}from"./helpers-CTig38oc.js";import{s as S}from"./resolveDesignControls-CFhBuB_d.js";const P={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!1,storybook:!0,pixsoView:!0},x="Breadcrumbs",C="«Хлебные крошки» являются дополнительной навигацией, которая помогает пользователям понять, где они находятся в структуре сайта, и перемещаться между уровнями",z="«Хлебные крошки» оформляются в виде цепочки ссылок в header страницы над заголовком или в верхней части контентной области страницы над всем конетентом",B="",T="",o={dod:P,component:x,description:C,usage:z,designLink:B,pixsoView:T},h=["medium","small"],k=(r,t={})=>l(S[r],t),w={size:"medium",routeCount:5},c={size:k("size",{options:[...h],description:"Размер типографики и отступов."}),routeCount:{control:{type:"number",min:1,max:10,step:1},description:"Количество пунктов в демо."}},u={argTypes:b(c),args:{...w,testId:"breadcrumbs-test-id",klId:"breadcrumbs-kl-id"},parameters:{badges:[s.stable,s.reviewedByDesign],docs:{page:y(o)},design:o.pixsoView}},I={title:"Hexa UI Components/Breadcrumbs",component:d,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["breadcrumbsStorySettings"],...u},e={name:"Playground",parameters:{controls:{include:g(c),sort:"none"}},render:({routeCount:r,size:t,...m})=>p.createElement(d,{...m,size:t,routes:f(r)})},_=["breadcrumbsStorySettings","Playground"];var n,a,i;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(breadcrumbsPropPresentation),
      sort: 'none'
    }
  },
  render: ({
    routeCount,
    size,
    ...rest
  }) => <BreadcrumbsComponent {...rest} size={size} routes={generateRoutes(routeCount)} />
}`,...(i=(a=e.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};const D=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:_,breadcrumbsStorySettings:u,default:I},Symbol.toStringTag,{value:"Module"}));export{D as B,u as b};
