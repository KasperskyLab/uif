import{ac as l,H as i,Q as t,R as p,j as u}from"./iframe-CQjx8IA3.js";const c=l`
  display: block;
  background: var(--skeleton--bg);
  height: 24px;
  max-width: 400px;
  width: 100%;
  border-radius: 8px;
  position: relative;
  overflow: hidden;

  &.small {
    height: 20px;
    max-width: 320px;
  }

  &.medium {
    height: 24px;
    max-width: 400px;
  }

  &.large {
    height: 32px;
    max-width: 88px;
  }

  &.flex {
    height: auto;
    max-width: none;
  }

  &.flex-width {
    max-width: none;
    flex: 1;
  }

  &:before {
    color: transparent;
    content: '';
    height: 100%;
    inset: 0;
    position: absolute;
    width: 80px;
    transform: translateX(-300px);
    background: linear-gradient(90deg, transparent 0%, var(--skeleton--bg_wave) 50%, transparent 100%);
    animation: 4s infinite animation-wave ease-in;
  }

  @keyframes animation-wave {
    0% {
      transform: translateX(-100px);
    }
    50% {
      transform: translateX(4000px);
    }
    100% {
      transform: translateX(4000px);
    }
  }
`,f=l`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 8px;
`,y=({className:a,size:e,flexWidth:r,testAttributes:d,...o})=>{const m={small:e===t.Small,medium:e===t.Medium,large:e===t.Large,flex:e==="flex"};return p.createElement("div",{className:u(a,m,{"flex-width":r}),...d,...o})},s=i(y)`
  ${c}
`,n=i.div`
  ${f}
`;try{s.displayName="Skeleton",s.__docgenInfo={description:"",displayName:"Skeleton",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/skeleton/Skeleton.tsx",methods:[],props:{style:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/skeleton/types.ts",name:"TypeLiteral"}],description:"",name:"style",required:!1,tags:{},type:{name:"CSSProperties"}},className:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/skeleton/types.ts",name:"TypeLiteral"}],description:"Css class",name:"className",required:!1,tags:{},type:{name:"string"}},size:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/skeleton/types.ts",name:"TypeLiteral"}],description:"size - specific height and width",name:"size",required:!1,tags:{},type:{name:"enum",raw:'Size.Small | Size.Medium | Size.Large | "flex"',value:[{value:'"small"',description:"",fullComment:"",tags:{}},{value:'"medium"',description:"",fullComment:"",tags:{}},{value:'"large"',description:"",fullComment:"",tags:{}},{value:'"flex"'}]}},flexWidth:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/skeleton/types.ts",name:"TypeLiteral"}],description:"width fixed or auto",name:"flexWidth",required:!1,tags:{},type:{name:"boolean"}},testAttributes:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/skeleton/types.ts",name:"TypeLiteral"}],description:"",name:"testAttributes",required:!1,tags:{},type:{name:"TestingProps"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}try{n.displayName="SkeletonTemplate",n.__docgenInfo={description:"",displayName:"SkeletonTemplate",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/skeleton/Skeleton.tsx",methods:[],props:{ref:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"ref",required:!1,tags:{},type:{name:"((instance: HTMLDivElement | null) => void) | RefObject<HTMLDivElement> | null"}},"kl-id":{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"}],description:"",name:"kl-id",parent:{fileName:"kaspersky-hexa-ui/src/@types/imask/index.d.ts",name:"HTMLAttributes"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"any"}},as:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"as",required:!1,tags:{},type:{name:"undefined"}},forwardedAs:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/styled-components/index.d.ts",name:"TypeLiteral"}],description:"",name:"forwardedAs",required:!1,tags:{},type:{name:"undefined"}}},tags:{}}}catch{}export{s as S,n as a};
