import{T as ee}from"./Palette-CRYV-Xaz.js";import{c as te,I as S,r as a,R as e,A as oe,H as ne}from"./iframe-CQjx8IA3.js";import{B as l}from"./Button-5gj0zGCY.js";import{o as re}from"./Placeholder-DQjZSD9i.js";import{M as ae}from"./meta-DqK1VaOc.js";import{M as r}from"./Modal-D-XTncG5.js";import"./preload-helper-Dp1pzeXC.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./omit-DXgDXInf.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./_baseGetTag-Vd11opVv.js";import"./index-Da6aHEGu.js";import"./isArray-B8-3EjKQ.js";import"./type-Bla-MjNb.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./StatusOkOutline-BY97zK-_.js";import"./wave-UOV-EV4B.js";import"./FormLabel-CbIm2vg-.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./colors-DQ3Fg32p.js";import"./Group-CevPxXkk.js";import"./ArrowRight-BEnXFxcs.js";import"./Divider-CdAcoZC7.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./Sidebar-DdPzy85h.js";import"./Portal-D8wmne6B.js";import"./useForceUpdate-gx4m1znX.js";import"./TextWithTruncation-DoBMvCPi.js";import"./pickAttrs-DnAQBe_Y.js";import"./StatusOkOutline-CUifMYGX.js";const s=`This is placeholder text. The basic dialog for modals should contain only valuable and
relevant information. Simplify dialogs by removing unnecessary elements or content that
does not support user tasks.`,se=e.createElement(re,{klId:"button-icon"}),$e={title:"Hexa UI Components/Modal/Stories",component:r,tags:["!autodocs"],parameters:{badges:[S.stable,S.reviewedByDesign],design:ae.pixsoView}},T=o=>{const[n,t]=a.useState(!1);return e.createElement(e.Fragment,null,e.createElement(l,{onClick:()=>t(!0)},"Open Modal"),e.createElement(r,{...o,visible:n,actions:{FIRST_ACTION:{text:"OK",onClick:()=>t(!1)},SECOND_ACTION:{text:"Cancel",mode:"secondary",onClick:()=>t(!1)}},onCancel:()=>t(!1)}))},le=o=>{const[n,t]=a.useState(!1),[X,Z]=a.useState(o.dialog.position),$={...o,dialog:{...o.dialog,position:X}};return e.createElement(e.Fragment,null,["Left","Center","Right"].map(h=>e.createElement(l,{key:h,onClick:()=>{Z(h.toLowerCase()),t(!0)}},h)),e.createElement(r,{...$,visible:n,actions:{FIRST_ACTION:{text:"OK",onClick:()=>t(!1)},SECOND_ACTION:{text:"Cancel",mode:"secondary",onClick:()=>t(!1)}},onCancel:()=>t(!1)}))},i={args:{header:"Modal dialog",content:s},render:T},c={args:{header:"Modal without footer",content:s,visible:!0},render:o=>e.createElement(r,{...o})},d={args:{header:"Modal dialog",content:s},render:o=>{const[n,t]=a.useState(!1);return e.createElement(e.Fragment,null,e.createElement(l,{onClick:()=>t(!0)},"Open Modal"),e.createElement(r,{...o,visible:n,actions:{FIRST_ACTION:{text:"OK",onClick:()=>t(!1)},SECOND_ACTION:{text:"Cancel",mode:"secondary",onClick:()=>t(!1)},THIRD_ACTION:{text:"Continue",mode:"secondary",onClick:()=>t(!1)}},onCancel:()=>t(!1)}))}},m={args:{header:"Modal dialog",content:"Custom buttons are retained for backwards compatibility.",customButtons:Array.from({length:12}).map((o,n)=>({onClick:()=>alert(n),text:n.toString()}))},render:o=>{const[n,t]=a.useState(!1);return e.createElement(e.Fragment,null,e.createElement(l,{onClick:()=>t(!0)},"Open Modal"),e.createElement(r,{...o,visible:n,onCancel:()=>t(!1)}))}},u={args:{header:"Long long long long long long long long long long modal dialog title",content:Array(20).fill(s).join(" ")},render:T},ie=ne.div`
  position: relative;
  pointer-events: auto;

  .modal-video-close-button {
    position: absolute;
    top: 10px;
    right: 10px;
  }
`,p={render:o=>{const[n,t]=a.useState(!1);return e.createElement(e.Fragment,null,e.createElement(l,{onClick:()=>t(!0)},"Open Modal"),e.createElement(r,{...o,visible:n,modalRender:()=>e.createElement(ie,null,e.createElement(oe,{onClick:()=>t(!1),className:"modal-video-close-button",mode:"filledInverted",size:"large"}),e.createElement("iframe",{width:"560",height:"315",src:"https://www.youtube.com/embed/J0Hx0Pmfjb0?si=q6pOcK3TNrHBlnI0",title:"YouTube video player",frameBorder:"0",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowFullScreen:!0})),onCancel:()=>t(!1)}))}},g={args:{header:"Modal dialog",content:s},render:o=>{const[n,t]=a.useState(!1);return e.createElement(e.Fragment,null,e.createElement(l,{onClick:()=>t(!0)},"Open Modal"),e.createElement(r,{...o,visible:n,actions:{FIRST_ACTION:{text:"OK",loading:!0,onClick:()=>t(!1)},SECOND_ACTION:{text:"Cancel",mode:"secondary",disabled:!0,iconAfter:se,onClick:()=>t(!1)}},onCancel:()=>t(!1)}))}},C={args:{header:"Modal dialog",content:s,closable:!1},render:T},b={args:{header:"Dialog modal",content:s,dialog:{position:"center"}},render:le},f={args:{source:te.modal},render:o=>e.createElement(ee,{...o})},et=["Basic","WithoutFooter","WithThreeActionButtons","WithCustomButtons","WithScrollAndLongTitle","CustomModalRender","WithLoadingAndDisabledButtons","NonClosable","Dialog","ColorTokens"];var M,O,x;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    header: 'Modal dialog',
    content: defaultText
  },
  render: ModalWithActions
}`,...(x=(O=i.parameters)==null?void 0:O.docs)==null?void 0:x.source}}};var k,v,A;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    header: 'Modal without footer',
    content: defaultText,
    visible: true
  },
  render: args => <Modal {...args} />
}`,...(A=(v=c.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var E,I,y;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    header: 'Modal dialog',
    content: defaultText
  },
  render: args => {
    const [visible, setVisible] = useState(false);
    return <>
        <Button onClick={() => setVisible(true)}>
          Open Modal
        </Button>
        <Modal {...args} visible={visible} actions={{
        FIRST_ACTION: {
          text: 'OK',
          onClick: () => setVisible(false)
        },
        SECOND_ACTION: {
          text: 'Cancel',
          mode: 'secondary',
          onClick: () => setVisible(false)
        },
        THIRD_ACTION: {
          text: 'Continue',
          mode: 'secondary',
          onClick: () => setVisible(false)
        }
      }} onCancel={() => setVisible(false)} />
      </>;
  }
}`,...(y=(I=d.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};var V,B,N;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    header: 'Modal dialog',
    content: 'Custom buttons are retained for backwards compatibility.',
    customButtons: Array.from({
      length: 12
    }).map((_, index) => ({
      onClick: () => alert(index),
      text: index.toString()
    }))
  },
  render: args => {
    const [visible, setVisible] = useState(false);
    return <>
        <Button onClick={() => setVisible(true)}>
          Open Modal
        </Button>
        <Modal {...args} visible={visible} onCancel={() => setVisible(false)} />
      </>;
  }
}`,...(N=(B=m.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var w,D,_;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    header: 'Long long long long long long long long long long modal dialog title',
    content: Array(20).fill(defaultText).join(' ')
  },
  render: ModalWithActions
}`,...(_=(D=u.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};var F,W,R;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: args => {
    const [visible, setVisible] = useState(false);
    return <>
        <Button onClick={() => setVisible(true)}>
          Open Modal
        </Button>
        <Modal {...args} visible={visible} modalRender={() => <VideoModalContent>
              <ActionButton onClick={() => setVisible(false)} className="modal-video-close-button" mode="filledInverted" size="large" />
              <iframe width="560" height="315" src="https://www.youtube.com/embed/J0Hx0Pmfjb0?si=q6pOcK3TNrHBlnI0" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </VideoModalContent>} onCancel={() => setVisible(false)} />
      </>;
  }
}`,...(R=(W=p.parameters)==null?void 0:W.docs)==null?void 0:R.source}}};var H,K,L;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    header: 'Modal dialog',
    content: defaultText
  },
  render: args => {
    const [visible, setVisible] = useState(false);
    return <>
        <Button onClick={() => setVisible(true)}>
          Open Modal
        </Button>
        <Modal {...args} visible={visible} actions={{
        FIRST_ACTION: {
          text: 'OK',
          loading: true,
          onClick: () => setVisible(false)
        },
        SECOND_ACTION: {
          text: 'Cancel',
          mode: 'secondary',
          disabled: true,
          iconAfter: defaultIcon,
          onClick: () => setVisible(false)
        }
      }} onCancel={() => setVisible(false)} />
      </>;
  }
}`,...(L=(K=g.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};var P,j,q;C.parameters={...C.parameters,docs:{...(P=C.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    header: 'Modal dialog',
    content: defaultText,
    closable: false
  },
  render: ModalWithActions
}`,...(q=(j=C.parameters)==null?void 0:j.docs)==null?void 0:q.source}}};var z,J,Y;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    header: 'Dialog modal',
    content: defaultText,
    dialog: {
      position: 'center'
    }
  },
  render: DialogWithPositions
}`,...(Y=(J=b.parameters)==null?void 0:J.docs)==null?void 0:Y.source}}};var U,G,Q;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    source: componentColors.modal
  },
  render: args => <ThemedPalette {...args} />
}`,...(Q=(G=f.parameters)==null?void 0:G.docs)==null?void 0:Q.source}}};export{i as Basic,f as ColorTokens,p as CustomModalRender,b as Dialog,C as NonClosable,m as WithCustomButtons,g as WithLoadingAndDisabledButtons,u as WithScrollAndLongTitle,d as WithThreeActionButtons,c as WithoutFooter,et as __namedExportsOrder,$e as default};
