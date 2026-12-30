import{B as A}from"./Button-5gj0zGCY.js";import{S as v}from"./Sidebar-DdPzy85h.js";import{R as t,P as d,r as b}from"./iframe-CQjx8IA3.js";import{A as i}from"./DocPageLayout-B1KwtxXP.js";import{a as m,b as f,d as u,r as h}from"./AnchorNavigation.stories-ZdxxgD1S.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./Portal-D8wmne6B.js";import"./useForceUpdate-gx4m1znX.js";import"./TextWithTruncation-DoBMvCPi.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./SubComponents-lU3_fb8u.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Badge-CRZNSrTb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./_getNative-DasEbu43.js";import"./_baseAssignValue-FHd3r43K.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./withMeta-Ja_xMgSg.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";const xt={title:"Hexa UI Components/AnchorNavigation/Stories",component:i,tags:["!autodocs"],parameters:f.parameters,args:{title:"Page Content",items:m.slice(0,10)}},e={render:r=>t.createElement(t.Fragment,null,t.createElement(d,{style:{marginBottom:"1em"}},u),t.createElement(i,{...r},h(r.items))),args:{items:m}},o={render:r=>{const[S,n]=b.useState(!1);return t.createElement(t.Fragment,null,t.createElement(A,{onClick:()=>n(!0)},"Open"),t.createElement(v,{title:"Sidebar",visible:S,onClose:()=>n(!1)},t.createElement(d,{style:{marginBottom:"1em"}},u),t.createElement(i,{...r},h(r.items))))},args:{items:m.slice(0,10)}},It=["WithManyItems","WithSidebar"];var a,s,p;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: AnchorNavigationProps) => <>
      <P style={{
      marginBottom: '1em'
    }}>{dummyText}</P>

      <AnchorNavigation {...args}>
        {renderAnchorContent(args.items)}
      </AnchorNavigation>
    </>,
  args: {
    items: anchorItems
  }
}`,...(p=(s=e.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var c,l,g;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args: AnchorNavigationProps) => {
    const [isOpen, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Sidebar title="Sidebar" visible={isOpen} onClose={() => setOpen(false)}>
          <P style={{
          marginBottom: '1em'
        }}>{dummyText}</P>

          <AnchorNavigation {...args}>
            {renderAnchorContent(args.items)}
          </AnchorNavigation>
        </Sidebar>
      </>;
  },
  args: {
    items: anchorItems.slice(0, 10)
  }
}`,...(g=(l=o.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};export{e as WithManyItems,o as WithSidebar,It as __namedExportsOrder,xt as default};
