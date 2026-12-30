import{I as t,R as o}from"./iframe-CQjx8IA3.js";import"./DocRulesBlock-BRDLeytq.js";import{c as m,g}from"./propPresentation-ECMQlxR4.js";import{B as u}from"./Button-5gj0zGCY.js";import{P as a}from"./FormLabel-CbIm2vg-.js";import{d as P,p}from"./Popover.controls-k-b8Lv2Z.js";const v="",y={pixsoView:v},d={argTypes:m(p),args:P,parameters:{badges:[t.stable,t.reviewedByDesign],design:y.pixsoView}},S={title:"Hexa UI Components/Popover",component:a,tags:["!autodocs","skip-visual"],includeStories:["Playground"],excludeStories:["popoverStorySettings"],...d},e={name:"Playground",render:({content:i,children:l,...c})=>o.createElement("div",{style:{paddingLeft:"240px",paddingTop:"60px"}},o.createElement(a,{...c,content:i},o.createElement(u,null,l))),parameters:{controls:{include:g(p),sort:"none"}}},f=["popoverStorySettings","Playground"];var n,r,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Playground',
  render: ({
    content,
    children,
    ...rest
  }: PopoverPlaygroundProps) => <div style={{
    paddingLeft: '240px',
    paddingTop: '60px'
  }}>
      <PopoverComponent {...rest} content={content}>
        <Button>{children}</Button>
      </PopoverComponent>
    </div>,
  parameters: {
    controls: {
      include: getControlsInclude(popoverPropPresentation),
      sort: 'none'
    }
  }
}`,...(s=(r=e.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};const E=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:f,default:S,popoverStorySettings:d},Symbol.toStringTag,{value:"Module"}));export{E as P,d as p};
