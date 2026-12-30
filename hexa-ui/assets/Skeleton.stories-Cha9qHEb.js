import{Q as t,I as n,R as d}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as p,g}from"./propPresentation-ECMQlxR4.js";import{S as l}from"./Skeleton-CUWfc03A.js";const m="",u={pixsoView:m},S=[t.Small,t.Medium,t.Large,"flex"],y={flexWidth:!1,size:t.Medium},i={size:{control:"select",options:[...S],description:"Размер и габариты заглушки"},flexWidth:{control:"boolean",description:"Растягивать заглушку на доступную ширину"}},c={argTypes:p(i),args:y,parameters:{badges:[n.stable,n.reviewedByDesign],design:u.pixsoView}},f={title:"Hexa UI Components/Skeleton",component:l,tags:["!autodocs"],includeStories:["Playground"],excludeStories:["skeletonStorySettings"],...c},e={name:"Playground",parameters:{controls:{include:g(i),sort:"none"}},render:o=>d.createElement(l,{...o,style:o.size==="flex"?{height:120,width:640}:{}})},k=["skeletonStorySettings","Playground"];var s,r,a;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Playground',
  parameters: {
    controls: {
      include: getControlsInclude(skeletonPropPresentation),
      sort: 'none'
    }
  },
  render: (rest: SkeletonProps) => <SkeletonComponent {...rest} style={rest.size === 'flex' ? {
    height: 120,
    width: 640
  } : {}} />
}`,...(a=(r=e.parameters)==null?void 0:r.docs)==null?void 0:a.source}}};const z=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:k,default:f,skeletonStorySettings:c},Symbol.toStringTag,{value:"Module"}));export{z as S,S as a,c as s};
