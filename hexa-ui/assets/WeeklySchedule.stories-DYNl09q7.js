import{I as i,R as a,H as u}from"./iframe-CQjx8IA3.js";import{w as y}from"./withMeta-Ja_xMgSg.js";import{W as c}from"./WeeklySchedule-CNYLp5pG.js";import"./preload-helper-Dp1pzeXC.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./_baseGetTag-Vd11opVv.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./useThemedComponent-DJQmvhUZ.js";const h={designTokens:!0,useThemedHook:!0,unitTests:!0,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0},g="WeeklySchedule",S="Компонент с выбором расписания по дням недели",k=`Расписание можно выбирать посредством клика на каждую ячейку, а так же выделением с уходом за область компонента.

 Компонент подстраивается под размер родителя, min-height=350px, для корректного отображения столбца со временем`,W={dod:h,component:g,usage:S,description:k},f={monday:[],tuesday:[],wednesday:[],thursday:[],friday:[],saturday:[],sunday:[]},x={monday:[0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],tuesday:[0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],wednesday:[0,0,0,0,1,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],thursday:[0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],friday:[0,0,1,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],saturday:[0,1,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0],sunday:[1,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,0]},w={monday:"Пн",tuesday:"Вт",wednesday:"Ср",thursday:"Чт",friday:"Пт",saturday:"Сб",sunday:"Вс"},b={selected:"Разрешено",notSelected:"Запрещено"},oe={title:"Other/WeeklySchedule",component:c,parameters:{badges:[i.stable,i.missingDesign],docs:{page:y(W)}},args:{initialState:f,legend:b,daysOfWeek:w,testId:"weekly-schedule-test-id"},decorators:[(r,l)=>a.createElement(T,null,a.createElement(r,{...l}))]},T=u.div`
  display: inline-block;
  text-align: center;
  width: 420px;
  height: 350px;
  margin: 4px 4px 8px 4px;
`,e={render:({...r})=>a.createElement(c,{...r})},t={args:{initialState:x}},ne=["Basic","WithInitialSelected"];var s,o,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: ({
    ...args
  }: WeeklyScheduleProps) => <WeeklySchedule {...args} />
}`,...(n=(o=e.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};var d,p,m;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    initialState: initialScheduleWithSelected
  }
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{e as Basic,t as WithInitialSelected,ne as __namedExportsOrder,oe as default};
