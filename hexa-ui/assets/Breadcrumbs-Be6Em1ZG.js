import{ac as y,H as c,ah as k,h as g,R as a,A as T,T as E,L as v}from"./iframe-CQjx8IA3.js";import{D as u}from"./Dropdown-yU4zyNKg.js";import{o as _}from"./Menu3-D_j6_NzN.js";import{u as B}from"./useThemedComponent-DJQmvhUZ.js";const t=k(),f=y`
  font-family: ${t("fontFamily")};
  font-size: ${t("fontSize")};
  line-height: ${t("lineHeight")};
  font-weight: ${t("fontWeight")};
  font-style: ${t("fontStyle")};
  letter-spacing: ${t("letterSpacing")};
`,x=y`
  display: flex;
  align-items: center;

  && a {
    ${f}
    &, &:link, &:visited, &:focus, &:active {
      color: ${t("enabled.color")};
    }
    &:hover {
      color: ${t("hover.color")};
    }
    &.kl-components-link_disabled {
      color: ${t("disabled.color")};
    }
  }
`,I=c.span`
  ${f}
  color: ${t("enabled.color")};
  margin: 0 ${t("gap")};
`,N=c(u.MenuItem).withConfig({shouldForwardProp:e=>!["cssConfig"].includes(e)})`
  &:not(.ant-dropdown-menu-item-selected) {
    a:not(.kl-components-link_disabled) {
      &, &:link, &:visited, &:focus, &:active, &:hover {
        color: ${t("selected.color")};
      }
    }
  }
`,L=e=>B(e,{componentName:"breadcrumbs",defaultValues:{size:"medium"},propsToDrill:["size"]}),w=5,S=1,P=2,$="/",V=c.nav.withConfig({shouldForwardProp:e=>!["cssConfig"].includes(e)})`${x}`,p=e=>{const s=L(e),r=g(s);return a.createElement(C,{...r})},i=({route:e,isLastItem:s,size:r,cssConfig:l})=>a.createElement(a.Fragment,null,r==="medium"&&s?a.createElement(E,{type:r==="medium"?"BTM3":"BTM4"},e.name):a.createElement(b,{route:e}),!s&&a.createElement(h,{cssConfig:l})),b=({route:e})=>a.createElement(v,{href:e.url,onClick:e.onClick,disabled:e.disabled},e.name),h=({cssConfig:e})=>a.createElement(I,{cssConfig:e},$),C=({routes:e=[],size:s="medium",testAttributes:r,cssConfig:l,...m})=>a.createElement(V,{cssConfig:l,...r,...m},e.length<=w?e.map((n,o,{length:d})=>a.createElement(i,{route:n,key:n.url,isLastItem:d-1===o,cssConfig:l,size:s})):a.createElement(a.Fragment,null,e.slice(0,S).map(n=>a.createElement(i,{key:n.url,route:n,cssConfig:l,size:s})),a.createElement(u,{overlay:M(e,l)},a.createElement(T,{icon:a.createElement(_,null),size:s==="medium"?"large":"medium"})),a.createElement(h,{cssConfig:l}),e.slice(-P).map((n,o,{length:d})=>a.createElement(i,{key:n.url,route:n,isLastItem:d-1===o,cssConfig:l,size:s})))),M=(e,s)=>a.createElement(u.Menu,null,e.map((r,l,{length:m})=>a.createElement(N,{key:r.name,cssConfig:s,disabled:r.disabled,className:m-1===l?"ant-dropdown-menu-item-selected":""},a.createElement(b,{route:r}))));try{p.displayName="Breadcrumbs",p.__docgenInfo={description:"",displayName:"Breadcrumbs",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/breadcrumbs/Breadcrumbs.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},size:{defaultValue:{value:"medium"},declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"Size",name:"size",required:!1,tags:{},type:{name:"enum",raw:"BreadcrumbsSize",value:[{value:'"small"'},{value:'"medium"'}]}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},routes:{defaultValue:{value:"[]"},declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"Array of routes for breadcrumbs",name:"routes",required:!1,tags:{},type:{name:"Route[]"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{i.displayName="BreadcrumbsItem",i.__docgenInfo={description:"",displayName:"BreadcrumbsItem",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/breadcrumbs/Breadcrumbs.tsx",methods:[],props:{route:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"",name:"route",required:!0,tags:{},type:{name:"Route"}},isLastItem:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"",name:"isLastItem",required:!1,tags:{},type:{name:"boolean"}},cssConfig:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"",name:"cssConfig",required:!0,tags:{},type:{name:"BreadcrumbsCssConfig"}},size:{defaultValue:{value:"medium"},declarations:[{fileName:"kaspersky-hexa-ui/src/breadcrumbs/types.ts",name:"TypeLiteral"}],description:"",name:"size",required:!1,tags:{},type:{name:"enum",raw:"BreadcrumbsSize",value:[{value:'"small"'},{value:'"medium"'}]}}},tags:{}}}catch{}export{p as B,P as I,w as M,$ as S,i as a,S as b};
