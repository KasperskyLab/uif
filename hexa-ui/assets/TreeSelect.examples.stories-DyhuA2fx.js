import{T}from"./Palette-CRYV-Xaz.js";import{a as k,T as i}from"./TreeSelect-oCQJooc_.js";import{c as v,r as g,R as m}from"./iframe-CQjx8IA3.js";import{S as w,t as N}from"./TreeSelect.stories-hqQOVWau.js";import"./WithGlobalStyles-8jCKP6tF.js";import"./useGlobalStyles-DEUmoxMa.js";import"./Select-B13SIuN5.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./omit-DXgDXInf.js";import"./isObject--vsEa_js.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Tag-DYsScH5h.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./useMergedState-CgUORPOz.js";import"./KeyCode-c5NdJp32.js";import"./index-Dyhh9AHL.js";import"./addEventListener-Bo24iwuP.js";import"./Portal-D8wmne6B.js";import"./isEqual-Dep5ODJr.js";import"./regeneratorRuntime-Db7uVqx7.js";import"./pickAttrs-DnAQBe_Y.js";import"./List-Cw-5Mw6l.js";import"./Checkbox-Do-DLq5U.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./useId-Cx6sKQFO.js";import"./generateId-BXJELych.js";import"./v4-BoP187Zn.js";import"./index-i1E_QK3p.js";import"./index-Cer6npnv.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./IconSearch-Q8lDUbKO.js";import"./Indicator-BQtaSDhW.js";import"./useTranslation-Dw53Ppw7.js";import"./Divider-CdAcoZC7.js";import"./Tree-Dm6eZujc.js";import"./Radio-CNz1ONDI.js";import"./index-DHcvwj5W.js";import"./Tree-Cyb8Ctq9.js";import"./SettingsGear-DmjgEAOL.js";import"./ArrowDownSolid-EjdtelV5.js";import"./iconUtil-DoPJgtlw.js";import"./SearchOutlined-B9y5DpTW.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./typesHelpers-tpz7Of7L.js";const E=[{title:"Node1",value:"Node1",key:"0-0",children:[{title:"Child Node1",value:"Child Node1",key:"0-0-0"}]},{title:"Node2",value:"Node2",key:"0-1",children:[{title:"Child Node3",value:"Child Node3",key:"0-1-0"},{title:"Child Node4",value:"Child Node4",key:"0-1-1"},{title:"Child Node5",value:"Child Node5",key:"0-1-2"}]}],Ie={title:"Hexa UI Components/TreeSelect/Stories",component:i,tags:["!autodocs"],...N},r={render:e=>{const[a,s]=g.useState();return m.createElement(i,{...e,value:a,onChange:s})},args:{showSearch:!0,allowClear:!0,treeDefaultExpandAll:!0,treeData:w}},{SHOW_ALL:L}=k,t={render:e=>{const[a,s]=g.useState(["Node1"]);return m.createElement(i,{...e,onChange:s,value:a})},args:{allowClear:!0,treeData:E,treeCheckable:!0,treeLine:{showLeafIcon:!1},showCheckedStrategy:L,showArrow:!0}},o={args:{source:{tree:v.tree}},render:e=>m.createElement(T,{...e})},Ue=["Basic","Checkable","ColorTokens"];var n,p,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: TreeSelectProps) => {
    const [value, setValue] = useState<string>();
    return <TreeSelect {...args} value={value} onChange={setValue} />;
  },
  args: {
    showSearch: true,
    allowClear: true,
    treeDefaultExpandAll: true,
    treeData: STUB_SIMPLE
  }
}`,...(l=(p=r.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var c,u,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args: TreeSelectProps) => {
    const [value, setValue] = useState(['Node1']);
    return <TreeSelect {...args} onChange={setValue} value={value} />;
  },
  args: {
    allowClear: true,
    treeData: STUB_CHECKABLE,
    treeCheckable: true,
    treeLine: {
      showLeafIcon: false
    },
    showCheckedStrategy: SHOW_ALL,
    showArrow: true
  }
}`,...(d=(u=t.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var h,C,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    source: {
      tree: componentColors.tree
    }
  },
  render: args => <ThemedPalette {...args} />
}`,...(S=(C=o.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};export{r as Basic,t as Checkable,o as ColorTokens,Ue as __namedExportsOrder,Ie as default};
