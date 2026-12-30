import{H as n,h as m,R as s}from"./iframe-CQjx8IA3.js";import{S as u}from"./SegmentedButton-BKbCkT7h.js";import{T as f}from"./Toggle-Eb-x8KJq.js";import{T as k}from"./ToggleButtonGroup-CducOBjU.js";import{F as y}from"./Field-BO-VwKc3.js";import{S as g}from"./Select-B13SIuN5.js";import{R as h}from"./RangePicker-BhDRwbug.js";import{C as b}from"./Calendar-D-rrr5ea.js";const x=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  width: 100%;
`,T=n(y)`
  width: unset;
  max-width: unset;

  && .kl6-field-control-wrapper .kl6-field-control-box {
    min-width: max-content;
  }

  &&.kl6-field-label-position-before .kl6-field-label {
    width: max-content;
    padding-right: 8px;
  }

  &&.kl6-field-label-position-top .kl6-field-control-wrapper {
    justify-content: end;
  }
`,w=n(g)`
  ${e=>e.$width&&`width: ${e.$width};`}
`,N=n.span`
  height: 32px;
  display: flex;
  align-items: center;
`,q=(e,l)=>{switch(e.component){case"select":{const{component:r,label:t,width:a,...i}=e;return{control:s.createElement(w,{$width:a,disabled:l,...i}),label:t}}case"segmented-button":{const{component:r,label:t,...a}=e;return{control:s.createElement(u,{disabled:l,...a}),label:t}}case"toggle":{const{component:r,...t}=e;return{control:s.createElement(N,null,s.createElement(f,{disabled:l,...t}))}}case"toggle-button-group":{const{component:r,label:t,...a}=e;return{control:s.createElement(k,{disabled:l,...a}),label:t}}case"date-picker":{const{component:r,label:t,...a}=e;return{control:s.createElement(b,{...a}),label:t}}case"range-picker":{const{component:r,label:t,...a}=e;return{control:s.createElement(h,{...a}),label:t}}}},c=({filters:e,disabled:l,className:r,labelPosition:t="before",...a})=>{const{testAttributes:i}=m(a);return s.createElement(x,{...i,className:r},e.map((o,d)=>{const p=q(o,l);return s.createElement(T,{key:o.testId||o.klId||d,control:p.control,label:p.label,labelPosition:t})}))};try{c.displayName="QuickFilter",c.__docgenInfo={description:"",displayName:"QuickFilter",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/quick-filter/QuickFilter.tsx",methods:[],props:{className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/quick-filter/types.ts",name:"TypeLiteral"}],description:"Custom class name",name:"className",required:!1,tags:{},type:{name:"string"}},filters:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/quick-filter/types.ts",name:"TypeLiteral"}],description:"Filters array",name:"filters",required:!0,tags:{},type:{name:"QuickFilterItem[]"}},labelPosition:{defaultValue:{value:"before"},declarations:[{fileName:"kaspersky-hexa-ui/src/quick-filter/types.ts",name:"TypeLiteral"}],description:"Label position",name:"labelPosition",required:!1,tags:{},type:{name:"enum",raw:'"before" | "top"',value:[{value:'"before"'},{value:'"top"'}]}},disabled:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/quick-filter/types.ts",name:"TypeLiteral"}],description:"Disabled state",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{c as Q};
