import{ai as u,ax as c,ac as m,ah as h,h as f,R as t,A as y,H as g}from"./iframe-CQjx8IA3.js";import"./imaskDateOptionsGenerator-CoH4Iauf.js";import{T as k}from"./TextReducer-B_Ah0P-K.js";import{T as b}from"./index-DTDcXzLg.js";import{u as x}from"./useThemedComponent-DJQmvhUZ.js";import{B as T}from"./Badge-CRZNSrTb.js";const a=h(),v=m`
  &.ant-tag-hidden {
    display: none;
  }

  ${u(c.BTM3)};
  display: flex;
  align-items: center;
  height: ${a("height")};
  gap: 2px;
  margin: 0;
  padding: ${a("padding")};
  border-radius: 20px;
  background: ${a("enabled.background")};
  color: ${a("enabled.color")};
  cursor: default;
  border: none;
  outline: none;
  max-width: 100%;
  
  .ant-tag-close-icon {
    margin: 0;
    display: flex;
    align-items: center;
  }

  &:hover {
    background: ${a("hover.background")};
  }
  &:active {
    background: ${a("active.background")};
  }
  &:focus-visible {
    box-shadow: ${a("focus.boxShadow")};
    outline: none;
  }

  ${e=>e.disabled&&`
  &, &:hover, &:active, &:focus-visible {
    background: ${a("disabled.background")(e)};
    color: ${a("disabled.color")(e)};
    box-shadow: none;
  }`}
`,C=e=>x(e,{componentName:"chip",defaultValues:{size:"medium"},propsToDrill:["size"]}),N=g(b).withConfig({shouldForwardProp:e=>!["cssConfig"].includes(e)})`${v}`,l=e=>{const i=C(e),s=f(i);return t.createElement(w,{...s})},w=({label:e,icon:i,counter:s,disabled:r=!1,onClose:n,testId:V,testAttributes:o,size:L,truncationWidth:p,...d})=>t.createElement(N,{closable:!r,disabled:r,onClose:n,closeIcon:t.createElement(y,{size:"medium"}),tabIndex:0,...o,...d},i,t.createElement(k,{truncationWidth:p},e),s&&t.createElement(T,{count:s,mode:"neutral"}));try{l.displayName="Chip",l.__docgenInfo={description:"",displayName:"Chip",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/chip/Chip.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Chip size",name:"size",required:!1,tags:{},type:{name:"enum",raw:"ChipSize",value:[{value:'"medium"'},{value:'"large"'}]}},label:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Chip label",name:"label",required:!1,tags:{},type:{name:"ReactNode"}},icon:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Icon before label",name:"icon",required:!1,tags:{},type:{name:"ReactElement<any, string | JSXElementConstructor<any>>"}},counter:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Counter value",name:"counter",required:!1,tags:{},type:{name:"number"}},disabled:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Disabled state",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},truncationWidth:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"The width at which the chip will be truncated",name:"truncationWidth",required:!1,tags:{},type:{name:"number"}},onClose:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/chip/types.ts",name:"TypeLiteral"}],description:"Callback executed when tag is closed",name:"onClose",required:!1,tags:{},type:{name:"((e?: MouseEvent<HTMLElement, MouseEvent>) => void)"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{l as C};
