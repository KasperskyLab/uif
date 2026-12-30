import{w as x}from"./withDesignControls-D75KR-0g.js";import{B as u}from"./Button-5gj0zGCY.js";import{R as e,r as N}from"./iframe-CQjx8IA3.js";import{S as c,s as R,c as l}from"./common-CzQnYII_.js";import{S as m}from"./Scrollbar-BPbgDtF2.js";import{s as H}from"./Scrollbar.stories-D07ybqSi.js";import{u as i}from"./useTheme-BEKHOijb.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./index-Chjiymov.js";import"./DocRulesBlock-BRDLeytq.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./_arrayLikeKeys-D1VNCqQv.js";import"./isTypedArray-ByrGcLa6.js";const Be={title:"Hexa UI Components/Scrollbar/Stories",component:m,tags:["!autodocs"],...x({meta:H})},n={render:r=>{const t=i();return e.createElement(c,{theme:t.key},e.createElement(m,{...r,theme:r.theme??t.key},e.createElement("p",null,l)))}},a={render:r=>{const t=i();return e.createElement(c,{theme:t.key,className:R.paragraph800},e.createElement(m,{...r,theme:r.theme??t.key},e.createElement("p",null,l)))}},p={render:r=>{const t=i();return e.createElement(c,{theme:t.key,className:R.paragraph600},e.createElement(m,{...r,theme:r.theme??t.key},e.createElement("p",null,l)))}},s={render:r=>{const t=i(),h=N.useRef(null);return e.createElement(c,{theme:t.key},e.createElement(m,{...r,theme:r.theme??t.key,ref:h},e.createElement(u,{onClick:()=>{var o;return(o=h.current)==null?void 0:o.scrollToBottom()}},"Scroll to bottom"),e.createElement("p",null,l),e.createElement(u,{onClick:()=>{var o;return(o=h.current)==null?void 0:o.scrollToTop()}},"Scroll to top")))}},Re=["Vertical","Horizontal","Both","WithRef"];var S,y,d;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => {
    const theme = useTheme();
    return <StoryWrapper theme={theme.key}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>;
  }
}`,...(d=(y=n.parameters)==null?void 0:y.docs)==null?void 0:d.source}}};var k,g,f;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => {
    const theme = useTheme();
    return <StoryWrapper theme={theme.key} className={styles.paragraph800}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>;
  }
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var E,b,C;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => {
    const theme = useTheme();
    return <StoryWrapper theme={theme.key} className={styles.paragraph600}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key}>
          <p>{content}</p>
        </ScrollbarComponent>
      </StoryWrapper>;
  }
}`,...(C=(b=p.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var T,W,B;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => {
    const theme = useTheme();
    const ref = useRef<Scrollbars | null>(null);
    return <StoryWrapper theme={theme.key}>
        <ScrollbarComponent {...args} theme={args.theme ?? theme.key} ref={ref}>
          <Button onClick={() => ref.current?.scrollToBottom()}>Scroll to bottom</Button>
          <p>{content}</p>
          <Button onClick={() => ref.current?.scrollToTop()}>Scroll to top</Button>
        </ScrollbarComponent>
      </StoryWrapper>;
  }
}`,...(B=(W=s.parameters)==null?void 0:W.docs)==null?void 0:B.source}}};export{p as Both,a as Horizontal,n as Vertical,s as WithRef,Re as __namedExportsOrder,Be as default};
