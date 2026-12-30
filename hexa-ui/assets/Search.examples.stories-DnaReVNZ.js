import{T as x}from"./Palette-CRYV-Xaz.js";import{c as T,r as y,R as e,H as k,T as R}from"./iframe-CQjx8IA3.js";import{E as l}from"./index-Da6aHEGu.js";import{S as i}from"./Search-CRfputd_.js";import{s as V}from"./Search.stories-CR1zRFnb.js";import{u as W}from"./useTranslation-Dw53Ppw7.js";import"./preload-helper-Dp1pzeXC.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./Textbox-CiSXJj2M.js";import"./useGlobalStyles-DEUmoxMa.js";import"./InputMasked-D8D9xtt2.js";import"./input-DGppHEaE.js";import"./index-Chjiymov.js";import"./useThemedTextbox-BYob1ezR.js";import"./typesHelpers-tpz7Of7L.js";import"./useClassNamedTextbox-BF3bCW5I.js";import"./InputNumber-A1EHk-yb.js";import"./index-n9INunX3.js";import"./SearchOutlined-B9y5DpTW.js";import"./button-BAxTNN6U.js";import"./InputPassword-BFxa2OxO.js";import"./Button-5gj0zGCY.js";import"./StatusNoThreadSolid-C5LpGryW.js";import"./StatusOkSolid-DJzDR_X2.js";import"./IconResolver-CpDxnNWD.js";import"./Placeholder-DQjZSD9i.js";import"./IconSearch-Q8lDUbKO.js";import"./Indicator-BQtaSDhW.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./resolveDesignControls-CFhBuB_d.js";const f=k.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Lr={title:"Hexa UI Components/Search/Stories",component:i,tags:["!autodocs"],...V},p={render:r=>{const[t,o]=y.useState("");return e.createElement(f,null,e.createElement(i,{...r,onChange:a=>o(a),onClearClick:()=>o(""),value:t}))}},_=()=>{const{t:r}=W();return e.createElement(l,{image:l.PRESENTED_IMAGE_SIMPLE,className:"ant-empty-small",description:e.createElement(R,{type:"BTR3"},r("common.empty")),style:{width:"276px",margin:"8px 0"}})},P=Array.from({length:10}).map((r,t)=>({children:`result ${t}`})),m={render:r=>{const[t,o]=y.useState(""),a=P.filter(n=>n.children.indexOf(t)>=0);return e.createElement(f,null,e.createElement(i,{...r,onChange:n=>o(n),onClearClick:()=>o(""),value:t,dropdownOverlay:a.length?a:[{children:e.createElement(_,null)}]}))}},s={args:{source:T.input_search},render:r=>e.createElement(x,{...r})},Ur=["Basic","WithResult","ColorTokens"];var c,u,d;p.parameters={...p.parameters,docs:{...(c=p.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args: SearchProps) => {
    const [value, setValue] = useState('');
    return <Wrapper>
        <Search {...args} onChange={value => setValue(value as string)} onClearClick={() => setValue('')} value={value} />
      </Wrapper>;
  }
}`,...(d=(u=p.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var h,g,S;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (props: SearchProps) => {
    const [value, setValue] = useState('');
    const overlay = SearchResultsMock.filter(item => item.children.indexOf(value) >= 0);
    return <Wrapper>
        <Search {...props} onChange={value => setValue(value as string)} onClearClick={() => setValue('')} value={value} dropdownOverlay={overlay.length ? overlay : [{
        children: <EmptyData />
      }]} />
      </Wrapper>;
  }
}`,...(S=(g=m.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var v,E,C;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    source: componentColors.input_search
  },
  render: args => <ThemedPalette {...args} />
}`,...(C=(E=s.parameters)==null?void 0:E.docs)==null?void 0:C.source}}};export{p as Basic,s as ColorTokens,m as WithResult,Ur as __namedExportsOrder,Lr as default};
