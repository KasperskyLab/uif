import{ac as I,ah as $,R as t,h as _,r as c,j as b,A as L,H as E,x as z}from"./iframe-CQjx8IA3.js";import{D}from"./Dropdown-yU4zyNKg.js";import{I as A}from"./Indicator-BQtaSDhW.js";import{o as R}from"./Menu3-D_j6_NzN.js";import{o as B}from"./StatusInfoOutline-DkNhB2U3.js";import{u as M}from"./useThemedComponent-DJQmvhUZ.js";import{B as F}from"./Badge-CRZNSrTb.js";const e=$(),j=I`
  display: flex;
  border-radius: ${e("radius")};
  background-color: ${e("bar.background")};
  margin-bottom: 10px;
  width: max-content;
  
  .kl6-segmented-control-button,
  .kl6-segmented-control-expander {
    &:before {
      display: block;
      content: '';
      position: absolute;
      left: 0;
      width: 1px;
      height: 16px;
      background-color: ${e("bar.dividerColor")};
    }
  }

  .active + .kl6-segmented-control-button,
  .active + .kl6-segmented-control-expander {
    &:before {
      display: none;
    }
  }
  
  .kl6-segmented-control-button {
    height: ${e("height")};
    background-color: transparent;
    color: ${e("button.enabled.color")};
    border-radius: ${e("radius")};
    border: none;
    cursor: pointer;
    padding: ${e("padding")};
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;

    font-family: ${e("fontFamily")};
    font-size: ${e("fontSize")};
    line-height: ${e("lineHeight")};
    font-weight: ${e("fontWeight")};
    font-style: ${e("fontStyle")};
    letter-spacing: ${e("letterSpacing")};
  
    &:first-child,
    &:focus-visible,
    &.active {
      &:before {
        display: none;
      }
    }
  
    &:hover:not(.active) {
      color: ${e("button.hover.color")};
    }
  
    &:focus,
    &:focus-visible {
      z-index: 1;
    }
  
    &:focus-visible {
      outline: 2px solid ${e("button.focus.boxShadow")};
    }
  
    &.active {
      background-color: ${e("button.active.background")};
      box-shadow: inset 0 0 0 1px ${e("button.active.border")};
    }
  }
  
  .kl6-segmented-control-expander {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 10px;
    position: relative;
  }
  
  span {
    translate: none;
  }
`,U=a=>M(a,{componentName:"segmentedControl",defaultValues:{size:"medium"}}),W=E.div.withConfig({shouldForwardProp:a=>!["cssConfig"].includes(a)})`
  ${j}
`,G={small:"medium",medium:"medium",large:"large"},T=a=>{const l=U(a),n=G[a.size||"medium"];return t.createElement(x,{...l,badgeSize:n})},J=({className:a,text:l,counter:n,indicator:i,infoTooltip:d,iconBefore:p,disabled:N,onClick:s,badgeSize:u,...g})=>t.createElement("button",{className:b("kl6-segmented-control-button",a),onClick:s,...g},p,t.createElement("span",{className:"text"},l),d&&t.createElement(z,{text:d},t.createElement(B,null)),n&&t.createElement(F,{count:n.number,mode:n.mode,size:u}),i&&t.createElement(A,{mode:i})),x=({tabsData:a,contentData:l,className:n,cssConfig:i,badgeSize:d,defaultActiveTab:p,...N})=>{const s=p?a.find(r=>r.name===p):a[0],{testAttributes:u}=_(N),[g,v]=c.useState(s==null?void 0:s.name),[f,C]=c.useState(s==null?void 0:s.content),[S,V]=c.useState(s==null?void 0:s.properties),[y,K]=c.useState([]),H=({name:r,content:o,properties:k})=>{v(r),V(k),f!==o&&C(o)},m=y==null?void 0:y.map(r=>({children:r.text}));return t.createElement("div",{className:"kl6-segmented-control"},t.createElement(W,{className:b("kl6-segmented-control-bar",n),cssConfig:i,...u},a.map(({name:r,content:o,properties:k,onClick:h,...P})=>{const q=w=>{H({name:r,content:o,properties:k}),h==null||h(w)};return t.createElement(J,{key:`tab_key_${r}`,badgeSize:d,role:"tab",className:b({active:g===r}),onClick:q,name:r,content:o,...P})}),!!(m!=null&&m.length)&&t.createElement("div",{className:"kl6-segmented-control-expander"},t.createElement(D,{overlay:m||[],disabled:!1,loading:!1,trigger:["click"],placement:"bottomRight"},t.createElement(L,{icon:t.createElement(R,null)})))),t.createElement("div",null,f&&l[f](S)))};try{T.displayName="SegmentedControl",T.__docgenInfo={description:"",displayName:"SegmentedControl",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/segmented-control/SegmentedControl.tsx",methods:[],props:{tabsData:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Tabs Data",name:"tabsData",required:!0,tags:{},type:{name:"SegmentedControlItemProps[]"}},contentData:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Content Data",name:"contentData",required:!0,tags:{},type:{name:"Record<string, (properties: SegmentedContentProperties | undefined) => ReactNode>"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Custom class name",name:"className",required:!1,tags:{},type:{name:"string"}},defaultActiveTab:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Initial segmented control item name",name:"defaultActiveTab",required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Size",name:"size",required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{x.displayName="SegmentedControlView",x.__docgenInfo={description:"",displayName:"SegmentedControlView",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/segmented-control/SegmentedControl.tsx",methods:[],props:{className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Custom class name",name:"className",required:!1,tags:{},type:{name:"string"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},tabsData:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Tabs Data",name:"tabsData",required:!0,tags:{},type:{name:"SegmentedControlItemProps[]"}},contentData:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Content Data",name:"contentData",required:!0,tags:{},type:{name:"Record<string, (properties: SegmentedContentProperties | undefined) => ReactNode>"}},defaultActiveTab:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"Initial segmented control item name",name:"defaultActiveTab",required:!1,tags:{},type:{name:"string"}},cssConfig:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TypeLiteral"}],description:"",name:"cssConfig",required:!0,tags:{},type:{name:"SegmentedControlCssConfig"}},testAttributes:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TypeLiteral"}],description:"",name:"testAttributes",required:!1,tags:{},type:{name:"TestingAttributes"}},badgeSize:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/segmented-control/types.ts",name:"TypeLiteral"}],description:"",name:"badgeSize",required:!1,tags:{},type:{name:"enum",raw:'"medium" | "large"',value:[{value:'"medium"'},{value:'"large"'}]}}},tags:{}}}catch{}export{T as S,x as a};
