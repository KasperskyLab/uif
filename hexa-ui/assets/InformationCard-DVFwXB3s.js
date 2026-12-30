import{ay as l,az as R,ac as z,H as s,ah as F,ai as _,ax as D,h as M,R as t,r as m}from"./iframe-CQjx8IA3.js";import{u as A}from"./useThemedComponent-DJQmvhUZ.js";const a=F(),o=e=>!["type","cssConfig"].includes(e),U=z`
  display: flex;
  flex-direction: ${e=>e.type==="horizontal"?"row":"column"};
  align-items: ${e=>e.type==="center"?"center":"start"};
  gap: ${l[8]}px;
  
  padding: ${a("padding")};
  background: ${a("enabled.background")};
  color: ${a("enabled.color")};
  border: 1px solid ${a("enabled.border")};
  border-radius: ${R[4]}px;
  &:focus-visible {
    box-shadow: none;
    outline: none;
  }

  width: ${({width:e})=>typeof e=="string"?e:`${e}px`};

  ${e=>e.$interactive&&`
  cursor: pointer;
  &:hover {
    background: ${a("hover.background")(e)};
  }
  &:active {
    background: ${a("pressed.background")(e)};
  }
  &:focus-visible {
    box-shadow: ${a("focus.boxShadow")(e)};
  }`}

  ${e=>e.disabled&&`
  &, &:hover, &:active {
    cursor: not-allowed;
    background: ${a("disabled.background")(e)};
    color: ${a("disabled.color")(e)};
    border-color: ${a("disabled.border")(e)};
  }`}
`,O=s.div.withConfig({shouldForwardProp:o})`
  display: flex;
  flex-direction: column;
  height: 100%;
  ${e=>e.type==="center"&&"align-items: center"};
  gap: ${l[8]}px;
`,j=s.div.withConfig({shouldForwardProp:o})`
  display: flex;
  gap: ${l[4]}px;
  flex-direction: column;
  ${e=>e.type==="center"&&"align-items: center"};
  width: 100%;
`,B=s.div.withConfig({shouldForwardProp:o})`
  display: flex;
  gap: ${l[4]}px;
  flex-direction: row;
  justify-content: ${e=>e.type==="center"?"center":"space-between"};
  width: 100%;
  font-family: ${a("fontFamily")};
  font-size: ${a("fontSize")};
  font-weight: ${a("fontWeight")};
  font-style: ${a("fontStyle")};
  line-height: ${a("lineHeight")};
  letter-spacing: ${a("letterSpacing")};
`,W=s.div`
  height: ${_(D.H5).lineHeight};
  display: flex;
  align-items: center;
`,G=s.div.withConfig({shouldForwardProp:o})`
  color: ${e=>a(e.disabled?"disabled.color":"enabled.descriptionColor")(e)};
  text-align: ${e=>e.type==="center"?"center":"start"}
`,J=s.div`
  margin-top: auto;
`,K=e=>A(e,{componentName:"informationCard",defaultValues:{size:"medium"}}),Q=s.div.withConfig({shouldForwardProp:e=>!["type","cssConfig"].includes(e)})`${U}`,N=e=>{const r=K(e),i=M(r);return t.createElement(X,{...i})},X=({type:e="vertical",selected:r=!1,disabled:i=!1,interactive:p=!1,width:x="auto",style:b,leftSide:u,title:f,description:y,rightCorner:g,children:h,footer:C,leftSideClassName:v,rightCornerClassName:T,titleClassName:$,descriptionClassName:w,contentClassName:L,footerClassName:V,cssConfig:n,testAttributes:q,...S})=>{const[d,I]=m.useState(r);m.useEffect(()=>{I(r)},[r]);const c=m.useMemo(()=>{const{selected:Y,unselected:Z,...k}=n;return d?{...k,...n.selected}:{...k,...n.unselected}},[n,d]),P=()=>u?t.createElement("div",{className:v},u):null,E=()=>g&&t.createElement(W,{className:T},g),H=()=>t.createElement(O,{type:e},t.createElement(j,{type:e},f&&t.createElement(B,{type:e,cssConfig:c,className:$},f,E()),y&&t.createElement(G,{type:e,cssConfig:c,className:w,disabled:i},y)),h&&t.createElement("div",{className:L},h),C&&t.createElement(J,{className:V},C));return t.createElement(Q,{type:e,style:b,selected:d,disabled:i,$interactive:p,width:x,cssConfig:c,tabIndex:p?0:void 0,...q,...S},P(),H())};try{N.displayName="InformationCard",N.__docgenInfo={description:"",displayName:"InformationCard",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/informationCard/InformationCard.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Custom theme",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card size",name:"size",required:!1,tags:{},type:{name:"enum",raw:"InformationCardSize",value:[{value:'"small"'},{value:'"medium"'}]}},style:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Inline styles",name:"style",required:!1,tags:{},type:{name:"CSSProperties"}},width:{defaultValue:{value:"auto"},declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card width",name:"width",required:!1,tags:{},type:{name:"string | number"}},type:{defaultValue:{value:"vertical"},declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card type",name:"type",required:!1,tags:{},type:{name:"enum",raw:"InformationCardType",value:[{value:'"horizontal"'},{value:'"vertical"'},{value:'"center"'}]}},selected:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Selected state",name:"selected",required:!1,tags:{},type:{name:"boolean"}},disabled:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Disabled state",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},interactive:{defaultValue:{value:"false"},declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"If interactive",name:"interactive",required:!1,tags:{},type:{name:"boolean"}},onClick:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"On click handler",name:"onClick",required:!1,tags:{},type:{name:"MouseEventHandler<HTMLElement>"}},value:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card value",name:"value",required:!1,tags:{},type:{name:"ReactNode"}},leftSide:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Left icon (with or without badge)",name:"leftSide",required:!1,tags:{},type:{name:"ReactNode"}},title:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card title",name:"title",required:!1,tags:{},type:{name:"ReactNode"}},description:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Card description",name:"description",required:!1,tags:{},type:{name:"string"}},rightCorner:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Right corner control",name:"rightCorner",required:!1,tags:{},type:{name:"ReactNode"}},footer:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Controls",name:"footer",required:!1,tags:{},type:{name:"ReactNode"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"},{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"Custom content",name:"children",required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Component className",name:"className",required:!1,tags:{},type:{name:"string"}},leftSideClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Left icon className",name:"leftSideClassName",required:!1,tags:{},type:{name:"string"}},titleClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Title className",name:"titleClassName",required:!1,tags:{},type:{name:"string"}},descriptionClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Description className",name:"descriptionClassName",required:!1,tags:{},type:{name:"string"}},rightCornerClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Right corner className",name:"rightCornerClassName",required:!1,tags:{},type:{name:"string"}},contentClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Content className",name:"contentClassName",required:!1,tags:{},type:{name:"string"}},footerClassName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/informationCard/types.ts",name:"TypeLiteral"}],description:"Footer className",name:"footerClassName",required:!1,tags:{},type:{name:"string"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{N as I};
