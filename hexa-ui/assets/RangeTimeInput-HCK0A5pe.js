import{b as g}from"./imaskDateOptionsGenerator-CoH4Iauf.js";import{R as x}from"./RangeSeparator-Cu8xpODR.js";import{ac as b,R as a,H as v}from"./iframe-CQjx8IA3.js";import{T}from"./TimeInput-DY6vKEHl.js";const H=b`
  display: flex;
  flex-wrap: nowrap;
  height: 32px;
  gap: 4px;
  align-items: center;
  border-radius: 8px;
  padding: 6px 12px;
  border: 1px solid var(--input_datetime_picker--border--enabled);

  &.error:not(:has(.kl6-textbox-readonly)):not(:has(.kl6-textbox-disabled)) {
    border-color: var(--input_datetime_picker--border--error)
  }

  &.success:not(:has(.kl6-textbox-readonly)):not(:has(.kl6-textbox-disabled)) {
    border-color: var(--input_datetime_picker--border--success)
  }

  &:has(.kl6-textbox-readonly, .kl6-textbox-disabled) {
    border-color: var(--input_datetime_picker--border--disabled)
  }

  &:hover {
    border-color: var(--input_datetime_picker--border--hover);
  }

  &:has(.ant-input:focus, .ant-input:focus-visible) {
    border-color: var(--input_datetime_picker--border--enabled);
    box-shadow: 0px 0px 0px 2px var(--focus--stroke);
  }

  .ant-input.ant-input.ant-input {
    &,
    &:hover,
    &:focus,
    &:focus-visible {
      border: none;
      background: transparent;
      box-shadow: none;
      field-sizing: content;
      width: auto;
      padding: 0;
      border-radius: 0;
      height: auto;
    }
  }

  &:has(input:not(:placeholder-shown), input:focus) .hexa-ui-range-separator {
    color: var(--text--primary);
  }
`,N=v.div`
  ${H}
`,i=({format:t=g,testId:e,placeholder:n,theme:l,valueStart:p,valueEnd:u,onChangeStart:o,onChangeEnd:d,className:m,disabled:c,readOnly:y,validationStatus:s})=>{const r=(f,h,k)=>a.createElement(T,{value:f,testId:k,format:t,placeholder:n,onChange:h,theme:l,className:m,disabled:c,readOnly:y,validationStatus:s});return a.createElement(N,{className:`hexa-ui-time-range ${s}`},r(p,o,e&&`${e}-start`),a.createElement(x,null),r(u,d,e&&`${e}-end`))};try{i.displayName="RangeTimeInput",i.__docgenInfo={description:"",displayName:"RangeTimeInput",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/time-input/RangeTimeInput.tsx",methods:[],props:{format:{defaultValue:{value:"HH:mm:ss"},declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"format",required:!1,tags:{},type:{name:"enum",raw:'"HH:mm" | "HH:mm:ss" | "HH:mm:ss.ms" | "h:mm aaa"',value:[{value:'"HH:mm"'},{value:'"HH:mm:ss"'},{value:'"HH:mm:ss.ms"'},{value:'"h:mm aaa"'}]}},placeholder:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"placeholder",required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"ThemeKey",value:[{value:'"light"',description:"",fullComment:"",tags:{}},{value:'"dark"',description:"",fullComment:"",tags:{}},{value:'"b2c-light"',description:"",fullComment:"",tags:{}},{value:'"b2c-dark"',description:"",fullComment:"",tags:{}}]}},valueStart:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"valueStart",required:!1,tags:{},type:{name:"string"}},valueEnd:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"valueEnd",required:!1,tags:{},type:{name:"string"}},onChangeStart:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"onChangeStart",required:!1,tags:{},type:{name:"((value: string, mask?: IMaskInputProps) => void)"}},onChangeEnd:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/time-input/types.ts",name:"TypeLiteral"}],description:"",name:"onChangeEnd",required:!1,tags:{},type:{name:"((value: string, mask?: IMaskInputProps) => void)"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"string"}},disabled:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Disabled",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},readOnly:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Read only",name:"readOnly",required:!1,tags:{},type:{name:"boolean"}},validationStatus:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/input/types.ts",name:"TypeLiteral"}],description:"Validation status",name:"validationStatus",required:!1,tags:{},type:{name:"enum",raw:'"default" | "error" | "success"',value:[{value:'"default"'},{value:'"error"'},{value:'"success"'}]}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{i as R};
