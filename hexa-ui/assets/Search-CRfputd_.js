import{ac as x,h as T,r as b,R as s,H as I}from"./iframe-CQjx8IA3.js";import{D as w}from"./Dropdown-yU4zyNKg.js";import{T as N}from"./Textbox-CiSXJj2M.js";import{I as v}from"./IconSearch-Q8lDUbKO.js";import{u as C}from"./useTranslation-Dw53Ppw7.js";const V=x`
  overflow: hidden;
  
  .ant-input-prefix {
    margin-right: 8px;
  }
  
  &.kl6-search-button-left .ant-input-prefix {
    margin-left: -12px;
  }
  
  &.kl6-search-button-right .ant-input-suffix {
    margin-right: -12px;
  }

  .ant-input-group-addon {
    padding: 0;
    background-color: transparent;
  }
  
  &&.ant-input-affix-wrapper:not(.ant-input-affix-wrapper-disabled):hover,
  .ant-input-affix-wrapper:not(.ant-input-affix-wrapper-disabled):hover{
    z-index: 1;
  }
`,q=I(N)`
  ${V}
`,p=e=>{const{value:o,placeholder:d="search.dotted",dropdownOverlay:r,children:i,onClearClick:u,prefix:a,suffix:n,searchIconTestId:t="search-icon",testId:c,showClearButton:H=!0,klId:m,...f}=e,{testAttributes:y}=T(e),{t:h}=C(),k=h(d),g=b.useMemo(()=>!a&&(n||s.createElement(v,{klId:t,testId:t})),[a,n,t]),l=s.createElement(q,{placeholder:k,value:o,prefix:a,suffix:g,showClearButton:!0,onClearClick:u,...y,...f});return i||r?s.createElement(w,{klId:`${m}-dropdown`,testId:`${c}-dropdown'`,overlay:i||r,trigger:["click"]},l):l};try{p.displayName="Search",p.__docgenInfo={description:"",displayName:"Search",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/search/Search.tsx",methods:[],props:{className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"string"}},"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},onChange:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Handler",name:"onChange",required:!1,tags:{},type:{name:"((value: string, mask?: IMaskInputProps) => void)"}},disabled:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Disabled",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},value:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Controlled Value",name:"value",required:!1,tags:{},type:{name:"string"}},onClearClick:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"",name:"onClearClick",required:!1,tags:{},type:{name:"(() => void)"}},showClearButton:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"",name:"showClearButton",required:!1,tags:{},type:{name:"boolean"}},validationStatus:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Validation status",name:"validationStatus",required:!1,tags:{},type:{name:"enum",raw:'"default" | "error" | "success"',value:[{value:'"default"'},{value:'"error"'},{value:'"success"'}]}},searchIconTestId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/search/types.ts",name:"TypeLiteral"}],description:"",name:"searchIconTestId",required:!1,tags:{},type:{name:"string"}},dropdownOverlay:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/search/types.ts",name:"TypeLiteral"}],description:"",name:"dropdownOverlay",required:!1,tags:{},type:{name:"DropdownOverlayProp"}}},tags:{}}}catch{}export{p as S};
