import{I as c,R as t,r as B}from"./iframe-CQjx8IA3.js";import{w as I}from"./withMeta-Ja_xMgSg.js";import{s as O}from"./helpers-BytZKRkB.js";import{B as w}from"./Button-5gj0zGCY.js";import{T as S}from"./Toggle-Eb-x8KJq.js";import{o as m}from"./Placeholder-DQjZSD9i.js";import{D as v}from"./DetailsPage-Dx9YAf05.js";import"./preload-helper-Dp1pzeXC.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./_baseGetTag-Vd11opVv.js";import"./isObject--vsEa_js.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Divider-CdAcoZC7.js";import"./Badge-CRZNSrTb.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./Dropdown-yU4zyNKg.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./wave-UOV-EV4B.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./index-DTDcXzLg.js";import"./Group-CevPxXkk.js";import"./Tabs-DAyNH--b.js";import"./index-Dyhh9AHL.js";import"./addEventListener-Bo24iwuP.js";import"./Portal-D8wmne6B.js";import"./regeneratorRuntime-Db7uVqx7.js";import"./EllipsisOutlined-b76thkEd.js";import"./useIntersectionChildren-pCdsZkzO.js";import"./useResizeObserver-D7Kzed-Y.js";import"./useTranslation-Dw53Ppw7.js";import"./generateId-BXJELych.js";import"./Sidebar-DdPzy85h.js";import"./useForceUpdate-gx4m1znX.js";import"./Submenu-DeapGFJV.js";const N={designTokens:!0,useThemedHook:!0,unitTests:!1,screenshotTests:!1,migration:!1,apiTable:!0,storybook:!0,pixsoView:!1},R="DetailsPage",_="",H="",K="",F="",L={dod:N,component:R,description:_,usage:H,designLink:K,pixsoView:F},ie={title:"Other/DetailsPage",component:v,argTypes:{onChange:{},...O(["theme","navigation","customButtons"])},args:{testId:"details-page-test-id",klId:"details-page-kl-id"},parameters:{actions:{argTypesRegex:"^(on.*)"},badges:[c.stable,c.missingDesign],docs:{page:I(L)}}},E={FIRST_ACTION:{text:"Action 1",onClick:()=>alert("Action 1")},SECOND_ACTION:{text:"Action 2",onClick:()=>alert("Action 2")}},o=e=>{const[W,p]=B.useState(!1);return t.createElement(t.Fragment,null,t.createElement(w,{onClick:()=>p(!0)},"Open"),t.createElement(v,{visible:W,onClose:()=>p(!1),title:"Details Page",navigation:[{text:"Tab 1",iconBefore:t.createElement(m,null),key:"tab-1",navigation:{items:[{type:"row",text:"Tab 1.1",content:"Content 1.1",key:"tab-1-1"},{type:"row",text:"Tab 1.2",content:"Content 1.2",key:"tab-1-2"}]}},{text:"Tab 2",iconAfter:t.createElement(m,null),key:"tab-2",navigation:{items:[{type:"row",text:"Tab 2.1",content:"Content 2.1",key:"tab-2-1"},{type:"row",text:"Tab 2.2",content:"Content 2.2",key:"tab-2-2"},{type:"row",text:"Tab 2.3",content:"Content 2.3",key:"tab-2-3"}]}},{text:"Tab 3",iconAfter:t.createElement(m,null),key:"tab-3",content:"Content 3"}],headerActions:t.createElement(S,null,"Label"),actions:E,...e}))},r={render:e=>t.createElement(o,{...e})},a={render:e=>t.createElement(o,{...e}),args:{actions:{...E,THIRD_ACTION:{text:"Action 3",onClick:()=>alert("Action 3")}}}},i={render:e=>t.createElement(o,{...e}),args:{actions:void 0}},n={render:e=>t.createElement(o,{...e}),args:{navigation:void 0,children:"Content"}},s={render:e=>t.createElement(o,{...e}),args:{defaultActiveKey:"tab-1",actions:void 0}},ne=["Basic","WithThreeActions","WithoutActions","WithoutNavigation","WithDefaultActiveKey"];var l,g,d;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: (args: DetailsPageProps) => <DetailsPageWithButton {...args} />
}`,...(d=(g=r.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var u,b,T;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args: DetailsPageProps) => <DetailsPageWithButton {...args} />,
  args: {
    actions: {
      ...actions,
      THIRD_ACTION: {
        text: 'Action 3',
        onClick: () => alert('Action 3')
      }
    }
  }
}`,...(T=(b=a.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};var h,f,A;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args: DetailsPageProps) => <DetailsPageWithButton {...args} />,
  args: {
    actions: undefined
  }
}`,...(A=(f=i.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};var D,C,y;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: (args: DetailsPageProps) => <DetailsPageWithButton {...args} />,
  args: {
    navigation: undefined,
    children: 'Content'
  }
}`,...(y=(C=n.parameters)==null?void 0:C.docs)==null?void 0:y.source}}};var P,k,x;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: (args: DetailsPageProps) => <DetailsPageWithButton {...args} />,
  args: {
    defaultActiveKey: 'tab-1',
    actions: undefined
  }
}`,...(x=(k=s.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};export{r as Basic,s as WithDefaultActiveKey,a as WithThreeActions,i as WithoutActions,n as WithoutNavigation,ne as __namedExportsOrder,ie as default};
