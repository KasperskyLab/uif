import{r as _,R as r,a5 as p,H as d,O as u,z as E,T as k}from"./iframe-CQjx8IA3.js";const w=e=>/^#([A-Fa-f0-9]{3,4}){1,2}$/.test(e),$=(e,s)=>e.match(new RegExp(`.{${s}}`,"g")),v=e=>parseInt(e.repeat(2/e.length),16),N=e=>typeof e<"u"?e/255:1,g=e=>{if(!w(e))return"";const s=Math.floor((e.length-1)/3),l=$(e.slice(1),s),[n,t,i,o]=l.map(v);return`rgba(${n}, ${t}, ${i}, ${String(N(o)).slice(0,3)})`},h=(e,s)=>Object.keys(e).find(l=>e[l]===s&&l.includes("_")),P=d.div`
  display: flex;
  align-items: center;
  gap: 8px;
  ${e=>e.margin&&`margin-left: ${e.margin}px;`};
`,c=d(k)`
  ${e=>e.width&&`width: ${e.width}px;`};
  ${e=>e.margin&&`margin-left: ${e.margin}px;`};
`,x=d.div`
  display: flex;
  padding: 8px;
  justify-content: space-between;
  align-items: center;
  min-width: 450px;

  .ds-colorBox {
    background-color: ${e=>e.color};
    width: 48px;
    height: 32px;
  }

  ${e=>e.theme===u.Dark&&`
    background-color: ${p.coldgrey_900};
    color: ${p.neutral_0};
  `}
`,B=d.div`
  margin: 0 8px;

  .ds-colorBox {
    background-color: ${e=>e.color};
    width: 150px;
    height: 50px;
  }
`,C=d.div`
  padding: 10px 10px 20px 10px;
  display: flex;
`,T=d.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 1200px;
`,O=e=>{const s={};return Object.keys(e).forEach(l=>{const n=l.split("_").slice(0,-1).join("_");s[n]||(s[n]={}),s[n][l]=e[l]}),s},f=({source:e})=>{const s=O(e);return r.createElement(T,null,Object.entries(s).map(([l,n])=>r.createElement(C,{key:l},Object.entries(n).map(([t,i])=>r.createElement(B,{color:i,key:t},t,r.createElement("div",{className:"ds-colorBox"}))))))},m={1:{textType:"H5",margin:0},2:{textType:"H6",margin:8},3:{textType:"BTM2",margin:16},4:{textType:"BTM3",margin:32},5:{textType:"BTM4",margin:64}},y=({source:e})=>{const s=_.useMemo(()=>{const n=(t,i=1)=>Object.keys(t).reduce((o,a)=>(typeof t[a]=="object"&&!("light"in t[a]&&"dark"in t[a])?o[a]=n(t[a],i+1):o[a]={light:{value:t[a].light,alias:h(p,t[a].light)},dark:{value:t[a].dark,alias:h(p,t[a].dark)}},o),{});return n(e)},[e]),l=(n,t=1)=>Object.keys(n).map(i=>{var o;if(typeof n[i]=="object"&&"dark"in n[i]&&"light"in n[i]){const a=n[i];return r.createElement(P,{margin:((o=m[t])==null?void 0:o.margin)??m[1],key:i},r.createElement(c,{width:128},i),r.createElement(x,{color:a.light.value},r.createElement("div",{className:"ds-colorBox"}),r.createElement(c,{width:120},a.light.alias),r.createElement(c,{width:90},a.light.value),r.createElement(c,{width:160},g(a.light.value))),r.createElement(x,{className:E("",u.Dark),color:a.dark.value,theme:u.Dark},r.createElement("div",{className:"ds-colorBox"}),r.createElement(c,{width:120},a.dark.alias),r.createElement(c,{width:90},a.dark.value),r.createElement(c,{width:160},g(a.dark.value))))}else return r.createElement("div",{key:i},r.createElement(c,{type:m[t].textType||"BTM4",margin:m[t].margin},i,l(n[i],t+1)))});return r.createElement(T,null,l(s))};try{f.displayName="StaticPalette",f.__docgenInfo={description:"",displayName:"StaticPalette",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/design-system/palette/Palette.tsx",methods:[],props:{source:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/design-system/palette/types.ts",name:"TypeLiteral"}],description:"",name:"source",required:!0,tags:{},type:{name:"StaticPalette"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}try{y.displayName="ThemedPalette",y.__docgenInfo={description:"",displayName:"ThemedPalette",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/design-system/palette/Palette.tsx",methods:[],props:{source:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/design-system/palette/types.ts",name:"TypeLiteral"}],description:"",name:"source",required:!0,tags:{},type:{name:"PaletteWithValues"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{f as S,y as T};
