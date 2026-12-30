import{H as i,ac as M,ah as J,R as a,T as f,r}from"./iframe-CQjx8IA3.js";import{u as K}from"./useThemedComponent-DJQmvhUZ.js";const E=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Q=(e,t)=>E.flatMap(l=>{var d;return((d=e==null?void 0:e[l])==null?void 0:d.length)!==24?Array(24).fill(t):e[l].map(o=>!!o)}),Z=e=>{const t={};return E.forEach((d,o)=>{t[d]=e.slice(o*24,o*24+24).map(u=>u?1:0)}),t},z=({cellSize:e,startCoordinate:t,endCoordinate:l})=>{const d=Math.min(t.x,l.x),o=Math.max(t.x,l.x),u=Math.min(t.y,l.y),k=Math.max(t.y,l.y);return e.y+e.height>=u&&e.y<=k&&e.x+e.width>=d&&e.x<=o},g=J(),ee=i.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  min-height: 350px;
`,te=i.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  row-gap: 8px;
`,ae=i.div`
  gap: 1px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  flex-grow: 1;
  overflow: hidden;
  border-radius: 4px;
  height: 100%;
`,le=M`
  flex-basis: calc((100% - 23px) / 24);
  cursor: pointer;
  background-color: ${e=>e.selected?g("selected.color")(e):g("enabled.color")(e)}
  `,ne=i.div`
  display: flex;
`,se=i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-top: 22px;
  padding-bottom: 22px;
  margin-right: 8px;
`,re=i.div`
  display: flex;
  flex-direction: row;
`,ie=i.div`
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  height: 20px;
  flex-basis: calc(100% / 7);
`,oe=M`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  box-sizing: content-box;
  display: inline-block;
  background-color: ${e=>e.selected?g("selected.color")(e):g("enabled.color")(e)}
`,de=i.div`
  display: flex;
  flex-grow: 1;
  justify-content: flex-start;
  align-items: center;
  column-gap: 16px;
`,q=i.div`
  height: 20px;
  display: flex;
  align-items: center;
  column-gap: 4px;
`,S=({daysOfWeek:e})=>a.createElement(re,null,E.map((t,l)=>a.createElement(ie,{key:l},a.createElement(f,{type:"BTR3",themedColor:"primary"},e[t]))));try{S.displayName="ScheduleHeader",S.__docgenInfo={description:"",displayName:"ScheduleHeader",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/weekly-schedule/components/ScheduleHeader.tsx",methods:[],props:{daysOfWeek:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"",name:"daysOfWeek",required:!0,tags:{},type:{name:"DaysOfWeek"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const P=i.div.withConfig({shouldForwardProp:e=>!["cssConfig"].includes(e)})`${oe}`,T=({cssConfig:e,legend:t})=>a.createElement(de,null,a.createElement(q,null,a.createElement(P,{cssConfig:e,selected:!0}),a.createElement(f,{type:"BTR4",themedColor:"primary"},"- ",t.selected)),a.createElement(q,null,a.createElement(P,{cssConfig:e}),a.createElement(f,{type:"BTR4",themedColor:"primary"},"- ",t.notSelected)));try{T.displayName="ScheduleLegend",T.__docgenInfo={description:"",displayName:"ScheduleLegend",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/weekly-schedule/components/ScheduleLegend.tsx",methods:[],props:{cssConfig:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"",name:"cssConfig",required:!0,tags:{},type:{name:"WeeklyScheduleColorConfig"}},legend:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"",name:"legend",required:!0,tags:{},type:{name:"Legend"}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const _=()=>{const e=Array.from({length:25},(t,l)=>l===24?"00:00":`${l.toString().padStart(2,"0")}:00`);return a.createElement(se,null,e.map((t,l)=>a.createElement(ne,{key:l},a.createElement(f,{type:"BTR5",themedColor:"secondary2-solid"},t))))};try{_.displayName="ScheduleTimeColumn",_.__docgenInfo={description:"",displayName:"ScheduleTimeColumn",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/weekly-schedule/components/ScheduleTimeColumn.tsx",methods:[],props:{children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const ce=e=>K(e,{componentName:"weeklySchedule",defaultValues:{}}),D=7,O=24,A=!1,w=Array(D*O).fill(A),ue=new Array(D*O),pe=i.div.withConfig({shouldForwardProp:e=>!["cssConfig"].includes(e)})`${le}`,W=e=>{const t=ce(e);return a.createElement(me,{...t})},me=({initialState:e,onChange:t,daysOfWeek:l,legend:d,cssConfig:o,testId:u,...k})=>{const v=r.useRef([...ue]),[p,C]=r.useState([...w]),[m,x]=r.useState([...w]),[B,N]=r.useState(!1),[U,$]=r.useState(!1),[L,b]=r.useState(!1),[Y,I]=r.useState({x:null,y:null}),[y,H]=r.useState({x:null,y:null});r.useLayoutEffect(()=>{const n=Q(e,A);C(n),x(n)},[]),r.useEffect(()=>{if(L){C([...m]),H({x:null,y:null}),I({x:null,y:null}),N(!1),b(!1);const n=Z(m);t(n)}},[L]),r.useEffect(()=>{y.x!==null&&y.y!==null&&X()},[y]);const R=n=>{n.preventDefault(),H({x:n.clientX,y:n.clientY})},V=()=>{b(!0),window.document.removeEventListener("mousemove",R),window.document.removeEventListener("mouseup",V)},j=()=>{window.document.addEventListener("mousemove",R),window.document.addEventListener("mouseup",V)},F=(n,s)=>{if(n.button!==0||n.nativeEvent.button!==0)return;I({x:n.clientX,y:n.clientY}),N(!0),$(!p[s]);const c=[...m];c[s]=!p[s],x(c),j()},X=()=>{const n=[...p];v.current.forEach((s,c)=>{const h=s.getBoundingClientRect(),G={x:h.x,y:h.y,width:h.width,height:h.height};z({cellSize:G,startCoordinate:Y,endCoordinate:y})&&(n[c]=U)}),x(n)};return a.createElement(ee,{"data-testid":u,...k},a.createElement(_,null),a.createElement(te,null,a.createElement(S,{daysOfWeek:l}),a.createElement(ae,null,w.map((n,s)=>a.createElement(pe,{cssConfig:o,onMouseDown:c=>F(c,s),ref:c=>v.current[s]=c,key:`${s}`,selected:B?m[s]:p[s],"data-testid":`cell-id-${s}`}))),a.createElement(T,{legend:d,cssConfig:o})))};try{W.displayName="WeeklySchedule",W.__docgenInfo={description:"",displayName:"WeeklySchedule",filePath:"/home/runner/work/uif/uif/packages/kaspersky-hexa-ui/src/weekly-schedule/WeeklySchedule.tsx",methods:[],props:{initialState:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:`Initial state of the schedule,
specified as an object with days of the week,
each day of the week consists of array x24(one index - one hour) consisting of 0|1,
when 0 - not selected, 1 - selected.
If you have not filled in a day, the component will fill it in with 0 on its own`,name:"initialState",required:!0,tags:{},type:{name:"InitialSchedule"}},onChange:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"function that saves the schedule from component",name:"onChange",required:!0,tags:{},type:{name:"(value: InitialSchedule) => void"}},daysOfWeek:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"dictionaries for days of the week",name:"daysOfWeek",required:!0,tags:{},type:{name:"DaysOfWeek"}},legend:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"dictionaries for legend",name:"legend",required:!0,tags:{},type:{name:"Legend"}},testId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"Actual identifier for autotesting, will be passed to HTML attribute data-testid",name:"testId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},klId:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"klId",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{deprecated:"Use 'testId' prop instead. Identifier for backward compatibility in autotesting, will be passed to HTML attribute kl-id"},type:{name:"string"}},componentType:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"}],description:"",name:"componentType",parent:{fileName:"kaspersky-hexa-ui/helpers/typesHelpers.ts",name:"TestingProps"},required:!1,tags:{},type:{name:"string"}},theme:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/src/weekly-schedule/types.ts",name:"TypeLiteral"}],description:"",name:"theme",required:!1,tags:{},type:{name:"enum",raw:"Theme",value:[{value:'"light"'},{value:'"dark"'},{value:'"b2c-light"'},{value:'"b2c-dark"'}]}},children:{defaultValue:null,declarations:[{fileName:"kaspersky-hexa-ui/node_modules/@types/react/index.d.ts",name:"TypeLiteral"}],description:"",name:"children",required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{W};
