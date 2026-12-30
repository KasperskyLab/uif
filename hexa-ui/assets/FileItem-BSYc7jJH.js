import{R as a,b as q,H as c,S as p,Y as h,aN as F,r as N,x as U,A as g,aO as T}from"./iframe-CQjx8IA3.js";import{L as I}from"./Loader-BAKI06gn.js";import{r as H}from"./Download2-BbwIP89T.js";import{o as z}from"./Reload-CnoWTY4W.js";import{l as A}from"./StatusOkOutline-BY97zK-_.js";import{u as M}from"./useTranslation-Dw53Ppw7.js";const R=a.forwardRef((e,t)=>a.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,fill:"none",viewBox:"0 0 16 16",ref:t,...e},a.createElement("path",{fill:q(e.color)||e.color||"currentColor",fillRule:"evenodd",d:"M4.7941 1.044c-1.1321 0-2.05.9178-2.05 2.05v9.812c0 1.1322.9179 2.05 2.05 2.05h6.2118c1.2426 0 2.25-1.0074 2.25-2.25V6.1009a1.15 1.15 0 0 0-.3089-.7842l-3.6425-3.907a1.15 1.15 0 0 0-.8411-.3657zm-.75 2.05a.75.75 0 0 1 .75-.75h3.2201v2.1434c0 1.1321.9178 2.05 2.05 2.05h1.8917v6.1686a.95.95 0 0 1-.95.95H4.7941a.75.75 0 0 1-.75-.75zm7.0516 2.1434L9.3142 3.3265v1.1609a.75.75 0 0 0 .75.75z"}))),_=a.memo(a.forwardRef((e,t)=>{const{klId:s,testId:n,...l}=e;return a.createElement(R,{"kl-id":s,"data-testid":n,ref:t,...l})}));_.displayName="File";const S=a.forwardRef((e,t)=>a.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:16,height:16,fill:"none",viewBox:"0 0 16 16",ref:t,...e},a.createElement("path",{fill:q(e.color)||e.color||"currentColor",fillRule:"evenodd",d:"M11.6 1.7H4.4c-1.4912 0-2.7 1.2088-2.7 2.7v7.2c0 1.4912 1.2088 2.7 2.7 2.7h7.2c1.4911 0 2.7-1.2088 2.7-2.7V4.4c0-1.4912-1.2089-2.7-2.7-2.7M3 4.4C3 3.6268 3.6267 3 4.4 3h7.2c.7731 0 1.4.6268 1.4 1.4v7.2c0 .7732-.6269 1.4-1.4 1.4H4.4c-.7733 0-1.4-.6268-1.4-1.4zm5 .0434a.75.75 0 0 1 .75.75v2.91a.75.75 0 0 1-1.5 0v-2.91a.75.75 0 0 1 .75-.75m-.0001 7.1248a.85.85 0 1 0 0-1.7.85.85 0 0 0 0 1.7"}))),E=a.memo(a.forwardRef((e,t)=>{const{klId:s,testId:n,...l}=e;return a.createElement(S,{"kl-id":s,"data-testid":n,ref:t,...l})}));E.displayName="StatusDangerOutlineSquare";const P=()=>["B","KB","MB","GB","TB","PB"],C=e=>{const t=P();let s=e,n=0;for(;s>1024&&n<t.length-1;)n+=1,s/=1024;const l=s.toFixed(2),u=s.toFixed(0);return`${+l-Math.floor(+l)===0?u:l} ${t[n]}`};function B(e){const t=e.match(/(.){5}(\.[^.]*)?$/);if(t){const s=t[0];return[e.slice(0,-s.length),s]}return[e,""]}const r=F().file,v=c.div`
  display: flex; 
  white-space: pre;
  word-break: keep-all;
`,b=c.div`
  overflow: hidden;
  text-overflow: ellipsis;
`,W=({children:e})=>{const t=N.useRef(null),[s,n]=N.useState(!1);N.useEffect(()=>{if(!t.current)return;const i=t.current,o=new ResizeObserver(()=>{n(i.offsetWidth<i.scrollWidth)});return o.observe(i),()=>o.unobserve(i)},[t.current]);const[l,u]=B(e),f=a.createElement(v,null,a.createElement(b,{ref:t},l),u);return s?a.createElement(U,{text:e},f):f},d=c(({children:e,truncateName:t,...s})=>!t||e.length<15?a.createElement(h,{...s,type:"BTR3"},e):a.createElement(h,{...s,type:"BTR3"},a.createElement(W,null,e)))`
  overflow: hidden;
  word-break: break-word;
`,m=c(({percent:e,size:t,...s})=>{const{t:n}=M(),l=C(t);if(e===void 0)return a.createElement(h,{...s,type:"BTR4"},l);const u=(Number.parseFloat(l)*e/100).toFixed(2);return a.createElement(h,{...s,type:"BTR4"},n("uploader.progress",{progress:u,size:l}))})``,x=c(h).attrs({type:"BTR4"})``,k=c(p).attrs({gap:8,width:"initial",wrap:"nowrap"})`
  background: ${r.enabled.background};
  border: 1px solid ${r.enabled.border};
  border-radius: 4px;
  padding: 5px 11px;

  > :nth-child(1) {
    flex: 1;
  }

  > :nth-child(2) {
    flex: 0 0 auto;
  }

  svg {
    flex: 0 0 auto;
  }

  ${d} {
    color: ${r.enabled.name};
  }

  ${m} {
    color: ${r.enabled.size};
  }

  .file-icon, .download-icon {
    color: ${r.enabled.icon};
  }

  &:hover {
    background: ${r.hover.background};
    border-color: ${r.hover.border};

    ${d} {
      color: ${r.hover.name};
    }
  }

  ${e=>e.$done&&`
    &:not(:hover) .close-icon {
      display: none;
    }
  `}

  ${e=>e.$done&&!e.$disabled&&`
    &:active {
      background-color: ${r.active.background};
      border-color: ${r.active.border};
    }
  `}

  ${e=>e.$done&&!e.$disabled&&e.onClick&&`
    &:not(:hover) .download-icon {
      display: none;
    }

    &:hover {
      cursor: pointer;

      .file-icon {
        display: none;
      }
    }
  `}

  ${e=>e.$done&&e.$disabled&&`
    .close-icon {
      display: none;
    }
  `}

  ${e=>e.$error&&`
    &, &:hover {
      background: ${r.invalid.background};
      border-color: ${r.invalid.border};

      .error-icon {
        color: ${r.invalid.icon};
      }

      ${d} {
        color: ${r.invalid.name};
      }

      ${x} {
        color: ${r.invalid.validation};
      }
    }
  `}

  .success-icon {
    color: ${r.success.icon};
  }

  ${e=>e.$disabled&&`
    &, &:hover {
      background: ${r.disabled.background};
      border-color: ${r.disabled.border};

      .file-icon, .error-icon {
        color: ${r.disabled.icon};
      }

      ${d}, ${x} {
        color: ${r.disabled.name};
      }

      ${m} {
        color: ${r.disabled.size};
      }
    }
  `}
`,$=c.div``;try{v.displayName="TextReducerContainer",v.__docgenInfo={description:"",displayName:"TextReducerContainer",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"ref",required:!1,tags:{},type:{name:"((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null"}},"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{b.displayName="TextReducerPart1",b.__docgenInfo={description:"",displayName:"TextReducerPart1",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"ref",required:!1,tags:{},type:{name:"((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null"}},"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{d.displayName="FileName",d.__docgenInfo={description:"",displayName:"FileName",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{m.displayName="FileSize",m.__docgenInfo={description:"",displayName:"FileSize",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{onClick:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"onClick",required:!1,tags:{},type:{name:"(() => void)"}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"size",required:!0,tags:{},type:{name:"number"}},percent:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"percent",required:!1,tags:{},type:{name:"number"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{x.displayName="FileError",x.__docgenInfo={description:"",displayName:"FileError",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{k.displayName="FileWrapper",k.__docgenInfo={description:"",displayName:"FileWrapper",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"",name:"size",required:!1,tags:{deprecated:"Use gap instead"},type:{name:"number"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},height:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Height",name:"height",required:!1,tags:{},type:{name:"string"}},width:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Width",name:"width",required:!1,tags:{},type:{name:"enum",raw:'"initial"',value:[{value:'"initial"'}]}},wrap:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Flex wrap",name:"wrap",required:!1,tags:{},type:{name:"enum",raw:'"nowrap"',value:[{value:'"nowrap"'}]}},align:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Flex align",name:"align",required:!1,tags:{},type:{name:"AlignItems"}},direction:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Direction",name:"direction",required:!1,tags:{},type:{name:"enum",raw:'"horizontal" | "vertical"',value:[{value:'"horizontal"'},{value:'"vertical"'}]}},gap:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:`Gap between elements

closest - 2px,
dependent - 4px,
related - 8px,
grouped - 16px,
section - 24px,
separated - 32px`,name:"gap",required:!1,tags:{},type:{name:"8 | ([Gap, Gap] & 8)"}},justify:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:"Justify content",name:"justify",required:!1,tags:{},type:{name:"JustifyContent"}},maxWidth:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/space/Space.tsx",name:"TypeLiteral"}],description:`none - no width limit,
medium - 872px,
large - 1592px`,name:"maxWidth",required:!1,tags:{},type:{name:"enum",raw:'"none" | "medium" | "large"',value:[{value:'"none"'},{value:'"medium"'},{value:'"large"'}]}},$disabled:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"$disabled",required:!1,tags:{},type:{name:"boolean"}},$done:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"$done",required:!1,tags:{},type:{name:"boolean"}},$error:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"$error",required:!1,tags:{},type:{name:"boolean"}},$uploading:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",name:"TypeLiteral"}],description:"",name:"$uploading",required:!1,tags:{},type:{name:"boolean"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{$.displayName="UploadListWrapper",$.__docgenInfo={description:"",displayName:"UploadListWrapper",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/wrappers.tsx",methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"ref",required:!1,tags:{},type:{name:"((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null"}},"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}function V({className:e,disabled:t,name:s,onDownload:n,onRemove:l,onUpload:u,percent:f,size:i,status:o,truncateName:w,...y}){if(o==="uploading"||o===void 0)return a.createElement(k,{$disabled:t,className:e},a.createElement(p,{gap:8,wrap:"nowrap",style:{overflow:"hidden"}},o==="uploading"?a.createElement(I,{size:"small"}):a.createElement(_,{className:"file-icon"}),a.createElement(d,{truncateName:w},s)),a.createElement(p,{gap:8},i&&a.createElement(m,{percent:f,size:i}),a.createElement(g,{className:"close-icon",disabled:t,icon:a.createElement(T,null),onClick:l,size:"large"})));if(o==="error"){const L=typeof y.error=="string"?y.error:y.error instanceof Error?y.error.message:String(y.error);return a.createElement(k,{className:e,$disabled:t,$error:!0,align:"flex-start"},a.createElement(p,{align:"flex-start",gap:8,wrap:"nowrap",style:{overflow:"hidden"}},a.createElement(E,{className:"error-icon",style:{marginTop:2}}),a.createElement(p,{align:"flex-start",direction:"vertical",wrap:"nowrap",style:{overflow:"hidden"}},a.createElement(d,{style:{maxWidth:"100%"},truncateName:w},s),a.createElement(x,null,L))),a.createElement(p,{gap:4},a.createElement(g,{disabled:t,icon:a.createElement(z,null),onClick:u,size:"large"}),a.createElement(g,{className:"close-icon",disabled:t,icon:a.createElement(T,null),onClick:l,size:"large"})))}return a.createElement(k,{$disabled:t,$done:!0,className:e,onClick:t?void 0:n},a.createElement(p,{gap:8,wrap:"nowrap",style:{overflow:"hidden"}},o==="success"?a.createElement(A,{className:"success-icon file-icon"}):a.createElement(_,{className:"file-icon"}),!t&&n&&a.createElement(H,{className:"download-icon"}),a.createElement(d,{truncateName:w},s)),a.createElement(p,{gap:8},i&&a.createElement(m,{size:i}),a.createElement(g,{className:"close-icon",disabled:t,icon:a.createElement(T,null),onClick:L=>{L.stopPropagation(),l==null||l()},size:"large"})))}try{V.displayName="FileItem",V.__docgenInfo={description:"",displayName:"FileItem",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",methods:[],props:{className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"className",required:!1,tags:{},type:{name:"string"}},disabled:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"disabled",required:!1,tags:{},type:{name:"boolean"}},error:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"error",required:!1,tags:{},type:{name:"any"}},name:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"name",required:!0,tags:{},type:{name:"string"}},onDownload:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"onDownload",required:!1,tags:{},type:{name:"(() => void)"}},onRemove:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"onRemove",required:!1,tags:{},type:{name:"(() => void)"}},onUpload:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"onUpload",required:!1,tags:{},type:{name:"(() => void)"}},percent:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"percent",required:!1,tags:{},type:{name:"number"}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"size",required:!0,tags:{},type:{name:"number"}},status:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"status",required:!1,tags:{},type:{name:"enum",raw:'"error" | "success" | "done" | "uploading" | "removed"',value:[{value:'"error"'},{value:'"success"'},{value:'"done"'},{value:'"uploading"'},{value:'"removed"'}]}},truncateName:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/upload/UploadList/FileItem.tsx",name:"TypeLiteral"}],description:"",name:"truncateName",required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}export{V as F,$ as U,E as a,C as c,_ as o};
