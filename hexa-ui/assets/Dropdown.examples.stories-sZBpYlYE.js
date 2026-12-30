import{R as e,r as P,E as B,S as O}from"./iframe-CQjx8IA3.js";import{S as R,C as H}from"./ScrollableContainer-B-nVey3V.js";import{a as x}from"./StoryComponents-CCf-MyEL.js";import{B as n}from"./Button-5gj0zGCY.js";import{S as I}from"./SegmentedButton-BKbCkT7h.js";import{o as M}from"./Plus-DC8O8B5N.js";import{D as o}from"./Dropdown-yU4zyNKg.js";import{d as W}from"./Dropdown.stories-Cqv-_jj6.js";import{d as l,c as A}from"./dropdownStoryFixtures-DmZP-0gP.js";import"./preload-helper-Dp1pzeXC.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./isObject--vsEa_js.js";import"./button-BAxTNN6U.js";import"./generateId-BXJELych.js";import"./v4-BoP187Zn.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./withMeta-Ja_xMgSg.js";import"./DocPageLayout-B1KwtxXP.js";import"./blocks-J8dKYMtf.js";import"./index-D1jF_161.js";import"./index-f68LiTJv.js";import"./SubComponents-lU3_fb8u.js";import"./TextWithTruncation-DoBMvCPi.js";import"./Indicator-BQtaSDhW.js";import"./ArrowDownSolid-EjdtelV5.js";import"./ArrowRightSolid-DY7EksY-.js";import"./Badge-CRZNSrTb.js";import"./useTheme-BEKHOijb.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";import"./Grid-DmDmEEmu.js";import"./StatusOkOutline-CUifMYGX.js";import"./Checkbox-Do-DLq5U.js";import"./useId-Cx6sKQFO.js";import"./index-i1E_QK3p.js";import"./index-Cer6npnv.js";import"./Placeholder-DQjZSD9i.js";const V=[{text:"custom item",value:"custom"},{text:"action item",value:"action"},{text:"submenu item",value:"submenu"}],c={testId:"sticky-item",sticky:!0},d={custom:{...c,children:"Custom sticky element"},action:{...c,type:"action",children:e.createElement(O,{key:"action-sticky-space",gap:"dependent"},e.createElement(M,null)," Action sticky element")},submenu:{...c,type:"submenu",title:"Submenu sticky element",children:[{children:"Submenu item"}]}},Ze={title:"Hexa UI Components/Dropdown/Stories",component:o,tags:["!autodocs","skip-visual"],...W},i={render:r=>e.createElement(x,null,e.createElement(o,{...r},e.createElement(n,null,"Json overlay")),e.createElement(o,{...r,overlay:A()},e.createElement(n,null,"Components overlay"))),args:{overlay:l,trigger:["click"]}},a={render:r=>e.createElement(R,null,e.createElement(H,null,e.createElement(o,{...r,getPopupContainer:t=>t.parentElement}))),args:{overlay:l,children:e.createElement(n,null,"Click me and scroll my container"),trigger:["click"]}},p={render:r=>{const[t,s]=P.useState(["custom"]);return e.createElement(x,null,e.createElement(I,{items:V,value:t,onChange:s}),e.createElement(o,{...r,header:d[t[0]],footer:d[t[0]]},e.createElement(n,null,"Sticky header and footer")))},args:{overlay:l,popupMaxHeight:250,trigger:["click"]}},m={render:r=>{const t=P.useRef(null),s={padding:"20px",border:"1px solid green"},b={overflow:"hidden",height:"50px",border:"1px solid gray"};return e.createElement(B,{getPopupContainer:()=>t.current},e.createElement("div",{style:s,ref:t},e.createElement("span",null,"popup container"),e.createElement("div",{style:b},e.createElement(o,{...r}),e.createElement("span",null,"overflow: hidden"))))},args:{overlay:l,children:e.createElement(n,null,"Click"),trigger:["click"]}},$e=["Overlay","WithinScrollableContainer","WithStickyHeaderAndFooter","CustomPopupContainer"];var u,g,y;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args: DropdownProps) => <StoryColumn>
      <Dropdown {...args}>
        <Button>Json overlay</Button>
      </Dropdown>
      <Dropdown {...args} overlay={componentsOverlay()}>
        <Button>Components overlay</Button>
      </Dropdown>
    </StoryColumn>,
  args: {
    overlay: defaultDropdownOverlay,
    trigger: ['click']
  }
}`,...(y=(g=i.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var v,C,S;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (args: DropdownProps) => <ScrollableContainer>
      <ContentContainer>
        <Dropdown {...args} getPopupContainer={trigger => trigger.parentElement as HTMLElement} />
      </ContentContainer>
    </ScrollableContainer>,
  args: {
    overlay: defaultDropdownOverlay,
    children: <Button>Click me and scroll my container</Button>,
    trigger: ['click']
  }
}`,...(S=(C=a.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var f,w,h;p.parameters={...p.parameters,docs:{...(f=p.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    const [view, setView] = useState<string[]>(['custom']);
    return <StoryColumn>
        <SegmentedButton items={viewItems} value={view} onChange={setView} />
        <Dropdown {...args} header={stickyItems[view[0]]} footer={stickyItems[view[0]]}>
          <Button>Sticky header and footer</Button>
        </Dropdown>
      </StoryColumn>;
  },
  args: {
    overlay: defaultDropdownOverlay,
    popupMaxHeight: 250,
    trigger: ['click']
  }
}`,...(h=(w=p.parameters)==null?void 0:w.docs)==null?void 0:h.source}}};var E,k,D;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const containerStyle: CSSProperties = {
      padding: '20px',
      border: '1px solid green'
    };
    const hiddenContainer: CSSProperties = {
      overflow: 'hidden',
      height: '50px',
      border: '1px solid gray'
    };
    return <PopupConfigProvider getPopupContainer={() => containerRef.current!}>
        <div style={containerStyle} ref={containerRef}>
          <span>popup container</span>
          <div style={hiddenContainer}>
            <Dropdown {...args} />
            <span>overflow: hidden</span>
          </div>
        </div>
      </PopupConfigProvider>;
  },
  args: {
    overlay: defaultDropdownOverlay,
    children: <Button>Click</Button>,
    trigger: ['click']
  }
}`,...(D=(k=m.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};export{m as CustomPopupContainer,i as Overlay,p as WithStickyHeaderAndFooter,a as WithinScrollableContainer,$e as __namedExportsOrder,Ze as default};
